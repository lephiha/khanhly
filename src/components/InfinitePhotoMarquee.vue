<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'

export interface MarqueePhotoItem {
  id: string
  title: string
  description?: string
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageObjectPosition?: string
  isPlaceholder?: boolean
  detailUrl?: string | null
}

const props = withDefaults(
  defineProps<{
    items: readonly MarqueePhotoItem[]
    regionLabel: string
    placeholderBadge?: string
    /**
     * Khi `true`, giữ vòng lặp ngang liên tục ngay cả khi chỉ có ít thẻ hơn bề rộng khung nhìn
     * (tự nhân bản cụm thẻ đủ phủ kín chiều rộng để nối vòng không hở mép).
     */
    loopWhenFew?: boolean
    /** Thu gọn kích thước thẻ ảnh khoảng 10–15% so với kích thước mặc định */
    compact?: boolean
    /** Khi `true`, bấm vào ảnh hoặc chú thích sẽ mở modal xem chi tiết thay vì tĩnh */
    openModalOnSelect?: boolean
  }>(),
  {
    placeholderBadge: 'Minh họa',
    loopWhenFew: false,
    compact: false,
    openModalOnSelect: false,
  }
)

const rootRef = ref<HTMLElement | null>(null)
const viewportRef = ref<HTMLElement | null>(null)
const primarySetRef = ref<HTMLElement | null>(null)
const firstCloneSetRef = ref<HTMLElement | null>(null)

const isOverflowing = ref(false)
const cloneGroupCount = ref(1)
const prefersReducedMotion = ref(false)
const isHovered = ref(false)
const isFocusedWithin = ref(false)
const isTouchActive = ref(false)
const isInViewport = ref(true)
const trackOffsetPx = ref(0)
const activeModalItem = ref<MarqueePhotoItem | null>(null)
const modalMode = ref<'hover' | 'interactive' | null>(null)
const modalDialogRef = ref<HTMLDialogElement | null>(null)
let lastTriggerEl: HTMLElement | null = null
let activeHoverCardEl: HTMLElement | null = null

let rafId: number | null = null
let lastTs: number | null = null
let setStridePx = 0
let posPx = 0
let touchSettleTimer: number | null = null
let resizeObserver: ResizeObserver | null = null
let intersectionObserver: IntersectionObserver | null = null
let reducedMotionQuery: MediaQueryList | null = null

const SPEED_PX_PER_SEC = 28

const shouldLoop = computed(
  () => props.items.length > 0 && !prefersReducedMotion.value && (props.loopWhenFew || isOverflowing.value)
)

const isStaticCentered = computed(
  () => !shouldLoop.value && !isOverflowing.value
)

const isAutoRunning = computed(() => {
  return (
    shouldLoop.value &&
    !isHovered.value &&
    !isFocusedWithin.value &&
    !isTouchActive.value &&
    !activeModalItem.value &&
    isInViewport.value
  )
})

const trackStyle = computed(() => {
  if (!shouldLoop.value || trackOffsetPx.value === 0) {
    return { transform: 'none' }
  }
  return {
    transform: `translate3d(${(-trackOffsetPx.value).toFixed(2)}px, 0, 0)`,
  }
})

function hasValidDetailUrl(
  item: MarqueePhotoItem
): item is MarqueePhotoItem & { detailUrl: string } {
  return typeof item.detailUrl === 'string' && item.detailUrl.trim().length > 0
}

function openInteractiveModal(item: MarqueePhotoItem, triggerEl: HTMLElement | null) {
  if (!props.openModalOnSelect) return
  activeHoverCardEl = null
  isHovered.value = false
  if (triggerEl && !triggerEl.closest('.is-clone')) {
    lastTriggerEl = triggerEl
  } else {
    lastTriggerEl =
      primarySetRef.value?.querySelector<HTMLElement>(
        `[data-marquee-item="${item.id}"] .is-modal-trigger`
      ) ?? null
  }
  modalMode.value = 'interactive'
  activeModalItem.value = item
  nextTick(() => {
    const dlg = modalDialogRef.value
    if (dlg && !dlg.open) {
      dlg.showModal()
    }
  })
}

function handleCardClick(item: MarqueePhotoItem, event: MouseEvent) {
  if (!props.openModalOnSelect) return
  const triggerEl = event.currentTarget as HTMLElement | null
  // Keyboard activation (Enter / Space) or touch/non-hover click opens interactive modal
  if (event.detail === 0 || modalMode.value !== 'hover') {
    openInteractiveModal(item, triggerEl)
  }
}

