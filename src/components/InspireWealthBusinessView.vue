<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, ArrowRight, Play } from 'lucide-vue-next'
import { resolveTopicRelatedVideos } from '../config/inspireWellnessPage'
import { WEALTH_BUSINESS_PAGE_CONTENT } from '../config/inspireWealthPages'
import { navigateApp } from '../composables/useAppRouter'
import { openContactModal } from '../composables/useContactNavigation'

const businessVideos = computed(() =>
  resolveTopicRelatedVideos(WEALTH_BUSINESS_PAGE_CONTENT.selectedBusinessVideoSlugs, 3)
)

function handleBusinessInquiry(event: MouseEvent) {
  openContactModal({
    topic: WEALTH_BUSINESS_PAGE_CONTENT.ctaSection.topic,
    messagePrefill: WEALTH_BUSINESS_PAGE_CONTENT.ctaSection.prefill,
    event,
  })
}
</script>

<template>
  <main id="main-content" class="wbiz-page" data-wealth-business-page="true" tabindex="-1">
    <!-- 1. Hero -->
    <section class="wbiz-hero" aria-labelledby="wbiz-hero-title">
      <div class="container wbiz-shell">
        <div class="wbiz-hero__grid">
          <div class="wbiz-hero__copy">
            <a
              class="wbiz-back"
              :href="WEALTH_BUSINESS_PAGE_CONTENT.backLink.href"
              data-wbiz-back="true"
              @click="navigateApp(WEALTH_BUSINESS_PAGE_CONTENT.backLink.href, $event)"
            >
              <ArrowLeft :size="15" :stroke-width="2" aria-hidden="true" />
              <span>{{ WEALTH_BUSINESS_PAGE_CONTENT.backLink.label }}</span>
            </a>

            <span class="wbiz-rule" aria-hidden="true"></span>
            <p class="wbiz-eyebrow">{{ WEALTH_BUSINESS_PAGE_CONTENT.hero.eyebrow }}</p>
            <h1 id="wbiz-hero-title" class="wbiz-hero__title">
              {{ WEALTH_BUSINESS_PAGE_CONTENT.hero.title }}
            </h1>
            <p class="wbiz-hero__intro">{{ WEALTH_BUSINESS_PAGE_CONTENT.hero.intro }}</p>

            <div class="wbiz-hero__actions">
              <button
                type="button"
                class="wbiz-primary-btn"
                data-wbiz-hero-cta="true"
                @click="handleBusinessInquiry"
              >
                <span>{{ WEALTH_BUSINESS_PAGE_CONTENT.hero.ctaLabel }}</span>
                <span class="wbiz-primary-btn__icon" aria-hidden="true">
                  <ArrowRight :size="16" :stroke-width="2" />
                </span>
              </button>
            </div>
          </div>

          <figure class="wbiz-hero__media">
            <img
              class="wbiz-hero__img"
              :src="WEALTH_BUSINESS_PAGE_CONTENT.hero.imageSrc"
              :alt="WEALTH_BUSINESS_PAGE_CONTENT.hero.imageAlt"
              :width="WEALTH_BUSINESS_PAGE_CONTENT.hero.imageWidth"
              :height="WEALTH_BUSINESS_PAGE_CONTENT.hero.imageHeight"
              loading="eager"
              decoding="sync"
              fetchpriority="high"
            />
          </figure>
        </div>
      </div>
    </section>

    <!-- 2. Bạn đang ở bước nào? -->
    <section
      :id="WEALTH_BUSINESS_PAGE_CONTENT.stagesSection.id"
      class="wbiz-band wbiz-band--surface"
      aria-labelledby="wbiz-stages-heading"
    >
      <div class="container wbiz-shell">
        <div class="wbiz-section-head">
          <span class="wbiz-rule" aria-hidden="true"></span>
          <h2 id="wbiz-stages-heading" class="wbiz-section-title">
            {{ WEALTH_BUSINESS_PAGE_CONTENT.stagesSection.heading }}
          </h2>
        </div>

        <ul class="wbiz-stages-grid" data-wbiz-stages="true">
          <li
            v-for="stage in WEALTH_BUSINESS_PAGE_CONTENT.stagesSection.items"
            :key="stage.id"
            class="wbiz-stage-card"
            :data-wbiz-stage="stage.id"
          >
            <h3 class="wbiz-stage-card__title">{{ stage.title }}</h3>
            <p class="wbiz-stage-card__desc">{{ stage.description }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. Bạn sẽ học và trao đổi những gì? (3 bước nối tiếp) -->
    <section
      :id="WEALTH_BUSINESS_PAGE_CONTENT.topicsSection.id"
      class="wbiz-band wbiz-band--blush"
      aria-labelledby="wbiz-topics-heading"
    >
      <div class="container wbiz-shell">
        <div class="wbiz-section-head">
          <span class="wbiz-rule" aria-hidden="true"></span>
          <h2 id="wbiz-topics-heading" class="wbiz-section-title">
            {{ WEALTH_BUSINESS_PAGE_CONTENT.topicsSection.heading }}
          </h2>
        </div>

        <ol class="wbiz-steps-flow" data-wbiz-topics="true">
          <li
            v-for="item in WEALTH_BUSINESS_PAGE_CONTENT.topicsSection.steps"
            :key="item.id"
            class="wbiz-step-card"
            :data-wbiz-topic="item.id"
          >
            <div class="wbiz-step-card__top">
              <span class="wbiz-step-badge">{{ item.step }}</span>
              <span class="wbiz-step-card__dash" aria-hidden="true">—</span>
              <h3 class="wbiz-step-card__title">{{ item.title }}</h3>
            </div>
            <p class="wbiz-step-card__desc">“{{ item.description }}”</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- 4. Cách bắt đầu trao đổi online -->
    <section
      :id="WEALTH_BUSINESS_PAGE_CONTENT.processSection.id"
      class="wbiz-band wbiz-band--surface"
      aria-labelledby="wbiz-process-heading"
    >
      <div class="container wbiz-shell">
        <article class="wbiz-process-box" data-wbiz-process="true">
          <div class="wbiz-section-head">
            <span class="wbiz-rule" aria-hidden="true"></span>
            <h2 id="wbiz-process-heading" class="wbiz-section-title">
              {{ WEALTH_BUSINESS_PAGE_CONTENT.processSection.heading }}
            </h2>
          </div>

          <ol class="wbiz-process-flow">
            <li
              v-for="(stepText, idx) in WEALTH_BUSINESS_PAGE_CONTENT.processSection.steps"
              :key="stepText"
              class="wbiz-process-flow__item"
            >
              <span class="wbiz-process-flow__text">{{ stepText }}</span>
              <ArrowRight
                v-if="idx < WEALTH_BUSINESS_PAGE_CONTENT.processSection.steps.length - 1"
                class="wbiz-process-flow__arrow"
                :size="16"
                :stroke-width="2"
                aria-hidden="true"
              />
            </li>
          </ol>

          <p class="wbiz-process-box__note">
            {{ WEALTH_BUSINESS_PAGE_CONTENT.processSection.pendingDetailsNote }}
          </p>
        </article>
      </div>
    </section>

    <!-- 5. Video kinh doanh cùng Khánh Ly (tối đa 3 clip; ẩn nếu chưa có clip phù hợp) -->
    <section
      v-if="businessVideos.length > 0"
      class="wbiz-band wbiz-band--blush"
      aria-labelledby="wbiz-videos-heading"
      data-wbiz-videos-section="true"
    >
      <div class="container wbiz-shell">
        <h2 id="wbiz-videos-heading" class="wbiz-title">
          {{ WEALTH_BUSINESS_PAGE_CONTENT.videosSection.heading }}
        </h2>

        <ul class="wbiz-videos-grid">
          <li v-for="ep in businessVideos" :key="ep.slug" class="wbiz-video-card">
            <a
              class="wbiz-video-link"
              :href="ep.detailPath"
              @click="navigateApp(ep.detailPath, $event)"
            >
              <span class="wbiz-video-link__thumb">
                <img
                  v-if="ep.coverSrc"
                  :src="ep.coverSrc"
                  :alt="ep.coverAlt"
                  :width="ep.coverWidth"
                  :height="ep.coverHeight"
                  loading="lazy"
                />
                <span class="wbiz-video-link__play" aria-hidden="true">
                  <Play :size="12" :stroke-width="2" />
                </span>
              </span>
              <span class="wbiz-video-link__title">{{ ep.title }}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <!-- 6. CTA cuối trang -->
    <section class="wbiz-band wbiz-band--blush wbiz-cta-band" aria-labelledby="wbiz-cta-heading">
      <div class="container wbiz-shell">
        <article class="wbiz-cta-card">
          <h2 id="wbiz-cta-heading" class="wbiz-section-title">
            {{ WEALTH_BUSINESS_PAGE_CONTENT.ctaSection.heading }}
          </h2>
          <p class="wbiz-cta-card__intro">
            {{ WEALTH_BUSINESS_PAGE_CONTENT.ctaSection.intro }}
          </p>
          <button
            type="button"
            class="wbiz-primary-btn"
            data-wbiz-cta="true"
            @click="handleBusinessInquiry"
          >
            <span>{{ WEALTH_BUSINESS_PAGE_CONTENT.ctaSection.ctaLabel }}</span>
            <span class="wbiz-primary-btn__icon" aria-hidden="true">
              <ArrowRight :size="16" :stroke-width="2" />
            </span>
          </button>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.wbiz-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.wbiz-shell {
  width: 100%;
  max-width: 66rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2.25rem);
}

