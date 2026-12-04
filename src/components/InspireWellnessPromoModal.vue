<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRight, X } from 'lucide-vue-next'
import portraitImg from '../assets/images/khanh-ly-portrait.jpg'
import { isValidContactTopic, type ContactTopicId } from '../config/contactForm'
import { openContactModal, setModalOpenState } from '../composables/useContactNavigation'

const STORAGE_KEY = 'khanhly_inspire_wellness_home_modal_seen_v1'
const HEALTH_TOPIC_ID: ContactTopicId = 'cham-soc-tu-van-suc-khoe'

const PROMO_COPY = {
  title: 'Inspire Wellness',
  subtitle: 'Dinh dưỡng & chăm sóc sức khỏe chủ động',
  ctaLabel: 'Nhận tư vấn sức khỏe',
  closeLabel: 'Đóng hộp thoại giới thiệu Inspire Wellness',
  portraitAlt: 'Chân dung Nguyễn Khánh Ly — Inspire Wellness',
} as const

// Dự phòng trong bộ nhớ phiên làm việc nếu trình duyệt chặn localStorage
let seenInMemory = false

const dialogRef = ref<HTMLDialogElement | null>(null)
const shellRef = ref<HTMLElement | null>(null)
const closeBtnRef = ref<HTMLButtonElement | null>(null)
const ctaBtnRef = ref<HTMLButtonElement | null>(null)
const isOpen = ref(false)

let isArmed = false
let baselineScrollY = 0
let armTimerId: number | null = null
let previouslyFocusedEl: HTMLElement | null = null

function hasSeenPromoModal(): boolean {
  if (seenInMemory) return true
  if (typeof window === 'undefined') return true
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function markPromoModalSeen(): void {
  seenInMemory = true
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // Trình duyệt chặn storage ở chế độ ẩn danh — vẫn giữ cờ seenInMemory
  }
}

function getHeaderBottomPx(): number {
  const headerEl = document.querySelector<HTMLElement>('.site-header')
  return headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 72
}

function isHeroScrolledPast(): boolean {
  const heroEl = document.getElementById('hero')
  if (!heroEl) return false
  const heroBottom = heroEl.getBoundingClientRect().bottom
  return heroBottom <= getHeaderBottomPx() + 8
}

function hasNonHeroHashTarget(): boolean {
  if (typeof window === 'undefined') return false
  const rawHash = window.location.hash.trim()
  if (!rawHash || rawHash === '#') return false
  const sectionId = rawHash.slice(1).split('?')[0]?.toLowerCase() ?? ''
  return sectionId.length > 0 && sectionId !== 'hero'
}

function detachScrollWatcher() {
  window.removeEventListener('scroll', handleWindowScroll)
  if (armTimerId !== null) {
    window.clearTimeout(armTimerId)
    armTimerId = null
  }
}

async function openModal() {
  if (isOpen.value || hasSeenPromoModal()) return
  // Không mở đè lên một <dialog> khác nếu đang mở (ví dụ hộp thoại xem clip)
  if (document.querySelector('dialog[open]')) return

  const dialogEl = dialogRef.value
  if (!dialogEl) return

  previouslyFocusedEl =
    document.activeElement instanceof HTMLElement ? document.activeElement : null

  markPromoModalSeen()
  detachScrollWatcher()
  isOpen.value = true
  setModalOpenState('promo-modal', true)

  await nextTick()
  if (!dialogEl.open) {
    dialogEl.showModal()
  }
  document.documentElement.style.overflow = 'hidden'

  await nextTick()
  closeBtnRef.value?.focus({ preventScroll: true })
}

function closeModal(restoreFocus = true) {
  const dialogEl = dialogRef.value
  if (dialogEl?.open) {
    dialogEl.close()
  }
  isOpen.value = false
  setModalOpenState('promo-modal', false)
  document.documentElement.style.overflow = ''

  const targetToRestore = previouslyFocusedEl
  previouslyFocusedEl = null
  if (restoreFocus && targetToRestore && targetToRestore.isConnected) {
    nextTick(() => {
      targetToRestore.focus({ preventScroll: true })
    })
  }
}

function handleWindowScroll() {
  if (!isArmed || isOpen.value || hasSeenPromoModal()) return
  // Yêu cầu người dùng chủ động cuộn xuống vượt qua vị trí ban đầu và đi qua hết phần Hero
  if (window.scrollY > baselineScrollY + 80 && isHeroScrolledPast()) {
    void openModal()
  }
}