function onCardPointerEnter(item: MarqueePhotoItem, event: PointerEvent) {
  if (!props.openModalOnSelect || event.pointerType !== 'mouse') return
  if (modalMode.value === 'interactive') return
  const cardBtn = event.currentTarget as HTMLElement | null
  activeHoverCardEl = cardBtn
  isHovered.value = true
  modalMode.value = 'hover'
  activeModalItem.value = item
}

function onCardPointerLeave(event: PointerEvent) {
  if (!props.openModalOnSelect || event.pointerType !== 'mouse') return
  if (modalMode.value !== 'hover') return
  const cardBtn = event.currentTarget as HTMLElement | null
  if (activeHoverCardEl && cardBtn !== activeHoverCardEl) return
  activeHoverCardEl = null
  activeModalItem.value = null
  modalMode.value = null
  isHovered.value = false
}

function closeInteractiveModal() {
  const dlg = modalDialogRef.value
  if (dlg?.open) {
    dlg.close()
  }
  activeModalItem.value = null
  modalMode.value = null
  nextTick(() => {
    lastTriggerEl?.focus({ preventScroll: true })
  })
}

function onDialogBackdropClick(event: MouseEvent) {
  if (event.target === modalDialogRef.value) {
    closeInteractiveModal()
  }
}

function measureLayout() {
  const vp = viewportRef.value
  const primary = primarySetRef.value
  if (!vp || !primary) return

  const fitsInFrame = primary.scrollWidth <= vp.clientWidth + 4
  isOverflowing.value = !fitsInFrame

  const baseStride = Math.max(primary.scrollWidth + 24, 1)
  if (props.loopWhenFew || !fitsInFrame) {
    // Đảm bảo tổng chiều rộng các bản sao đủ phủ kín khung nhìn + 1 bước trượt ở mọi kích thước màn hình
    cloneGroupCount.value = Math.max(1, Math.ceil((vp.clientWidth + 64) / baseStride))
  } else {
    cloneGroupCount.value = 1
  }

  nextTick(() => {
    const firstCloneEl = firstCloneSetRef.value
    if (shouldLoop.value && firstCloneEl && primarySetRef.value) {
      const stride = firstCloneEl.offsetLeft - primarySetRef.value.offsetLeft
      setStridePx = stride > 0 ? stride : primarySetRef.value.scrollWidth
      if (setStridePx > 0) {
        posPx = posPx % setStridePx
        if (!isTouchActive.value && !isFocusedWithin.value && vp.scrollLeft === 0) {
          trackOffsetPx.value = posPx
        }
      }
    } else {
      setStridePx = 0
      posPx = 0
      trackOffsetPx.value = 0
    }
  })
}

function tick(ts: number) {
  if (lastTs === null) {
    lastTs = ts
  }
  const dt = Math.min((ts - lastTs) / 1000, 0.08)
  lastTs = ts

  if (isAutoRunning.value && setStridePx > 0) {
    posPx = (posPx + SPEED_PX_PER_SEC * dt) % setStridePx
    trackOffsetPx.value = posPx
  }

  rafId = window.requestAnimationFrame(tick)
}

function transferTransformToScrollLeft() {
  const vp = viewportRef.value
  if (!vp || trackOffsetPx.value === 0) return
  vp.scrollLeft += trackOffsetPx.value
  trackOffsetPx.value = 0
}

function foldScrollLeftBackToTransform() {
  const vp = viewportRef.value
  if (!vp || !shouldLoop.value || setStridePx <= 0) return
  posPx = ((vp.scrollLeft % setStridePx) + setStridePx) % setStridePx
  vp.scrollLeft = 0
  trackOffsetPx.value = posPx
}

function scheduleTouchSettle() {
  if (touchSettleTimer !== null) {
    window.clearTimeout(touchSettleTimer)
  }
  touchSettleTimer = window.setTimeout(() => {
    isTouchActive.value = false
    if (!isFocusedWithin.value) {
      foldScrollLeftBackToTransform()
    }
  }, 320)
}

function onTouchStart() {
  if (!shouldLoop.value) return
  if (touchSettleTimer !== null) {
    window.clearTimeout(touchSettleTimer)
  }
  isTouchActive.value = true
  transferTransformToScrollLeft()
}

function onTouchEnd() {
  if (!shouldLoop.value) return
  scheduleTouchSettle()
}

function onWheel(event: WheelEvent) {
  if (!shouldLoop.value) return
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 2) {
    isTouchActive.value = true
    transferTransformToScrollLeft()
    scheduleTouchSettle()
  }
}

