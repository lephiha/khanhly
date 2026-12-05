<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowLeft, ArrowRight, Award, Users } from 'lucide-vue-next'
import portraitImg from '../assets/images/khanh-ly-portrait.jpg'
import { ABOUT_PAGE_CONTENT, type AboutHighlightIcon } from '../config/siteContent'
import { navigateApp } from '../composables/useAppRouter'
import { openContactModal } from '../composables/useContactNavigation'

const HIGHLIGHT_ICON_MAP: Record<AboutHighlightIcon, Component> = {
  experience: Award,
  community: Users,
}
</script>

<template>
  <main id="main-content" class="about-page" data-about-page="true" tabindex="-1">
    <!-- 1. Giới thiệu -->
    <section class="about-band about-band--hero" aria-labelledby="about-detail-heading">
      <div class="container about-shell">
        <nav class="about-nav" aria-label="Đường dẫn quay lại">
          <a
            class="about-back"
            :href="ABOUT_PAGE_CONTENT.backHomeHref"
            data-about-back="true"
            @click="navigateApp(ABOUT_PAGE_CONTENT.backHomeHref, $event)"
          >
            <ArrowLeft :size="16" :stroke-width="2" aria-hidden="true" />
            <span>{{ ABOUT_PAGE_CONTENT.backHomeLabel }}</span>
          </a>
        </nav>

        <div class="about-intro">
          <div class="about-intro__left">
            <figure class="about-portrait">
              <img
                class="about-portrait__img"
                :src="portraitImg"
                :alt="ABOUT_PAGE_CONTENT.portraitAlt"
                width="960"
                height="960"
                loading="eager"
                decoding="sync"
                fetchpriority="high"
              />
            </figure>

            <ul
              class="about-stats"
              :aria-label="ABOUT_PAGE_CONTENT.highlightsLabel"
              data-about-highlights="true"
            >
              <li
                v-for="item in ABOUT_PAGE_CONTENT.highlights"
                :key="item.id"
                class="about-stat-box"
                :data-about-highlight="item.id"
              >
                <span class="about-stat-box__icon" aria-hidden="true">
                  <component
                    :is="HIGHLIGHT_ICON_MAP[item.icon]"
                    :size="18"
                    :stroke-width="1.8"
                  />
                </span>
                <span class="about-stat-box__text">
                  <strong class="about-stat-box__value">{{ item.value }}</strong>
                  {{ ' ' }}
                  <span class="about-stat-box__label">{{ item.label }}</span>
                </span>
              </li>
            </ul>
          </div>

          <div class="about-intro__body">
            <span class="about-rule" aria-hidden="true"></span>
            <p class="about-eyebrow">{{ ABOUT_PAGE_CONTENT.eyebrow }}</p>
            <h1 id="about-detail-heading" class="about-title">
              {{ ABOUT_PAGE_CONTENT.fullName }}
            </h1>
            <p class="about-role">{{ ABOUT_PAGE_CONTENT.roleLine }}</p>
            <p class="about-badge">{{ ABOUT_PAGE_CONTENT.badgeLine }}</p>
            <p class="about-bio">{{ ABOUT_PAGE_CONTENT.bioLead }}</p>

            <ul class="about-intro-cards" data-about-intro-cards="true">
              <li
                v-for="card in ABOUT_PAGE_CONTENT.introHighlights"
                :key="card.id"
                class="about-intro-card"
                :data-about-intro-card="card.id"
              >
                <h2 class="about-intro-card__title">{{ card.title }}</h2>
                <p class="about-intro-card__desc">{{ card.description }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Hai mô hình tôi xây dựng -->
    <section class="about-band about-band--surface" aria-labelledby="about-brands-heading">
      <div class="container about-shell">
        <header class="about-section-head">
          <span class="about-rule" aria-hidden="true"></span>
          <h2 id="about-brands-heading" class="about-section-title">
            {{ ABOUT_PAGE_CONTENT.brandsHeading }}
          </h2>
        </header>

        <div class="about-brands" data-about-brands="true">
          <article
            v-for="brand in ABOUT_PAGE_CONTENT.brands"
            :key="brand.id"
            class="about-brand-card"
            :data-about-brand="brand.id"
          >
            <figure class="about-brand-card__media">
              <img
                class="about-brand-card__img"
                :src="brand.imageSrc"
                :alt="brand.imageAlt"
                :width="brand.imageWidth"
                :height="brand.imageHeight"
                :style="{ objectPosition: brand.imageObjectPosition }"
                loading="eager"
                decoding="sync"
              />
            </figure>

            <div class="about-brand-card__body">
              <div class="about-brand-card__head">
                <h3 class="about-brand-card__title">{{ brand.title }}</h3>
                <span v-if="brand.highlight" class="about-brand-card__pill">
                  {{ brand.highlight }}
                </span>
              </div>
              <p class="about-brand-card__desc">{{ brand.description }}</p>
              <a
                class="about-brand-card__cta"
                :href="brand.href"
                :data-about-brand-cta="brand.id"
                @click="navigateApp(brand.href, $event)"
              >
                <span>{{ brand.ctaLabel }}</span>
                <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. Đào tạo và những dấu mốc -->
    <section class="about-band about-band--blush" aria-labelledby="about-milestones-heading">
      <div class="container about-shell">
        <header class="about-section-head">
          <span class="about-rule" aria-hidden="true"></span>
          <h2 id="about-milestones-heading" class="about-section-title">
            {{ ABOUT_PAGE_CONTENT.milestonesHeading }}
          </h2>
          <p class="about-section-intro">
            {{ ABOUT_PAGE_CONTENT.milestonesIntro }}
          </p>
        </header>

        <ul class="about-milestones-grid" data-about-milestones="true">
          <li
            v-for="item in ABOUT_PAGE_CONTENT.milestones"
            :key="item.id"
            class="about-milestone-card"
            :data-about-milestone="item.id"
          >
            <figure class="about-milestone-card__media">
              <img
                class="about-milestone-card__img"
                :src="item.imageSrc"
                :alt="item.imageAlt"
                :width="item.imageWidth"
                :height="item.imageHeight"
                :style="{ objectPosition: item.imageObjectPosition }"
                loading="eager"
                decoding="sync"
              />
            </figure>
            <div class="about-milestone-card__body">
              <h3 class="about-milestone-card__title">{{ item.title }}</h3>
              <p class="about-milestone-card__caption">{{ item.caption }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. Bạn muốn Khánh Ly đồng hành về điều gì? -->
    <section class="about-band about-band--surface about-band--last" aria-labelledby="about-directions-heading">
      <div class="container about-shell">
        <header class="about-section-head">
          <span class="about-rule" aria-hidden="true"></span>
          <h2 id="about-directions-heading" class="about-section-title">
            {{ ABOUT_PAGE_CONTENT.directionsHeading }}
          </h2>
        </header>

        <div class="about-directions-grid" data-about-directions="true">
          <a
            v-for="dir in ABOUT_PAGE_CONTENT.directions"
            :key="dir.id"
            class="about-direction-card"
            :href="dir.href"
            :data-about-direction="dir.id"
            @click="navigateApp(dir.href, $event)"
          >
            <div class="about-direction-card__copy">
              <h3 class="about-direction-card__title">{{ dir.title }}</h3>
              <p class="about-direction-card__desc">{{ dir.description }}</p>
            </div>
            <span class="about-direction-card__link">
              <span>{{ dir.targetLabel }}</span>
              <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
            </span>
          </a>
        </div>

        <div class="about-contact-row">
          <button
            type="button"
            class="about-primary-btn"
            data-about-contact-cta="true"
            @click="openContactModal({ event: $event })"
          >
            <span>{{ ABOUT_PAGE_CONTENT.contactAction.label }}</span>
            <span class="about-primary-btn__icon" aria-hidden="true">
              <ArrowRight :size="16" :stroke-width="2" />
            </span>
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.about-band {
  padding-block: clamp(2.25rem, 4.5vw, 3.75rem);
}

.about-band + .about-band {
  border-top: var(--rule-hairline);
}

.about-band--hero {
  background: var(--color-hero-bg);
  padding-top: clamp(1.5rem, 3.2vw, 2.5rem);
}

.about-band--surface {
  background: var(--color-paper);
}

.about-band--blush {
  background: var(--color-paper-blush);
}

.about-band--last {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.about-shell {
  width: 100%;
  max-width: 68rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.375rem, 2.8vw, 2rem);
}

.about-nav {
  display: flex;
}

.about-back {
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

.about-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.about-section-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
}

.about-section-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.8vw + 0.875rem, 2.25rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  color: var(--color-ink);
}

.about-section-intro {
  margin: var(--space-2xs) 0 0;
  font-family: var(--font-body);
  font-size: clamp(0.96875rem, 0.25vw + 0.9rem, 1.0625rem);
  line-height: 1.66;
  color: var(--color-ink-2);
  max-width: 64ch;
}

/* 1. Giới thiệu (không bọc thẻ trắng lớn) */
.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.5rem, 3.5vw, 2.75rem);
  align-items: start;
}

