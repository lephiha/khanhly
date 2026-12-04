<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, MessageCircle } from 'lucide-vue-next'
import {
  BLOG_BASE_PATH,
  BLOG_PAGE_COPY,
  buildFacebookPostEmbedUrl,
  findBlogPostBySlug,
  hasValidFacebookPostUrl,
  isBlogPostPublished,
} from '../config/blog'
import { navigateApp } from '../composables/useAppRouter'
import { openContactModal } from '../composables/useContactNavigation'

const props = defineProps<{
  slug: string
}>()

const post = computed(() => findBlogPostBySlug(props.slug))

const isPublished = computed(() => Boolean(post.value && isBlogPostPublished(post.value)))

const facebookPostUrl = computed(() => {
  if (!post.value || !hasValidFacebookPostUrl(post.value)) return null
  return post.value.facebookPostUrl.trim()
})

const embedUrl = computed(() => {
  if (!facebookPostUrl.value) return ''
  return buildFacebookPostEmbedUrl(facebookPostUrl.value)
})

const embedDesktopHeightPx = computed(() => {
  if (!post.value) return 700
  return Math.max(post.value.embedInitialHeight, post.value.embedMinHeight, 680)
})

const embedMobileHeightPx = computed(() => {
  // Trên màn hình hẹp chữ trong bài Facebook xuống nhiều dòng hơn -> tăng chiều cao tối thiểu để không cắt nội dung
  return Math.max(embedDesktopHeightPx.value + 96, 780)
})
</script>

<template>
  <main id="main-content" class="blog-detail" tabindex="-1">
    <section class="blog-detail__section" aria-labelledby="blog-detail-heading">
      <div class="container blog-detail__inner">
        <nav class="blog-detail__nav" aria-label="Điều hướng quay lại">
          <a
            class="blog-detail__back"
            :href="BLOG_BASE_PATH"
            @click="navigateApp(BLOG_BASE_PATH, $event)"
          >
            <ArrowLeft :size="16" :stroke-width="2" aria-hidden="true" />
            <span>{{ BLOG_PAGE_COPY.backToBlogLabel }}</span>
          </a>
        </nav>

        <article v-if="post" class="blog-article" :data-blog-detail="post.slug">
          <header class="blog-article__head">
            <div class="blog-article__meta">
              <span class="blog-article__topic">{{ post.topic }}</span>
              <span v-if="!isPublished" class="blog-article__draft-pill">
                {{ BLOG_PAGE_COPY.draftBadgeLabel }}
              </span>
            </div>

            <h1 id="blog-detail-heading" class="blog-article__title">
              {{ post.title }}
            </h1>

            <p class="blog-article__excerpt">
              {{ post.excerpt }}
            </p>
          </header>

          <!-- Khi bài đã gắn URL Facebook thật và ở trạng thái xuất bản -->
          <div
            v-if="isPublished && facebookPostUrl"
            class="blog-embed-card"
            data-blog-embed="live"
            :data-embed-initial-height="post.embedInitialHeight"
            :style="{
              '--blog-embed-h-desktop': `${embedDesktopHeightPx}px`,
              '--blog-embed-h-mobile': `${embedMobileHeightPx}px`,
            }"
          >
            <div class="blog-embed-card__stage">
              <iframe
                :key="post.slug"
                class="blog-embed-card__iframe"
                :src="embedUrl"
                :title="post.title"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowfullscreen="true"
                scrolling="yes"
                frameborder="0"
                loading="eager"
              ></iframe>
            </div>

            <div class="blog-embed-card__bar">
              <span class="blog-embed-card__hint">{{ BLOG_PAGE_COPY.embedFallbackHint }}</span>
              <a
                class="blog-embed-card__fb-link"
                :href="facebookPostUrl"
                target="_blank"
                rel="noopener noreferrer"
                data-blog-facebook-link="true"
              >
                <span>{{ BLOG_PAGE_COPY.viewOriginalFacebookLabel }}</span>
                <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
              </a>
            </div>
          </div>

          <!-- Khi bài chưa có URL Facebook gốc -> hiển thị trạng thái bản nháp rõ ràng -->
          <div v-else class="blog-draft-card" data-blog-embed="draft">
            <figure v-if="post.coverSrc" class="blog-draft-card__media">
              <img
                class="blog-draft-card__img"
                :src="post.coverSrc"
                :alt="post.coverAlt"
                :width="post.coverWidth"
                :height="post.coverHeight"
                :style="{ objectPosition: post.coverObjectPosition ?? '50% 20%' }"
                decoding="async"
              />
            </figure>

            <div class="blog-draft-card__body">
              <span class="blog-draft-card__badge">
                <FileText :size="14" :stroke-width="2" aria-hidden="true" />
                <span>{{ BLOG_PAGE_COPY.draftDetailBadge }}</span>
              </span>

              <h2 class="blog-draft-card__title">
                {{ BLOG_PAGE_COPY.draftDetailHeading }}
              </h2>

              <p class="blog-draft-card__desc">
                {{ BLOG_PAGE_COPY.draftDetailDescription }}
              </p>

              <div class="blog-draft-card__actions">
                <button
                  type="button"
                  class="blog-draft-card__cta"
                  data-blog-contact-cta="true"
                  @click="openContactModal({ event: $event })"
                >
                  <span class="blog-draft-card__cta-leading">
                    <MessageCircle :size="17" :stroke-width="2" aria-hidden="true" />
                    <span>{{ BLOG_PAGE_COPY.draftDetailContactLabel }}</span>
                  </span>
                  <span class="blog-draft-card__cta-icon" aria-hidden="true">
                    <ArrowRight :size="16" :stroke-width="2" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Khi không tìm thấy slug bài viết -->
        <div v-else class="blog-empty">
          <h1 id="blog-detail-heading" class="blog-empty__title">
            {{ BLOG_PAGE_COPY.notFoundHeading }}
          </h1>
          <p class="blog-empty__desc">
            {{ BLOG_PAGE_COPY.notFoundDescription }}
          </p>
          <a
            class="blog-empty__btn"
            :href="BLOG_BASE_PATH"
            @click="navigateApp(BLOG_BASE_PATH, $event)"
          >
            <span>{{ BLOG_PAGE_COPY.backToBlogLabel }}</span>
            <span class="blog-empty__btn-icon" aria-hidden="true">
              <ArrowRight :size="16" :stroke-width="2" />
            </span>
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.blog-detail {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.blog-detail__section {
  padding-block: clamp(2.25rem, 4.5vw, 3.75rem) clamp(4rem, 7vw, 6rem);
}

.blog-detail__inner {
  width: 100%;
  max-width: 54rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2.25rem);
}