.wbiz-hero {
  background: var(--color-hero-bg);
  padding-block: clamp(1.5rem, 3vw, 2.5rem);
}

.wbiz-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.5rem, 3.5vw, 2.5rem);
  align-items: center;
}

.wbiz-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
}

.wbiz-back {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem 0.25rem 0.5rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-card-border);
  background: var(--color-surface-white);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  text-decoration: none;
}

.wbiz-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.wbiz-eyebrow {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.wbiz-hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.4vw + 1rem, 2.75rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.wbiz-hero__intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.92rem, 1.09375rem);
  line-height: 1.7;
  color: var(--color-ink-2);
}

.wbiz-hero__actions {
  margin-top: var(--space-2xs);
  display: flex;
}

.wbiz-section-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
}

.wbiz-section-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.8vw + 0.875rem, 2.25rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  color: var(--color-ink);
}

.wbiz-hero__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  max-height: 22rem;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card);
}

.wbiz-hero__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
}

.wbiz-band {
  border-top: var(--rule-hairline);
  padding-block: clamp(2.5rem, 4.8vw, 4.25rem);
}

.wbiz-band--surface {
  background: var(--color-paper);
}

.wbiz-band--blush {
  background: var(--color-paper-blush);
}

.wbiz-stages-grid,
.wbiz-steps-flow {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2.2vw, 1.375rem);
}

