<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { ArrowRight, X } from 'lucide-vue-next'
import {
  SUCCESS_STORIES_BASE_PATH,
  getFeaturedFitxCoachStories,
  type ResolvedSuccessStory,
} from '../config/successStories'
import { navigateApp } from '../composables/useAppRouter'

const props = defineProps<{
  stories?: readonly ResolvedSuccessStory[]
}>()

const featuredStories = computed(() =>
  props.stories ? props.stories.slice(0, 3) : getFeaturedFitxCoachStories(3)
)

const hoverPreviewStory = ref<ResolvedSuccessStory | null>(null)
const hoverPreviewStyle = ref<Record<string, string>>({})
const activeModalStory = ref<ResolvedSuccessStory | null>(null)
const modalDialogRef = ref<HTMLDialogElement | null>(null)

let lastTriggerEl: HTMLElement | null = null
let hoverCloseTimer: number | null = null

function cancelHoverClose() {
  if (hoverCloseTimer !== null) {
    window.clearTimeout(hoverCloseTimer)
    hoverCloseTimer = null
  }
}

function scheduleHoverClose() {
  cancelHoverClose()
  hoverCloseTimer = window.setTimeout(() => {
    hoverPreviewStory.value = null
    hoverCloseTimer = null
  }, 90)
}

function positionQuickViewBesideCard(cardEl: HTMLElement) {
  const rect = cardEl.getBoundingClientRect()
  const vw = window.innerWidth
  const vh = window.innerHeight
  const gap = 14
  const popoverW = Math.min(304, vw - 24)
  const spaceRight = vw - rect.right - gap
  const left =
    spaceRight >= popoverW
      ? rect.right + gap
      : Math.max(12, rect.left - gap - popoverW)
  const top = Math.max(16, Math.min(rect.top, vh - 300))

  hoverPreviewStyle.value = {
    width: `${popoverW}px`,
    left: `${Math.round(left)}px`,
    top: `${Math.round(top)}px`,
  }
}

function onCardPointerEnter(story: ResolvedSuccessStory, event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  if (activeModalStory.value) return
  cancelHoverClose()
  const cardEl = event.currentTarget as HTMLElement | null
  if (cardEl) {
    positionQuickViewBesideCard(cardEl)
  }
  hoverPreviewStory.value = story
}

function openStoryModal(story: ResolvedSuccessStory, event: MouseEvent) {
  cancelHoverClose()
  hoverPreviewStory.value = null
  lastTriggerEl = event.currentTarget as HTMLElement | null
  activeModalStory.value = story
  nextTick(() => {
    const dlg = modalDialogRef.value
    if (dlg && !dlg.open) {
      dlg.showModal()
    }
  })
}

function closeStoryModal() {
  const dlg = modalDialogRef.value
  if (dlg?.open) {
    dlg.close()
  }
  activeModalStory.value = null
  nextTick(() => {
    lastTriggerEl?.focus({ preventScroll: true })
  })
}

function onDialogBackdropClick(event: MouseEvent) {
  if (event.target === modalDialogRef.value) {
    closeStoryModal()
  }
}

function getStoryParagraphs(story: ResolvedSuccessStory): readonly string[] {
  if (story.firstPersonStory && story.firstPersonStory.length > 0) {
    return story.firstPersonStory
  }
  return [story.origin, story.activities, story.milestone].filter(Boolean)
}

onBeforeUnmount(() => {
  cancelHoverClose()
})
</script>