function handleDialogCancel(event: Event) {
  event.preventDefault()
  closeModal(true)
}

function handleBackdropClick(event: MouseEvent) {
  if (!shellRef.value) return
  if (!shellRef.value.contains(event.target as Node)) {
    closeModal(true)
  }
}

function handleDialogKeydown(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !isOpen.value) return
  const focusables = [closeBtnRef.value, ctaBtnRef.value].filter(
    (el): el is HTMLButtonElement => Boolean(el)
  )
  if (focusables.length < 2) return

  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!
  const active = document.activeElement

  if (event.shiftKey) {
    if (active === first || !shellRef.value?.contains(active)) {
      event.preventDefault()
      last.focus({ preventScroll: true })
    }
  } else if (active === last || !shellRef.value?.contains(active)) {
    event.preventDefault()
    first.focus({ preventScroll: true })
  }
}

async function handleConsultationClick() {
  const triggerToPreserve = previouslyFocusedEl
  closeModal(false)
  await nextTick()
  const targetTopic = isValidContactTopic(HEALTH_TOPIC_ID) ? HEALTH_TOPIC_ID : undefined
  openContactModal({
    topic: targetTopic,
    triggerEl: triggerToPreserve,
  })
}

onMounted(() => {
  if (typeof window === 'undefined' || hasSeenPromoModal()) return
  // Mở thẳng link tới mục bên dưới hero (ví dụ /#talks, /#lien-he) -> không tự bật modal
  if (hasNonHeroHashTarget()) return

  // Chờ qua nhịp khôi phục vị trí cuộn của trình duyệt khi tải lại trang rồi mới kiểm tra Hero
  armTimerId = window.setTimeout(() => {
    armTimerId = null
    if (hasSeenPromoModal() || hasNonHeroHashTarget()) return

    // Nếu tải lại trang ở vị trí cuộn cũ đã qua hero -> không tự bật modal
    if (isHeroScrolledPast()) return

    baselineScrollY = window.scrollY
    isArmed = true
    window.addEventListener('scroll', handleWindowScroll, { passive: true })
  }, 150)
})

onBeforeUnmount(() => {
  detachScrollWatcher()
  if (isOpen.value) {
    setModalOpenState('promo-modal', false)
    document.documentElement.style.overflow = ''
  }
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="iw-promo-modal"
    data-promo-modal="inspire-wellness"
    aria-labelledby="iw-promo-title"
    aria-describedby="iw-promo-subtitle"
    @cancel="handleDialogCancel"
    @click="handleBackdropClick"
    @keydown="handleDialogKeydown"
  >
    <div ref="shellRef" class="iw-promo-modal__shell">
      <div class="iw-promo-modal__poster">
        <!-- Nút X nổi bật ở góc trên bên phải poster -->
        <button
          ref="closeBtnRef"
          type="button"
          class="iw-promo-modal__close"
          data-promo-close="true"
          :aria-label="PROMO_COPY.closeLabel"
          @click="closeModal(true)"
        >
          <X :size="18" :stroke-width="2.1" aria-hidden="true" />
        </button>

        <!-- Ảnh chân dung khung dọc giữ rõ gương mặt -->
        <figure class="iw-promo-modal__media">
          <img
            class="iw-promo-modal__img"
            :src="portraitImg"
            :alt="PROMO_COPY.portraitAlt"
            width="960"
            height="960"
            decoding="async"
          />
        </figure>

        <!-- Chỉ có đúng hai dòng chữ trên poster -->
        <div class="iw-promo-modal__caption">
          <span class="iw-promo-modal__rule" aria-hidden="true"></span>
          <h2 id="iw-promo-title" class="iw-promo-modal__title">
            {{ PROMO_COPY.title }}
          </h2>
          <p id="iw-promo-subtitle" class="iw-promo-modal__subtitle">
            {{ PROMO_COPY.subtitle }}
          </p>
        </div>
      </div>

      <!-- Nút hành động đặt ngay dưới poster -->
      <button
        ref="ctaBtnRef"
        type="button"
        class="iw-promo-modal__cta"
        data-promo-cta="true"
        @click="handleConsultationClick"
      >
        <span class="iw-promo-modal__cta-label">{{ PROMO_COPY.ctaLabel }}</span>
        <span class="iw-promo-modal__cta-icon" aria-hidden="true">
          <ArrowRight :size="16" :stroke-width="2" />
        </span>
      </button>
    </div>
  </dialog>
</template>

<style scoped>
.iw-promo-modal {
  position: fixed;
  inset: 0;
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: clamp(0.75rem, 3vw, 1.5rem);
  border: 0;
  background: transparent;
  overflow: hidden;
  overscroll-behavior: contain;
}

.iw-promo-modal[open] {
  display: grid;
  place-items: center;
}

.iw-promo-modal::backdrop {
  background: var(--color-modal-backdrop);
  backdrop-filter: blur(4px);
}

.iw-promo-modal__shell {
  width: min(calc(100vw - 2rem), 22.5rem);
  max-height: calc(100vh - 2rem);
  max-height: calc(100dvh - 2rem);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-sm);
  animation: iw-promo-enter var(--dur-short) var(--ease-out) both;
}

/* Poster dọc phong cách hồng kem đồng nhất với website Nguyễn Khánh Ly */
.iw-promo-modal__poster {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 0 1 auto;
  min-height: 0;
  border-radius: var(--radius-lg);
  background: var(--color-paper-blush);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-modal), var(--edge-highlight);
  overflow: hidden;
}