.about-intro__left {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: 25rem;
  width: 100%;
  margin-inline: auto;
}

.about-portrait {
  margin: 0;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: var(--rule-hairline);
  background: var(--color-paper-2);
  box-shadow: var(--shadow-card);
}

.about-portrait__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 18%;
}

.about-stats {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-xs);
}

.about-stat-box {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 0.6875rem 0.875rem;
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
  min-width: 0;
}

.about-stat-box__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.about-stat-box__text {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.35;
  color: var(--color-ink-2);
}

.about-stat-box__value {
  font-family: var(--font-display);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-ink);
}

.about-intro__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  min-width: 0;
}

.about-eyebrow {
  margin: var(--space-2xs) 0 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.about-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 2.6vw + 1rem, 3rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.14;
  letter-spacing: -0.022em;
  color: var(--color-ink);
}

.about-role {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.5vw + 0.925rem, 1.25rem);
  font-weight: 500;
  color: var(--color-brand-given);
}

.about-badge {
  margin: 0.125rem 0 0;
  display: inline-flex;
  align-items: center;
  padding: 0.3125rem 0.875rem;
  border-radius: var(--radius-pill);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-ink);
}

.about-bio {
  margin: var(--space-xs) 0 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.92rem, 1.09375rem);
  line-height: 1.68;
  color: var(--color-ink-2);
  max-width: 60ch;
}

