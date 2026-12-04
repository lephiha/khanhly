<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import {
  BLOG_PAGE_COPY,
  BLOG_POSTS,
  isBlogPostPublished,
  type BlogPostItem,
} from '../config/blog'
import { navigateApp } from '../composables/useAppRouter'

function hasCover(post: BlogPostItem): post is BlogPostItem & { coverSrc: string } {
  return typeof post.coverSrc === 'string' && post.coverSrc.trim().length > 0
}
</script>

<template>
  <main id="main-content" class="blog-page" tabindex="-1">
    <section class="blog-page__section" aria-labelledby="blog-heading">
      <div class="container blog-page__inner">
        <header class="blog-page__head">
          <span class="blog-page__rule" aria-hidden="true"></span>
          <h1 id="blog-heading" class="blog-page__title">
            {{ BLOG_PAGE_COPY.heading }}
          </h1>
          <p class="blog-page__intro">
            {{ BLOG_PAGE_COPY.intro }}
          </p>
        </header>

        <ul
          class="blog-grid"
          :class="{ 'blog-grid--single': BLOG_POSTS.length === 1 }"
          data-blog-list="true"
        >
          <li v-for="post in BLOG_POSTS" :key="post.slug" class="blog-grid__item">
            <article
              class="blog-card"
              :class="{ 'blog-card--featured': BLOG_POSTS.length === 1 }"
              :data-blog-slug="post.slug"
              :data-blog-status="isBlogPostPublished(post) ? 'published' : 'draft'"
            >
              <a
                class="blog-card__media-link"
                :href="post.detailPath"
                :aria-label="`${BLOG_PAGE_COPY.readArticleLabel}: ${post.title}`"
                @click="navigateApp(post.detailPath, $event)"
              >
                <img
                  v-if="hasCover(post)"
                  class="blog-card__cover"
                  :class="{ 'blog-card__cover--contain': post.coverFit === 'contain' }"
                  :src="post.coverSrc"
                  :alt="post.coverAlt"
                  :width="post.coverWidth"
                  :height="post.coverHeight"
                  :style="{ objectPosition: post.coverObjectPosition ?? '50% 20%' }"
                  decoding="async"
                />
                <div v-else class="blog-card__cover-fallback">
                  <span>{{ post.title }}</span>
                </div>
              </a>

              <div class="blog-card__body">
                <div class="blog-card__meta">
                  <span class="blog-card__topic" data-blog-topic="true">{{ post.topic }}</span>
                  <span
                    v-if="!isBlogPostPublished(post)"
                    class="blog-card__draft"
                    data-blog-draft-badge="true"
                  >
                    {{ BLOG_PAGE_COPY.draftBadgeLabel }}
                  </span>
                </div>

                <h2 class="blog-card__title">
                  <a
                    class="blog-card__title-link"
                    :href="post.detailPath"
                    @click="navigateApp(post.detailPath, $event)"
                  >
                    {{ post.title }}
                  </a>
                </h2>

                <p class="blog-card__excerpt">{{ post.excerpt }}</p>

                <div class="blog-card__footer">
                  <a
                    class="blog-card__cta"
                    :href="post.detailPath"
                    :data-blog-read="post.slug"
                    @click="navigateApp(post.detailPath, $event)"
                  >
                    <span>{{ BLOG_PAGE_COPY.readArticleLabel }}</span>
                    <span class="blog-card__cta-icon" aria-hidden="true">
                      <ArrowRight :size="16" :stroke-width="2" />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>

<style scoped>
.blog-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.blog-page__section {
  padding-block: clamp(2.75rem, 5vw, 4.5rem) clamp(4rem, 7vw, 6rem);
}

.blog-page__inner {
  width: 100%;
  max-width: 62rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 4vw, 3rem);
}

.blog-page__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  max-width: 48rem;
}

.blog-page__rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.blog-page__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2rem, 2.6vw + 1.1rem, 3.125rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.blog-page__intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.35vw + 0.92rem, 1.09375rem);
  line-height: 1.68;
  color: var(--color-ink-2);
  max-width: 58ch;
}

.blog-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.75vw, 2rem);
}

.blog-grid__item {
  min-width: 0;
}

.blog-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  min-width: 0;
}

.blog-card__media-link {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  background: var(--color-paper-blush);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
  text-decoration: none;
  flex-shrink: 0;
}

.blog-card__cover {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--dur-long) var(--ease-out);
}

.blog-card__cover--contain {
  object-fit: contain;
  padding: var(--space-xs);
}

.blog-card__cover-fallback {
  width: 100%;
  height: 100%;
  padding: var(--space-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: var(--font-display);
  font-size: var(--text-lg);
  color: var(--color-ink);
}

.blog-card__body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  padding: clamp(1.25rem, 2.75vw, 1.75rem);
  min-width: 0;
}

.blog-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
}

.blog-card__topic {
  display: inline-flex;
  align-items: center;
  padding: 0.3125rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.3;
}

.blog-card__draft {
  display: inline-flex;
  align-items: center;
  padding: 0.3125rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-paper-2);
  border: 1px solid var(--color-rule);
  color: var(--color-ink-2);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.3;
}

.blog-card__title {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 0.7vw + 0.96rem, 1.4375rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 25;
  line-height: 1.28;
  letter-spacing: -0.018em;
  color: var(--color-ink);
  text-wrap: balance;
}

.blog-card__title-link {
  color: inherit;
  text-decoration: none;
  transition: color var(--dur-micro) var(--ease-out);
}

.blog-card__excerpt {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 0.2vw + 0.9rem, 1.03125rem);
  line-height: 1.68;
  color: var(--color-ink-2);
  max-width: 56ch;
}

.blog-card__footer {
  margin-top: auto;
  padding-top: var(--space-sm);
  width: 100%;
  display: flex;
}

.blog-card__cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  width: 100%;
  min-height: 3rem;
  padding: var(--space-2xs) var(--space-xs) var(--space-2xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.blog-card__cta-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-paper);
  flex-shrink: 0;
  transition: transform var(--dur-short) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .blog-card__media-link:hover .blog-card__cover {
    transform: scale(1.03);
  }

  .blog-card__title-link:hover {
    color: var(--color-brand-given);
  }

  .blog-card__cta:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .blog-card__cta:hover .blog-card__cta-icon {
    transform: translateX(2px);
  }
}

.blog-card__cta:active {
  transform: translateY(0);
}

@media (min-width: 26rem) {
  .blog-card__cta {
    width: auto;
    justify-content: center;
  }
}

@media (min-width: 48rem) {
  .blog-grid:not(.blog-grid--single) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .blog-card--featured {
    display: grid;
    grid-template-columns: minmax(16rem, 22rem) minmax(0, 1fr);
    align-items: stretch;
  }

  .blog-card--featured .blog-card__media-link {
    aspect-ratio: 4 / 3;
    height: 100%;
    border-bottom: 0;
    border-right: var(--rule-hairline);
  }
}

@media (min-width: 64rem) {
  .blog-page__inner {
    max-width: 72rem;
  }

  .blog-grid:not(.blog-grid--single) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .blog-card__cover,
  .blog-card__title-link,
  .blog-card__cta,
  .blog-card__cta-icon {
    transition: none;
  }
}
</style>