.iw-promo-modal__close {
  position: absolute;
  top: var(--space-sm);
  right: var(--space-sm);
  z-index: var(--z-raised);
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-card-border);
  background: var(--color-surface-white);
  color: var(--color-ink);
  box-shadow: var(--shadow-card);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .iw-promo-modal__close:hover {
    background: var(--color-paper-blush);
    border-color: var(--color-accent);
    transform: scale(1.04);
  }
}

.iw-promo-modal__media {
  margin: 0;
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  aspect-ratio: 4 / 5;
  max-height: min(56svh, 24.5rem);
  background: var(--color-paper-2);
  overflow: hidden;
}

.iw-promo-modal__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 53% 14%;
}

.iw-promo-modal__caption {
  flex: 0 0 auto;
  padding: clamp(1rem, 2.5vw, 1.375rem) clamp(1.125rem, 3vw, 1.5rem);
  background: var(--color-paper-blush);
  border-top: var(--rule-hairline);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-2xs);
}

.iw-promo-modal__rule {
  display: block;
  width: 2rem;
  height: 2px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  margin-bottom: var(--space-3xs);
}

.iw-promo-modal__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 2vw + 0.9rem, 1.875rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 30;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--color-brand-given);
}

.iw-promo-modal__subtitle {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.875rem, 0.5vw + 0.78rem, 0.96875rem);
  font-weight: 500;
  line-height: 1.45;
  color: var(--color-ink);
  text-wrap: balance;
}

/* Nút hành động ngay dưới poster */
.iw-promo-modal__cta {
  flex: 0 0 auto;
  width: 100%;
  min-height: 3.125rem;
  padding: var(--space-xs) var(--space-xs) var(--space-xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  box-shadow: var(--shadow-modal);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.2;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.iw-promo-modal__cta-label {
  flex: 1 1 auto;
  text-align: center;
  padding-left: 1.5rem;
}

.iw-promo-modal__cta-icon {
  width: 2.125rem;
  height: 2.125rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-paper);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform var(--dur-short) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .iw-promo-modal__cta:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .iw-promo-modal__cta:hover .iw-promo-modal__cta-icon {
    transform: translateX(2px);
  }
}

.iw-promo-modal__cta:active {
  background: var(--color-accent-active);
  transform: translateY(0);
}

/* Thu gọn tỷ lệ ảnh trên màn hình thấp / mobile nhỏ để luôn thấy trọn ảnh + nút X + nút tư vấn cùng lúc */
@media (max-height: 700px) {
  .iw-promo-modal__media {
    max-height: 48svh;
  }

  .iw-promo-modal__caption {
    padding: 0.75rem 1rem;
  }
}

@media (max-height: 580px) {
  .iw-promo-modal__media {
    max-height: 42svh;
  }
}

@keyframes iw-promo-enter {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .iw-promo-modal__shell {
    animation: none;
  }

  .iw-promo-modal__close,
  .iw-promo-modal__cta,
  .iw-promo-modal__cta-icon {
    transition: none;
  }
}
</style>