function onViewportScroll() {
  const vp = viewportRef.value
  if (!vp || !shouldLoop.value || setStridePx <= 0) return
  if (!isTouchActive.value && !isFocusedWithin.value && trackOffsetPx.value > 0 && vp.scrollLeft > 0) {
    isTouchActive.value = true
    transferTransformToScrollLeft()
  }
  if (vp.scrollLeft >= setStridePx) {
    vp.scrollLeft -= setStridePx
  }
  if (isTouchActive.value) {
    scheduleTouchSettle()
  }
}

function onFocusIn() {
  isFocusedWithin.value = true
  if (shouldLoop.value) {
    transferTransformToScrollLeft()
  }
}

function onFocusOut(event: FocusEvent) {
  const current = event.currentTarget as HTMLElement | null
  const related = event.relatedTarget as Node | null
  if (current && related && current.contains(related)) return
  isFocusedWithin.value = false
  if (!isTouchActive.value) {
    foldScrollLeftBackToTransform()
  }
}

function onReducedMotionChange(event: MediaQueryListEvent) {
  prefersReducedMotion.value = event.matches
  if (event.matches) {
    trackOffsetPx.value = 0
    posPx = 0
  } else {
    measureLayout()
  }
}

watch(
  () => props.items.length,
  () => {
    nextTick(() => {
      measureLayout()
    })
  }
)

onMounted(() => {
  reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = reducedMotionQuery.matches
  reducedMotionQuery.addEventListener('change', onReducedMotionChange)

  measureLayout()

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      measureLayout()
    })
    if (viewportRef.value) resizeObserver.observe(viewportRef.value)
    if (primarySetRef.value) resizeObserver.observe(primarySetRef.value)
  }

  if (typeof IntersectionObserver !== 'undefined' && rootRef.value) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          isInViewport.value = entry.isIntersecting
        }
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(rootRef.value)
  }

  rafId = window.requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  if (touchSettleTimer !== null) window.clearTimeout(touchSettleTimer)
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  reducedMotionQuery?.removeEventListener('change', onReducedMotionChange)
})
</script>

