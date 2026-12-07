<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft } from 'lucide-vue-next'
import {
  SUCCESS_STORIES_BASE_PATH,
  SUCCESS_STORIES_PAGE_COPY,
  findSuccessStoryMetaBySlug,
  resolveSuccessStory,
} from '../config/successStories'
import { navigateApp } from '../composables/useAppRouter'

const props = defineProps<{
  slug: string
}>()

const story = computed(() => {
  const found = findSuccessStoryMetaBySlug(props.slug)
  return found ? resolveSuccessStory(found) : null
})
</script>

<template>
  <main id="main-content" class="story-detail-page" data-story-detail-page="true" tabindex="-1">
    <template v-if="story">
      <!-- 1. Hero & câu chuyện ngắn theo 3 mạch -->
      <section class="story-band story-band--hero" aria-labelledby="story-detail-title">
        <div class="container story-shell">
          <nav class="story-nav" aria-label="Đường dẫn quay lại">
            <a
              class="story-back"
              :href="SUCCESS_STORIES_BASE_PATH"
              data-story-back="true"
              @click="navigateApp(SUCCESS_STORIES_BASE_PATH, $event)"
            >
              <ArrowLeft :size="15" :stroke-width="2" aria-hidden="true" />
              <span>{{ SUCCESS_STORIES_PAGE_COPY.backToListLabel }}</span>
            </a>
          </nav>

          <header class="story-header">
            <span class="story-pill">{{ story.groupLabel }}</span>
            <h1 id="story-detail-title" class="story-title">{{ story.name }}</h1>
            <p class="story-summary">{{ story.summary }}</p>
          </header>

          <div class="story-arc-grid" data-story-arc="true">
            <article class="story-arc-card">
              <h2 class="story-arc-card__title">{{ SUCCESS_STORIES_PAGE_COPY.originHeading }}</h2>
              <p class="story-arc-card__text">{{ story.origin }}</p>
            </article>

            <article class="story-arc-card">
              <h2 class="story-arc-card__title">{{ SUCCESS_STORIES_PAGE_COPY.activitiesHeading }}</h2>
              <p class="story-arc-card__text">{{ story.activities }}</p>
            </article>

            <article class="story-arc-card">
              <h2 class="story-arc-card__title">{{ SUCCESS_STORIES_PAGE_COPY.milestoneHeading }}</h2>
              <p class="story-arc-card__text">{{ story.milestone }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- 2. Bộ ảnh hoạt động cùng chị Ly -->
      <section class="story-band story-band--surface story-band--last" aria-labelledby="story-album-title">
        <div class="container story-shell">
          <header class="story-section-head">
            <span class="story-rule" aria-hidden="true"></span>
            <h2 id="story-album-title" class="story-album-title">{{ story.albumTitle }}</h2>
          </header>

          <ul class="story-album-grid" data-story-album="true">
            <li
              v-for="photo in story.resolvedPhotos"
              :key="photo.id"
              class="story-photo-card"
              :data-story-photo="photo.id"
            >
              <figure class="story-photo-card__figure">
                <div class="story-photo-card__media">
                  <img
                    class="story-photo-card__img"
                    :src="photo.resolvedSrc"
                    :alt="photo.alt"
                    :width="photo.width"
                    :height="photo.height"
                    :style="{ objectPosition: photo.objectPosition ?? '50% 35%' }"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <figcaption v-if="photo.caption" class="story-photo-card__caption">
                  {{ photo.caption }}
                </figcaption>
              </figure>
            </li>
          </ul>
        </div>
      </section>
    </template>
  </main>
</template>

<style scoped>
.story-detail-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.story-band {
  padding-block: clamp(2rem, 4.5vw, 3.5rem);
}

.story-band + .story-band {
  border-top: var(--rule-hairline);
}

.story-band--hero {
  background: var(--color-hero-bg);
}

.story-band--surface {
  background: var(--color-paper);
}

.story-band--last {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.story-shell {
  width: 100%;
  max-width: 68rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.375rem, 2.8vw, 2rem);
}

.story-back {
  display: inline-flex;
  align-items: center;
  gap: 0.4375rem;
  min-height: 2.375rem;
  padding: 0.3125rem 0.875rem 0.3125rem 0.625rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-card-border);
  background: var(--color-surface-white);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  text-decoration: none;
}

.story-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  max-width: 52rem;
}

.story-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-brand-given);
}

.story-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.4vw + 1rem, 2.75rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.story-summary {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.92rem, 1.09375rem);
  line-height: 1.7;
  color: var(--color-ink-2);
}

.story-arc-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-md);
}

.story-arc-card {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding: clamp(1.125rem, 2.5vw, 1.5rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
}

.story-arc-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.45vw + 0.92rem, 1.25rem);
  font-weight: 600;
  color: var(--color-brand-given);
}

.story-arc-card__text {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.story-section-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
}

.story-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.story-album-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 1.5vw + 0.85rem, 2rem);
  font-weight: 500;
  color: var(--color-ink);
}

.story-album-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2.2vw, 1.375rem);
}

.story-photo-card {
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
}

.story-photo-card__figure {
  margin: 0;
  display: flex;
  flex-direction: column;
}

.story-photo-card__media {
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
}

.story-photo-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.story-photo-card__caption {
  padding: 0.875rem 1.125rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-ink-2);
}

@media (min-width: 48rem) {
  .story-album-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 56rem) {
  .story-arc-grid,
  .story-album-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