.blog-detail__nav {
  display: flex;
  align-items: center;
}

.blog-detail__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 44px;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-pill);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-ink);
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.blog-article {
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2rem);
}

.blog-article__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
}

.blog-article__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
}

.blog-article__topic {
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

.blog-article__draft-pill {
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

.blog-article__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.625rem, 2.2vw + 1rem, 2.625rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.blog-article__excerpt {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.92rem, 1.09375rem);
  line-height: 1.7;
  color: var(--color-ink-2);
  max-width: 60ch;
}

/* Khung bài Facebook nhúng khi đã gắn URL thật */
.blog-embed-card {
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
}

.blog-embed-card__stage {
  display: flex;
  justify-content: center;
  width: 100%;
  max-width: 100%;
  padding: clamp(0.625rem, 2.5vw, 1.75rem);
  background: var(--color-card-blush-white);
  overflow-x: hidden;
}

.blog-embed-card__iframe {
  display: block;
  width: 100%;
  max-width: 31.25rem;
  min-width: 0;
  height: var(--blog-embed-h-mobile, 48rem);
  border: 0;
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  overflow: auto;
}

@media (min-width: 36rem) {
  .blog-embed-card__iframe {
    height: var(--blog-embed-h-desktop, 44rem);
  }
}

.blog-embed-card__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs) var(--space-md);
  padding: var(--space-md) clamp(1.125rem, 3vw, 1.75rem);
  border-top: var(--rule-hairline);
  background: var(--color-paper-blush);
}

.blog-embed-card__hint {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.45;
  color: var(--color-muted);
}

.blog-embed-card__fb-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  min-height: 40px;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
  text-decoration: none;
  border-bottom: 1.5px solid var(--color-accent);
  white-space: nowrap;
}

/* Trạng thái bản nháp khi chưa có URL Facebook thật */
.blog-draft-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
}

.blog-draft-card__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
}

.blog-draft-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blog-draft-card__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  padding: clamp(1.375rem, 3.25vw, 2.25rem);
}

.blog-draft-card__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  padding: 0.375rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-status-preview-bg);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.3;
}

.blog-draft-card__title {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 0.9vw + 0.96rem, 1.5rem);
  font-weight: 500;
  line-height: 1.28;
  color: var(--color-ink);
}

.blog-draft-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.68;
  color: var(--color-ink-2);
  max-width: 56ch;
}

.blog-draft-card__actions {
  margin-top: var(--space-xs);
  width: 100%;
  display: flex;
}

.blog-draft-card__cta {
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
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.blog-draft-card__cta-leading {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
}

.blog-draft-card__cta-icon {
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

/* Trạng thái không tìm thấy bài */
.blog-empty {
  padding: var(--space-2xl) var(--space-lg);
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
}

.blog-empty__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 500;
  color: var(--color-ink);
}

.blog-empty__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.6;
  color: var(--color-ink-2);
}

.blog-empty__btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  min-height: 3rem;
  padding: var(--space-xs) var(--space-xs) var(--space-xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
}

.blog-empty__btn-icon {
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-paper);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

@media (hover: hover) and (pointer: fine) {
  .blog-detail__back:hover {
    background: var(--color-paper-2);
    border-color: var(--color-accent);
    transform: translateX(-2px);
  }

  .blog-embed-card__fb-link:hover {
    color: var(--color-brand-given);
  }

  .blog-draft-card__cta:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .blog-draft-card__cta:hover .blog-draft-card__cta-icon {
    transform: translateX(2px);
  }
}

@media (min-width: 26rem) {
  .blog-draft-card__cta {
    width: auto;
    justify-content: center;
  }
}

@media (min-width: 48rem) {
  .blog-draft-card {
    grid-template-columns: minmax(15rem, 19rem) minmax(0, 1fr);
    align-items: stretch;
  }

  .blog-draft-card__media {
    aspect-ratio: 4 / 5;
    height: 100%;
    border-bottom: 0;
    border-right: var(--rule-hairline);
  }
}

@media (prefers-reduced-motion: reduce) {
  .blog-detail__back,
  .blog-draft-card__cta,
  .blog-draft-card__cta-icon {
    transition: none;
  }
}
</style>