<template>
  <div ref="rootRef" class="photo-marquee" :class="{ 'photo-marquee--compact': compact }">
    <div
      ref="viewportRef"
      class="photo-marquee__viewport"
      :class="{
        'is-static': isStaticCentered,
        'is-manual': prefersReducedMotion || isFocusedWithin,
        'is-masked': shouldLoop && !isFocusedWithin,
      }"
      :tabindex="shouldLoop || isOverflowing ? 0 : undefined"
      role="region"
      :aria-label="regionLabel"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
      @focusin="onFocusIn"
      @focusout="onFocusOut"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
      @touchcancel.passive="onTouchEnd"
      @wheel.passive="onWheel"
      @scroll.passive="onViewportScroll"
    >
      <div class="photo-marquee__track" :style="trackStyle">
        <!-- Tập thẻ gốc (trình đọc màn hình và bàn phím thao tác tại đây) -->
        <div ref="primarySetRef" class="photo-marquee__set" role="list">
          <div
            v-for="item in items"
            :key="item.id"
            class="photo-marquee__slot"
            role="listitem"
            :data-marquee-item="item.id"
          >
            <button
              v-if="openModalOnSelect"
              type="button"
              class="event-card is-linked is-modal-trigger"
              :data-marquee-trigger="item.id"
              @click="handleCardClick(item, $event)"
              @pointerenter="onCardPointerEnter(item, $event)"
              @pointerleave="onCardPointerLeave($event)"
            >
              <div class="event-card__media">
                <img
                  class="event-card__img"
                  :src="item.imageSrc"
                  :alt="item.imageAlt"
                  :width="item.imageWidth"
                  :height="item.imageHeight"
                  :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                  loading="eager"
                  decoding="async"
                />
                <span v-if="item.isPlaceholder" class="event-card__badge">
                  {{ placeholderBadge }}
                </span>
              </div>
              <h3 class="event-card__title">{{ item.title }}</h3>
            </button>

            <a
              v-else-if="hasValidDetailUrl(item)"
              class="event-card is-linked"
              :href="item.detailUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div class="event-card__media">
                <img
                  class="event-card__img"
                  :src="item.imageSrc"
                  :alt="item.imageAlt"
                  :width="item.imageWidth"
                  :height="item.imageHeight"
                  :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                  loading="eager"
                  decoding="async"
                />
                <span v-if="item.isPlaceholder" class="event-card__badge">
                  {{ placeholderBadge }}
                </span>
              </div>
              <h3 class="event-card__title">{{ item.title }}</h3>
            </a>

            <article v-else class="event-card is-static">
              <div class="event-card__media">
                <img
                  class="event-card__img"
                  :src="item.imageSrc"
                  :alt="item.imageAlt"
                  :width="item.imageWidth"
                  :height="item.imageHeight"
                  :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                  loading="eager"
                  decoding="async"
                />
                <span v-if="item.isPlaceholder" class="event-card__badge">
                  {{ placeholderBadge }}
                </span>
              </div>
              <h3 class="event-card__title">{{ item.title }}</h3>
            </article>
          </div>
        </div>

        <!-- Bản sao nối vòng lặp liền mạch đầu tiên — ẩn hoàn toàn khỏi screen reader và thứ tự Tab -->
        <div
          v-if="shouldLoop"
          ref="firstCloneSetRef"
          class="photo-marquee__set is-clone"
          aria-hidden="true"
          inert
        >
          <div
            v-for="item in items"
            :key="`clone-1-${item.id}`"
            class="photo-marquee__slot"
          >
            <button
              v-if="openModalOnSelect"
              type="button"
              class="event-card is-linked is-modal-trigger"
              tabindex="-1"
              @click="handleCardClick(item, $event)"
              @pointerenter="onCardPointerEnter(item, $event)"
              @pointerleave="onCardPointerLeave($event)"
            >
              <div class="event-card__media">
                <img
                  class="event-card__img"
                  :src="item.imageSrc"
                  alt=""
                  :width="item.imageWidth"
                  :height="item.imageHeight"
                  :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                  loading="eager"
                  decoding="async"
                />
                <span v-if="item.isPlaceholder" class="event-card__badge">
                  {{ placeholderBadge }}
                </span>
              </div>
              <p class="event-card__title">{{ item.title }}</p>
            </button>

            <a
              v-else-if="hasValidDetailUrl(item)"
              class="event-card is-linked"
              :href="item.detailUrl"
              tabindex="-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div class="event-card__media">
                <img
                  class="event-card__img"
                  :src="item.imageSrc"
                  alt=""
                  :width="item.imageWidth"
                  :height="item.imageHeight"
                  :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                  loading="eager"
                  decoding="async"
                />
                <span v-if="item.isPlaceholder" class="event-card__badge">
                  {{ placeholderBadge }}
                </span>
              </div>
              <p class="event-card__title">{{ item.title }}</p>
            </a>

            <div v-else class="event-card is-static">
              <div class="event-card__media">
                <img
                  class="event-card__img"
                  :src="item.imageSrc"
                  alt=""
                  :width="item.imageWidth"
                  :height="item.imageHeight"
                  :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                  loading="eager"
                  decoding="async"
                />
                <span v-if="item.isPlaceholder" class="event-card__badge">
                  {{ placeholderBadge }}
                </span>
              </div>
              <p class="event-card__title">{{ item.title }}</p>
            </div>
          </div>
        </div>

        <!-- Các bản sao bổ sung khi dải gốc ngắn hơn chiều rộng khung nhìn -->
        <template v-if="shouldLoop && cloneGroupCount > 1">
          <div
            v-for="extraIdx in cloneGroupCount - 1"
            :key="`clone-extra-${extraIdx}`"
            class="photo-marquee__set is-clone"
            aria-hidden="true"
            inert
          >
            <div
              v-for="item in items"
              :key="`clone-extra-${extraIdx}-${item.id}`"
              class="photo-marquee__slot"
            >
              <button
                v-if="openModalOnSelect"
                type="button"
                class="event-card is-linked is-modal-trigger"
                tabindex="-1"
                @click="handleCardClick(item, $event)"
                @pointerenter="onCardPointerEnter(item, $event)"
                @pointerleave="onCardPointerLeave($event)"
              >
                <div class="event-card__media">
                  <img
                    class="event-card__img"
                    :src="item.imageSrc"
                    alt=""
                    :width="item.imageWidth"
                    :height="item.imageHeight"
                    :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                    loading="eager"
                    decoding="async"
                  />
                  <span v-if="item.isPlaceholder" class="event-card__badge">
                    {{ placeholderBadge }}
                  </span>
                </div>
                <p class="event-card__title">{{ item.title }}</p>
              </button>

              <a
                v-else-if="hasValidDetailUrl(item)"
                class="event-card is-linked"
                :href="item.detailUrl"
                tabindex="-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div class="event-card__media">
                  <img
                    class="event-card__img"
                    :src="item.imageSrc"
                    alt=""
                    :width="item.imageWidth"
                    :height="item.imageHeight"
                    :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                    loading="eager"
                    decoding="async"
                  />
                  <span v-if="item.isPlaceholder" class="event-card__badge">
                    {{ placeholderBadge }}
                  </span>
                </div>
                <p class="event-card__title">{{ item.title }}</p>
              </a>

              <div v-else class="event-card is-static">
                <div class="event-card__media">
                  <img
                    class="event-card__img"
                    :src="item.imageSrc"
                    alt=""
                    :width="item.imageWidth"
                    :height="item.imageHeight"
                    :style="{ objectPosition: item.imageObjectPosition ?? '50% 25%' }"
                    loading="eager"
                    decoding="async"
                  />
                  <span v-if="item.isPlaceholder" class="event-card__badge">
                    {{ placeholderBadge }}
                  </span>
                </div>
                <p class="event-card__title">{{ item.title }}</p>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Popup xem nhanh khi rê chuột trên desktop (không chặn pointer và không khóa cuộn) -->
    <div
      v-if="openModalOnSelect && modalMode === 'hover' && activeModalItem"
      class="marquee-hover-overlay"
      role="region"
      aria-labelledby="marquee-hover-title"
      data-marquee-hover-popup="true"
    >
      <div class="marquee-modal__panel marquee-hover-overlay__card">
        <figure class="marquee-modal__media">
          <img
            class="marquee-modal__img"
            :src="activeModalItem.imageSrc"
            :alt="activeModalItem.imageAlt"
            :width="activeModalItem.imageWidth"
            :height="activeModalItem.imageHeight"
          />
        </figure>

        <div class="marquee-modal__body">
          <h3 id="marquee-hover-title" class="marquee-modal__title">
            {{ activeModalItem.title }}
          </h3>
          <p v-if="activeModalItem.description" class="marquee-modal__desc">
            {{ activeModalItem.description }}
          </p>
        </div>
      </div>
    </div>

    <!-- Modal tương tác cho mobile chạm & bàn phím Enter/Space -->
    <dialog
      v-if="openModalOnSelect"
      ref="modalDialogRef"
      class="marquee-modal"
      :aria-labelledby="modalMode === 'interactive' && activeModalItem ? 'marquee-modal-title' : undefined"
      data-marquee-modal="true"
      @cancel.prevent="closeInteractiveModal"
      @click="onDialogBackdropClick"
    >
      <div v-if="modalMode === 'interactive' && activeModalItem" class="marquee-modal__panel">
        <button
          type="button"
          class="marquee-modal__close"
          aria-label="Đóng"
          data-marquee-modal-close="true"
          @click="closeInteractiveModal"
        >
          <X :size="18" :stroke-width="2" aria-hidden="true" />
        </button>

        <figure class="marquee-modal__media">
          <img
            class="marquee-modal__img"
            :src="activeModalItem.imageSrc"
            :alt="activeModalItem.imageAlt"
            :width="activeModalItem.imageWidth"
            :height="activeModalItem.imageHeight"
          />
        </figure>

        <div class="marquee-modal__body">
          <h3 id="marquee-modal-title" class="marquee-modal__title">
            {{ activeModalItem.title }}
          </h3>
          <p v-if="activeModalItem.description" class="marquee-modal__desc">
            {{ activeModalItem.description }}
          </p>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.photo-marquee {
  width: 100%;
  min-width: 0;
}

