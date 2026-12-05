<script setup lang="ts">
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { WEALTH_NANG_PAGE_CONTENT } from '../config/inspireWealthPages'
import { navigateApp } from '../composables/useAppRouter'
import { openContactModal } from '../composables/useContactNavigation'

function handlePartnershipContact(event: MouseEvent) {
  openContactModal({
    topic: WEALTH_NANG_PAGE_CONTENT.partnership.primaryCtaTopic,
    messagePrefill: WEALTH_NANG_PAGE_CONTENT.partnership.primaryCtaPrefill,
    event,
  })
}
</script>

<template>
  <main id="main-content" class="wnang-page" data-wealth-nang-page="true" tabindex="-1">
    <!-- 1. Hero -->
    <section class="wnang-hero" aria-labelledby="wnang-hero-title">
      <div class="container wnang-shell wnang-hero__shell">
        <a
          class="wnang-back"
          :href="WEALTH_NANG_PAGE_CONTENT.backLink.href"
          data-wnang-back="true"
          @click="navigateApp(WEALTH_NANG_PAGE_CONTENT.backLink.href, $event)"
        >
          <ArrowLeft :size="15" :stroke-width="2" aria-hidden="true" />
          <span>{{ WEALTH_NANG_PAGE_CONTENT.backLink.label }}</span>
        </a>

        <figure class="wnang-hero__cover" data-wnang-cover="true">
          <img
            class="wnang-hero__cover-img"
            :src="WEALTH_NANG_PAGE_CONTENT.hero.coverSrc"
            :alt="WEALTH_NANG_PAGE_CONTENT.hero.coverAlt"
            loading="eager"
            decoding="sync"
            fetchpriority="high"
          />
        </figure>

        <div class="wnang-hero__copy">
          <span class="wnang-rule" aria-hidden="true"></span>
          <p class="wnang-eyebrow">{{ WEALTH_NANG_PAGE_CONTENT.hero.eyebrow }}</p>
          <h1 id="wnang-hero-title" class="wnang-hero__title">
            {{ WEALTH_NANG_PAGE_CONTENT.hero.title }}
          </h1>
          <p class="wnang-hero__intro">{{ WEALTH_NANG_PAGE_CONTENT.hero.intro }}</p>
        </div>
      </div>
    </section>

    <!-- 2. Ảnh không gian & thiết bị tại public/nangwellness/ -->
    <section class="wnang-band wnang-band--surface" aria-labelledby="wnang-gallery-heading">
      <div class="container wnang-shell">
        <header class="wnang-head">
          <span class="wnang-rule" aria-hidden="true"></span>
          <h2 id="wnang-gallery-heading" class="wnang-title">
            {{ WEALTH_NANG_PAGE_CONTENT.gallery.heading }}
          </h2>
        </header>

        <div class="wnang-gallery-grid">
          <figure
            v-for="item in WEALTH_NANG_PAGE_CONTENT.gallery.items"
            :key="item.id"
            class="wnang-photo-card"
            :data-wnang-photo="item.id"
          >
            <div class="wnang-photo-card__media">
              <img
                class="wnang-photo-card__img"
                :src="item.src"
                :alt="item.alt"
                :width="item.width"
                :height="item.height"
                :style="{ objectPosition: item.objectPosition }"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption class="wnang-photo-card__body">
              <h3 class="wnang-photo-card__title">{{ item.title }}</h3>
              <p class="wnang-photo-card__caption">{{ item.caption }}</p>
            </figcaption>
          </figure>
        </div>

        <div class="wnang-model-grid">
          <article
            v-for="block in WEALTH_NANG_PAGE_CONTENT.modelFit.items"
            :key="block.id"
            class="wnang-info-card"
          >
            <h3 class="wnang-info-card__title">{{ block.title }}</h3>
            <p class="wnang-info-card__desc">{{ block.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. Cơ hội hợp tác cùng Nắng Wellness -->
    <section class="wnang-band wnang-band--blush wnang-coop" aria-labelledby="wnang-coop-heading">
      <div class="container wnang-shell">
        <article class="wnang-coop-card" data-wnang-coop="true">
          <span class="wnang-pill">{{ WEALTH_NANG_PAGE_CONTENT.partnership.plannedTag }}</span>
          <h2 id="wnang-coop-heading" class="wnang-title">
            {{ WEALTH_NANG_PAGE_CONTENT.partnership.heading }}
          </h2>
          <p class="wnang-coop-card__desc">
            {{ WEALTH_NANG_PAGE_CONTENT.partnership.plannedNote }}
          </p>
          <p class="wnang-coop-card__notice">
            {{ WEALTH_NANG_PAGE_CONTENT.partnership.termsNotice }}
          </p>

          <div class="wnang-coop-card__actions">
            <button
              type="button"
              class="wnang-primary-btn"
              data-wnang-coop-cta="true"
              @click="handlePartnershipContact"
            >
              <span>{{ WEALTH_NANG_PAGE_CONTENT.partnership.primaryCtaLabel }}</span>
              <span class="wnang-primary-btn__icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </button>

            <a
              class="wnang-secondary-link"
              :href="WEALTH_NANG_PAGE_CONTENT.partnership.guestLinkHref"
              data-wnang-guest-link="true"
              @click="navigateApp(WEALTH_NANG_PAGE_CONTENT.partnership.guestLinkHref, $event)"
            >
              <span>{{ WEALTH_NANG_PAGE_CONTENT.partnership.guestLinkLabel }}</span>
              <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.wnang-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.wnang-shell {
  width: 100%;
  max-width: 66rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(1.25rem, 2.75vw, 2rem);
}

.wnang-hero {
  background: var(--color-hero-bg);
  padding-block: clamp(1.5rem, 3vw, 2.5rem);
}

.wnang-hero__shell {
  gap: clamp(0.875rem, 1.8vw, 1.25rem);
}

.wnang-hero__cover {
  margin: 0;
  width: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card);
  background: var(--color-surface-white);
}

.wnang-hero__cover-img {
  display: block;
  width: 100%;
  height: auto;
}

.wnang-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.625rem;
}