.wbiz-stage-card,
.wbiz-step-card,
.wbiz-process-box,
.wbiz-cta-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: clamp(1.25rem, 2.5vw, 1.625rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
}

.wbiz-step-card__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.wbiz-step-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.625rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-display);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-brand-given);
}

.wbiz-step-card__dash {
  color: var(--color-muted);
  font-weight: 500;
}

.wbiz-stage-card__title,
.wbiz-step-card__title,
.wbiz-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 0.55vw + 0.95rem, 1.3125rem);
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-ink);
}

.wbiz-stage-card__desc,
.wbiz-step-card__desc,
.wbiz-process-box__note,
.wbiz-cta-card__intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.wbiz-process-flow {
  list-style: none;
  margin: var(--space-2xs) 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
}

.wbiz-process-flow__item {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
}

.wbiz-process-flow__text {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.9375rem;
  border-radius: var(--radius-pill);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
}

.wbiz-process-flow__arrow {
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.wbiz-process-box__note {
  margin-top: var(--space-2xs);
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.wbiz-cta-band {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.wbiz-primary-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  min-height: 3rem;
  padding: var(--space-2xs) var(--space-xs) var(--space-2xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
}

.wbiz-primary-btn__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-paper);
}

.wbiz-videos-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-md);
}

.wbiz-video-link {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xs);
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  text-decoration: none;
  color: var(--color-ink);
}

.wbiz-video-link__thumb {
  position: relative;
  width: 3.25rem;
  aspect-ratio: 3 / 4;
  border-radius: var(--radius-sm);
  overflow: hidden;
  flex-shrink: 0;
}

.wbiz-video-link__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wbiz-video-link__play {
  position: absolute;
  right: 0.25rem;
  bottom: 0.25rem;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@media (min-width: 48rem) {
  .wbiz-hero__grid {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.9fr);
  }
}

@media (min-width: 56rem) {
  .wbiz-stages-grid,
  .wbiz-steps-flow {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