.photo-marquee__viewport {
  margin-inline: calc(var(--page-gutter) * -1);
  padding-inline: var(--page-gutter);
  border-radius: var(--radius-sm);
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.photo-marquee__viewport::-webkit-scrollbar {
  display: none;
}

.photo-marquee__viewport.is-manual {
  scroll-snap-type: none;
  scrollbar-width: thin;
}

.photo-marquee__track {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  width: max-content;
  padding-block: var(--space-2xs);
  will-change: transform;
}

.photo-marquee__viewport.is-static .photo-marquee__track {
  width: 100%;
  justify-content: center;
  will-change: auto;
}

.photo-marquee__set {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
}

.photo-marquee__slot {
  flex: 0 0 clamp(14.5rem, 68vw, 17.5rem);
  scroll-snap-align: start;
  min-width: 0;
}

.event-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  color: var(--color-ink);
  text-decoration: none;
  border-radius: var(--radius-sm);
  min-width: 0;
}

.event-card__media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 15;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: var(--color-paper-2);
  border: var(--rule-hairline);
  transition:
    transform var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out);
}

.event-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--dur-long) var(--ease-out);
}

.event-card__badge {
  position: absolute;
  top: var(--space-sm);
  left: var(--space-sm);
  padding: var(--space-3xs) var(--space-xs);
  border-radius: var(--radius-pill);
  background: var(--color-stage-badge-bg);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
}