.wnang-back {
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

.wnang-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.wnang-eyebrow {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.wnang-hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.4vw + 1rem, 2.75rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  max-width: 22ch;
}

.wnang-hero__intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.92rem, 1.09375rem);
  line-height: 1.7;
  color: var(--color-ink-2);
  max-width: 62ch;
}

.wnang-band {
  border-top: var(--rule-hairline);
  padding-block: clamp(2.5rem, 4.8vw, 4.25rem);
}

.wnang-band--surface {
  background: var(--color-paper);
}

.wnang-band--blush {
  background: var(--color-paper-blush);
}

.wnang-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
}

.wnang-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.8vw + 0.875rem, 2.25rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  color: var(--color-ink);
}

.wnang-gallery-grid {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.125rem, 2.5vw, 1.5rem);
}

.wnang-photo-card,
.wnang-info-card,
.wnang-coop-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  min-width: 0;
}

.wnang-photo-card {
  margin: 0;
}

.wnang-photo-card__media {
  width: 100%;
  aspect-ratio: 3 / 2;
  background: var(--color-paper-2);
  overflow: hidden;
}

.wnang-photo-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wnang-photo-card__body,
.wnang-info-card {
  padding: clamp(1.125rem, 2.5vw, 1.5rem);
  gap: var(--space-xs);
}

.wnang-photo-card__title,
.wnang-info-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 0.5vw + 0.95rem, 1.3125rem);
  font-weight: 500;
  color: var(--color-ink);
}

.wnang-photo-card__caption,
.wnang-info-card__desc,
.wnang-coop-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-ink-2);
}

.wnang-model-grid {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.125rem, 2.5vw, 1.5rem);
}

.wnang-coop {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.wnang-coop-card {
  width: 100%;
  align-items: flex-start;
  padding: clamp(1.5rem, 3.25vw, 2.25rem);
  gap: var(--space-md);
}

.wnang-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-sun-soft);
  border: 1px solid var(--color-sun-border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-sun-ink);
}

.wnang-coop-card__notice {
  margin: 0;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-sm);
  background: var(--color-paper-blush);
  border: var(--rule-hairline);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.6;
  color: var(--color-ink-2);
}

.wnang-coop-card__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md);
}

.wnang-primary-btn {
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

.wnang-primary-btn__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-paper);
}

.wnang-secondary-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-brand-given);
  text-decoration: none;
  border-bottom: 1.5px solid currentColor;
}

@media (min-width: 48rem) {
  .wnang-model-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 56rem) {
  .wnang-gallery-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