<template>
  <div class="fitx-coach-stories" data-fitx-coach-stories="true">
    <div
      v-if="featuredStories.length > 0"
      class="fitx-coach-stories-grid"
      :class="{
        'fitx-coach-stories-grid--single': featuredStories.length === 1,
        'fitx-coach-stories-grid--two': featuredStories.length === 2,
      }"
      data-fitx-coach-stories-grid="true"
    >
      <button
        v-for="story in featuredStories"
        :key="story.slug"
        type="button"
        class="fitx-story-card"
        :data-fitx-story-card="story.slug"
        @pointerenter="onCardPointerEnter(story, $event)"
        @pointerleave="scheduleHoverClose"
        @click="openStoryModal(story, $event)"
      >
        <figure class="fitx-story-card__media">
          <img
            class="fitx-story-card__img"
            :src="story.coverSrc"
            :alt="story.coverAlt"
            :width="story.coverWidth"
            :height="story.coverHeight"
            :style="{ objectPosition: story.coverObjectPosition ?? '50% 28%' }"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div class="fitx-story-card__body">
          <span
            v-if="story.isDemo"
            class="fitx-story-demo-badge"
            data-fitx-story-demo-badge="true"
          >
            Câu chuyện minh họa
          </span>
          <p v-else class="fitx-story-card__coach">{{ story.coachName ?? story.name }}</p>
          <h3 class="fitx-story-card__title">{{ story.storyTitle ?? story.name }}</h3>
          <p class="fitx-story-card__lead">{{ story.summary }}</p>
        </div>
      </button>
    </div>

    <div class="fitx-coach-stories__footer">
      <a
        class="fitx-all-stories-link"
        :href="SUCCESS_STORIES_BASE_PATH"
        data-fitx-all-stories="true"
        @click="navigateApp(SUCCESS_STORIES_BASE_PATH, $event)"
      >
        <span>Xem tất cả câu chuyện</span>
        <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
      </a>
    </div>

    <!-- Bản xem nhanh bên cạnh thẻ khi rê chuột trên desktop -->
    <aside
      v-if="hoverPreviewStory && !activeModalStory"
      class="fitx-story-quickview"
      :style="hoverPreviewStyle"
      aria-label="Xem nhanh câu chuyện hướng dẫn viên"
      data-fitx-story-quickview="true"
      @pointerenter="cancelHoverClose"
      @pointerleave="scheduleHoverClose"
    >
      <figure class="fitx-story-quickview__media">
        <img
          class="fitx-story-quickview__img"
          :src="hoverPreviewStory.coverSrc"
          :alt="hoverPreviewStory.coverAlt"
          :width="hoverPreviewStory.coverWidth"
          :height="hoverPreviewStory.coverHeight"
          :style="{ objectPosition: hoverPreviewStory.coverObjectPosition ?? '50% 28%' }"
        />
      </figure>
      <p class="fitx-story-quickview__summary">{{ hoverPreviewStory.summary }}</p>
    </aside>

    <!-- Modal đọc đầy đủ câu chuyện HLV -->
    <dialog
      ref="modalDialogRef"
      class="fitx-story-modal"
      :aria-labelledby="activeModalStory ? 'fitx-story-modal-title' : undefined"
      data-fitx-story-modal="true"
      @cancel.prevent="closeStoryModal"
      @click="onDialogBackdropClick"
    >
      <div v-if="activeModalStory" class="fitx-story-modal__panel">
        <button
          type="button"
          class="fitx-story-modal__close"
          aria-label="Đóng"
          data-fitx-story-modal-close="true"
          @click="closeStoryModal"
        >
          <X :size="18" :stroke-width="2" aria-hidden="true" />
        </button>

        <div class="fitx-story-modal__content">
          <span
            v-if="activeModalStory.isDemo"
            class="fitx-story-demo-badge"
            data-fitx-story-demo-badge="true"
          >
            Câu chuyện minh họa
          </span>
          <p v-else class="fitx-story-modal__coach">
            {{ activeModalStory.coachName ?? activeModalStory.name }}
          </p>
          <h3 id="fitx-story-modal-title" class="fitx-story-modal__title">
            {{ activeModalStory.storyTitle ?? activeModalStory.name }}
          </h3>

          <div class="fitx-story-modal__paragraphs">
            <p
              v-for="(para, idx) in getStoryParagraphs(activeModalStory)"
              :key="idx"
              class="fitx-story-modal__para"
            >
              {{ para }}
            </p>
          </div>

          <ul
            v-if="activeModalStory.resolvedPhotos.length > 0"
            class="fitx-story-modal__photos"
          >
            <li
              v-for="photo in activeModalStory.resolvedPhotos"
              :key="photo.id"
              class="fitx-story-modal__photo-item"
            >
              <figure class="fitx-story-modal__figure">
                <img
                  class="fitx-story-modal__img"
                  :src="photo.resolvedSrc"
                  :alt="photo.alt"
                  :width="photo.width"
                  :height="photo.height"
                  :style="{ objectPosition: photo.objectPosition ?? '50% 35%' }"
                />
                <figcaption v-if="photo.caption" class="fitx-story-modal__caption">
                  {{ photo.caption }}
                </figcaption>
              </figure>
            </li>
          </ul>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.fitx-coach-stories {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.fitx-coach-stories-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-md);
}