.event-card__title {
  margin: 0;
  padding-inline: var(--space-2xs);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1.45;
  text-align: center;
  color: var(--color-ink);
  white-space: normal;
  text-wrap: balance;
  overflow-wrap: break-word;
  min-width: 0;
}

.event-card.is-modal-trigger {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
  text-align: inherit;
  cursor: pointer;
}

.event-card.is-modal-trigger:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 4px;
  border-radius: var(--radius-md);
}

@media (hover: hover) and (pointer: fine) {
  .event-card.is-linked:hover .event-card__media {
    transform: translateY(-2px);
    border-color: var(--color-ink-2);
  }

  .event-card.is-linked:hover .event-card__img {
    transform: scale(1.03);
  }
}

.marquee-hover-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: grid;
  place-items: center;
  padding: var(--space-md);
  background: rgba(24, 16, 20, 0.34);
  pointer-events: none;
}

.marquee-hover-overlay__card {
  width: min(92vw, 46rem);
  max-height: 90svh;
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  box-shadow: 0 24px 56px rgba(24, 16, 20, 0.26);
  overflow: hidden;
  pointer-events: none;
}

.marquee-modal {
  margin: auto;
  padding: 0;
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  box-shadow: 0 24px 56px rgba(24, 16, 20, 0.26);
  width: min(92vw, 46rem);
  max-width: min(92vw, 46rem);
  max-height: 90svh;
  overflow: hidden;
}

.marquee-modal::backdrop {
  background: rgba(24, 16, 20, 0.62);
  backdrop-filter: blur(4px);
}

.marquee-modal__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  max-height: 90svh;
}

.marquee-modal__close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(51, 21, 31, 0.16);
  box-shadow: 0 4px 12px rgba(24, 16, 20, 0.16);
  color: var(--color-ink);
  cursor: pointer;
}

.marquee-modal__close:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 2px;
}

.marquee-modal__media {
  margin: 0;
  width: 100%;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 62svh;
  overflow: hidden;
}

.marquee-modal__img {
  display: block;
  width: 100%;
  max-height: 62svh;
  height: auto;
  object-fit: contain;
}

.marquee-modal__body {
  padding: 1.125rem 1.375rem 1.375rem;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  overflow-y: auto;
}

.marquee-modal__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 0.6vw + 0.95rem, 1.4375rem);
  font-weight: 500;
  line-height: 1.28;
  color: var(--color-ink);
}

.marquee-modal__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-ink-2);
}

.photo-marquee--compact .photo-marquee__slot {
  flex: 0 0 clamp(11.5rem, 53vw, 13.75rem);
}

.photo-marquee--compact .event-card__media {
  aspect-ratio: 4 / 3;
}

.photo-marquee--compact .event-card__title {
  font-size: var(--text-sm);
}

/* Desktop (>= 48rem): ~300px (18.75rem) per card -> đồng nhất giao diện Sự kiện nổi bật */
@media (min-width: 48rem) {
  .photo-marquee__viewport {
    margin-inline: 0;
    padding-inline: 0;
  }

  .photo-marquee__viewport.is-masked {
    mask-image: linear-gradient(90deg, transparent 0%, #000 4%, #000 96%, transparent 100%);
  }

  .photo-marquee__track,
  .photo-marquee__set {
    gap: 1.75rem;
  }

  .photo-marquee__slot {
    flex: 0 0 18.75rem;
  }

  .event-card__title {
    font-size: var(--text-base);
  }

  .photo-marquee--compact .photo-marquee__track,
  .photo-marquee--compact .photo-marquee__set {
    gap: 1.25rem;
  }

  .photo-marquee--compact .photo-marquee__slot {
    flex: 0 0 14.625rem;
  }

  .photo-marquee--compact .event-card__media {
    aspect-ratio: 4 / 3;
  }

  .photo-marquee--compact .event-card__title {
    font-size: var(--text-sm);
  }
}

@media (prefers-reduced-motion: reduce) {
  .photo-marquee__track {
    transform: none !important;
    will-change: auto;
  }
}
</style>