.about-intro-cards {
  list-style: none;
  margin: var(--space-xs) 0 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.625rem;
}

.about-intro-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem 0.9375rem;
  border-radius: var(--radius-md);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  min-width: 0;
}

.about-intro-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-ink);
}

.about-intro-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--color-ink-2);
}

/* 2. Hai mô hình tôi xây dựng */
.about-brands {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
}

.about-brand-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  min-width: 0;
}

.about-brand-card__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
}

.about-brand-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-brand-card__body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
}

.about-brand-card__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
}

.about-brand-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 0.7vw + 1rem, 1.5rem);
  font-weight: 500;
  color: var(--color-ink);
}

.about-brand-card__pill {
  display: inline-flex;
  align-items: center;
  padding: 0.1875rem 0.625rem;
  border-radius: var(--radius-pill);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-brand-given);
}

.about-brand-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.about-brand-card__cta {
  margin-top: auto;
  padding-top: var(--space-xs);
  display: inline-flex;
  align-items: center;
  gap: 0.4375rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-brand-given);
  text-decoration: none;
}

/* 3. Đào tạo và những dấu mốc */
.about-milestones-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2.2vw, 1.375rem);
}

.about-milestone-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  min-width: 0;
}

.about-milestone-card__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
}

.about-milestone-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-milestone-card__body {
  padding: 1rem 1.25rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.3125rem;
}

.about-milestone-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.5vw + 0.9rem, 1.25rem);
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-ink);
}

.about-milestone-card__caption {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-ink-2);
}

/* 4. Bạn muốn Khánh Ly đồng hành về điều gì? */
.about-directions-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-md);
}

.about-direction-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-sm);
  padding: clamp(1.25rem, 2.5vw, 1.625rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  text-decoration: none;
  color: inherit;
  transition:
    transform var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out);
}

.about-direction-card:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 3px;
}

.about-direction-card__copy {
  display: flex;
  flex-direction: column;
  gap: 0.3125rem;
}

.about-direction-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 0.6vw + 0.95rem, 1.375rem);
  font-weight: 500;
  color: var(--color-ink);
}

.about-direction-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-ink-2);
}

.about-direction-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-brand-given);
}

.about-contact-row {
  display: flex;
  justify-content: flex-start;
}

.about-primary-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  min-height: 3.125rem;
  padding: var(--space-xs) var(--space-xs) var(--space-xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.about-primary-btn__icon {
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
  .about-direction-card:hover {
    transform: translateY(-2px);
    border-color: var(--color-brand-given);
  }

  .about-brand-card__cta:hover {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  .about-primary-btn:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1px);
  }
}

@media (min-width: 48rem) {
  .about-brands,
  .about-milestones-grid,
  .about-directions-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 56rem) {
  .about-intro {
    grid-template-columns: minmax(0, 21.5rem) minmax(0, 1fr);
    align-items: start;
  }

  .about-intro__left {
    margin-inline: 0;
  }

  .about-intro-cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-direction-card,
  .about-primary-btn {
    transition: none;
  }
}
</style>