.fitx-coach-stories-grid--single {
  max-width: 24rem;
}

.fitx-story-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 0;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition:
    transform var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    box-shadow var(--dur-short) var(--ease-out);
}

.fitx-story-card:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 3px;
}

.fitx-story-card__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
}

.fitx-story-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fitx-story-card__body {
  padding: 1.125rem 1.25rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.3125rem;
}

.fitx-story-card__coach {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-brand-given);
}

.fitx-story-demo-badge {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  padding: 0.25rem 0.625rem;
  border-radius: var(--radius-pill);
  background: var(--color-status-preview-bg);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-status-preview-ink);
}

.fitx-story-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.45vw + 0.92rem, 1.25rem);
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-ink);
}

.fitx-story-card__lead {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-ink-2);
}

.fitx-coach-stories__footer {
  display: flex;
  align-items: center;
}

.fitx-all-stories-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4375rem;
  min-height: 2.625rem;
  padding: 0.4375rem 1rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-card-border);
  background: var(--color-surface-white);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color var(--dur-micro) var(--ease-out),
    background-color var(--dur-micro) var(--ease-out);
}

/* Hover quick-view bên cạnh thẻ */
.fitx-story-quickview {
  position: fixed;
  z-index: var(--z-modal);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: 0 18px 40px rgba(24, 16, 20, 0.18);
  overflow: hidden;
}

.fitx-story-quickview__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
}

.fitx-story-quickview__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fitx-story-quickview__summary {
  margin: 0;
  padding: 0.875rem 1rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-ink-2);
}

/* Modal đọc đầy đủ */
.fitx-story-modal {
  margin: auto;
  padding: 0;
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  box-shadow: 0 24px 56px rgba(24, 16, 20, 0.26);
  width: min(92vw, 44rem);
  max-width: min(92vw, 44rem);
  max-height: 90svh;
  overflow: hidden;
}

.fitx-story-modal::backdrop {
  background: rgba(24, 16, 20, 0.62);
  backdrop-filter: blur(4px);
}

.fitx-story-modal__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  max-height: 90svh;
}

.fitx-story-modal__close {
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
  color: var(--color-ink);
  cursor: pointer;
}

.fitx-story-modal__close:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 2px;
}

.fitx-story-modal__content {
  padding: 1.5rem 1.5rem 1.75rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  overflow-y: auto;
}

.fitx-story-modal__coach {
  margin: 0;
  padding-right: 2.5rem;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.fitx-story-modal__title {
  margin: 0;
  padding-right: 2.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 0.8vw + 1rem, 1.625rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-ink);
}

.fitx-story-modal__paragraphs {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.fitx-story-modal__para {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.68;
  color: var(--color-ink-2);
}

.fitx-story-modal__photos {
  list-style: none;
  margin: var(--space-2xs) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-sm);
}

.fitx-story-modal__figure {
  margin: 0;
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  overflow: hidden;
}

.fitx-story-modal__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.fitx-story-modal__caption {
  padding: 0.5625rem 0.75rem;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--color-ink-2);
}

@media (hover: hover) and (pointer: fine) {
  .fitx-story-card:hover {
    transform: translateY(-2px);
    border-color: var(--color-brand-given);
  }

  .fitx-all-stories-link:hover {
    border-color: var(--color-brand-given);
    background: var(--color-powder-pink);
  }
}

@media (min-width: 48rem) {
  .fitx-coach-stories-grid:not(.fitx-coach-stories-grid--single) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .fitx-story-modal__photos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 60rem) {
  .fitx-coach-stories-grid:not(.fitx-coach-stories-grid--single):not(.fitx-coach-stories-grid--two) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

