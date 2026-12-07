<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import {
  SUCCESS_STORIES_PAGE_COPY,
  SUCCESS_STORY_ROUTE_META,
  resolveSuccessStory,
} from '../config/successStories'
import { isSuccessStoryPublished } from '../config/successStoriesRoutes'
import { navigateApp } from '../composables/useAppRouter'

const publishedStories = computed(() =>
  SUCCESS_STORY_ROUTE_META.filter(isSuccessStoryPublished).map(resolveSuccessStory)
)
</script>

<template>
  <main id="main-content" class="stories-page" data-success-stories-page="true" tabindex="-1">
    <section class="stories-band stories-band--hero" aria-labelledby="stories-heading">
      <div class="container stories-shell">
        <header class="stories-hero">
          <span class="stories-rule" aria-hidden="true"></span>
          <p class="stories-eyebrow">{{ SUCCESS_STORIES_PAGE_COPY.eyebrow }}</p>
          <h1 id="stories-heading" class="stories-hero__title">
            {{ SUCCESS_STORIES_PAGE_COPY.heading }}
          </h1>
        </header>

        <figure class="stories-cover" data-stories-cover="true">
          <img
            class="stories-cover__img"
            :src="SUCCESS_STORIES_PAGE_COPY.coverSrc"
            :alt="SUCCESS_STORIES_PAGE_COPY.coverAlt"
            loading="eager"
            decoding="sync"
            fetchpriority="high"
          />
        </figure>

        <p class="stories-hero__intro">{{ SUCCESS_STORIES_PAGE_COPY.intro }}</p>

        <ul class="stories-grid" data-stories-grid="true">
          <li
            v-for="story in publishedStories"
            :key="story.slug"
            class="stories-grid__item"
          >
            <a
              class="story-card"
              :href="story.detailPath"
              :data-story-card="story.slug"
              @click="navigateApp(story.detailPath, $event)"
            >
              <figure class="story-card__media">
                <img
                  class="story-card__img"
                  :src="story.coverSrc"
                  :alt="story.coverAlt"
                  :width="story.coverWidth"
                  :height="story.coverHeight"
                  :style="{ objectPosition: story.coverObjectPosition ?? '50% 35%' }"
                  loading="eager"
                  decoding="async"
                />
              </figure>

              <div class="story-card__body">
                <span class="story-card__badge">{{ story.groupLabel }}</span>
                <h2 class="story-card__title">{{ story.name }}</h2>
                <p class="story-card__summary">{{ story.summary }}</p>
                <span class="story-card__more">
                  <span>Xem câu chuyện</span>
                  <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
                </span>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>

<style scoped>
.stories-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.stories-band {
  padding-block: clamp(2.5rem, 5vw, 4.25rem) clamp(4rem, 7vw, 6rem);
}

.stories-shell {
  width: 100%;
  max-width: 72rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 4vw, 3rem);
}

.stories-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  max-width: 50rem;
}

.stories-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.stories-eyebrow {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.stories-hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 2.6vw + 1rem, 3rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.16;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.stories-hero__intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.92rem, 1.09375rem);
  line-height: 1.7;
  color: var(--color-ink-2);
  max-width: 62ch;
}

.stories-cover {
  margin: 0;
  width: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card);
  background: var(--color-surface-white);
}

.stories-cover__img {
  display: block;
  width: 100%;
  height: auto;
}

.stories-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
}

.stories-grid__item {
  min-width: 0;
}

.story-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition:
    transform var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    box-shadow var(--dur-short) var(--ease-out);
}

.story-card:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 3px;
}

.story-card__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
  flex-shrink: 0;
}

.story-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--dur-short) var(--ease-out);
}

.story-card__body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: clamp(1.25rem, 2.5vw, 1.625rem);
}

.story-card__badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.6875rem;
  border-radius: var(--radius-pill);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-brand-given);
}

.story-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 0.65vw + 0.96rem, 1.4375rem);
  font-weight: 500;
  line-height: 1.28;
  color: var(--color-ink);
}

.story-card__summary {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-ink-2);
}

.story-card__more {
  margin-top: auto;
  padding-top: var(--space-2xs);
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-brand-given);
}

@media (hover: hover) and (pointer: fine) {
  .story-card:hover {
    transform: translateY(-3px);
    border-color: var(--color-brand-given);
    box-shadow: 0 14px 30px rgba(51, 21, 31, 0.1), var(--edge-highlight);
  }

  .story-card:hover .story-card__img {
    transform: scale(1.025);
  }
}

@media (min-width: 48rem) {
  .stories-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .stories-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

