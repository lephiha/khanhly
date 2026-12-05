<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowRight, Compass, Dumbbell, Sun } from 'lucide-vue-next'
import {
  INSPIRE_WEALTH_PAGE_CONTENT,
  type InspireWealthPillarIcon,
  type InspireWealthPillarItem,
} from '../config/inspireWealth'
import { openContactModal } from '../composables/useContactNavigation'
import { navigateApp } from '../composables/useAppRouter'

const PILLAR_ICON_MAP: Record<InspireWealthPillarIcon, Component> = {
  business: Compass,
  fitx: Dumbbell,
  nang: Sun,
}

function hasPhoto(
  pillar: InspireWealthPillarItem
): pillar is InspireWealthPillarItem & { imageSrc: string } {
  return typeof pillar.imageSrc === 'string' && pillar.imageSrc.trim().length > 0
}

function handleBusinessContactClick(event: MouseEvent) {
  openContactModal({
    topic: INSPIRE_WEALTH_PAGE_CONTENT.contactTopic,
    event,
  })
}
</script>

<template>
  <main id="main-content" class="wealth-page" tabindex="-1">
    <section class="wealth-page__section" aria-labelledby="inspire-wealth-heading">
      <div class="container wealth-page__inner">
        <!-- Phần mở đầu tổng quan Inspire Wealth -->
        <header class="wealth-hero">
          <span class="wealth-hero__accent-rule" aria-hidden="true"></span>
          <span class="wealth-hero__eyebrow">{{ INSPIRE_WEALTH_PAGE_CONTENT.eyebrow }}</span>
          <h1 id="inspire-wealth-heading" class="wealth-hero__title">
            {{ INSPIRE_WEALTH_PAGE_CONTENT.heading }}
          </h1>
          <p class="wealth-hero__intro">
            {{ INSPIRE_WEALTH_PAGE_CONTENT.intro }}
          </p>
        </header>

        <!-- Ba thẻ cùng cấp xếp ngang trên desktop, xếp dọc trên mobile -->
        <ul
          class="wealth-pillars"
          :aria-label="INSPIRE_WEALTH_PAGE_CONTENT.pillarsAriaLabel"
          data-wealth-pillars="true"
        >
          <li
            v-for="pillar in INSPIRE_WEALTH_PAGE_CONTENT.pillars"
            :key="pillar.id"
            class="wealth-pillars__item"
          >
            <a
              class="wealth-card"
              :href="pillar.detailHref"
              :data-wealth-card="pillar.id"
              @click="navigateApp(pillar.detailHref, $event)"
            >
              <figure v-if="hasPhoto(pillar)" class="wealth-card__media">
                <span
                  v-if="pillar.badge"
                  class="wealth-card__badge"
                  :data-wealth-badge="pillar.id"
                >
                  {{ pillar.badge }}
                </span>
                <img
                  class="wealth-card__img"
                  :src="pillar.imageSrc"
                  :alt="pillar.imageAlt ?? pillar.title"
                  :width="pillar.imageWidth"
                  :height="pillar.imageHeight"
                  :style="{ objectPosition: pillar.imageObjectPosition ?? '50% 30%' }"
                  decoding="async"
                />
              </figure>

              <div v-else class="wealth-card__brand-frame" aria-hidden="true">
                <span class="wealth-card__brand-icon">
                  <component
                    :is="PILLAR_ICON_MAP[pillar.icon]"
                    :size="26"
                    :stroke-width="1.65"
                  />
                </span>
                <span class="wealth-card__brand-name">{{ pillar.title }}</span>
              </div>

              <div class="wealth-card__body">
                <span class="wealth-card__icon-box" aria-hidden="true">
                  <component
                    :is="PILLAR_ICON_MAP[pillar.icon]"
                    :size="18"
                    :stroke-width="1.8"
                  />
                </span>
                <h2 class="wealth-card__title">{{ pillar.title }}</h2>
                <p
                  v-if="pillar.highlight"
                  class="wealth-card__highlight"
                  :data-wealth-highlight="pillar.id"
                >
                  {{ pillar.highlight }}
                </p>
                <p class="wealth-card__desc">{{ pillar.description }}</p>
              </div>
            </a>
          </li>
        </ul>

        <!-- Nút chung bên dưới ba thẻ: mở modal liên hệ với chủ đề Cố vấn khởi nghiệp -->
        <div class="wealth-actions">
          <button
            type="button"
            class="wealth-cta"
            data-wealth-cta="contact"
            @click="handleBusinessContactClick"
          >
            <span class="wealth-cta__label">
              {{ INSPIRE_WEALTH_PAGE_CONTENT.primaryCtaLabel }}
            </span>
            <span class="wealth-cta__icon" aria-hidden="true">
              <ArrowRight :size="16" :stroke-width="2" />
            </span>
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.wealth-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.wealth-page__section {
  padding-block: clamp(2.75rem, 5vw, 4.5rem) clamp(4rem, 7vw, 6rem);
}

.wealth-page__inner {
  width: 100%;
  max-width: 72rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 4vw, 3rem);
}

/* Phần mở đầu */
.wealth-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  max-width: 52rem;
  min-width: 0;
}

.wealth-hero__accent-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.wealth-hero__eyebrow {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.wealth-hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.5vw + 1rem, 2.875rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.wealth-hero__intro {
  margin: var(--space-2xs) 0 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.925rem, 1.09375rem);
  line-height: 1.72;
  color: var(--color-ink-2);
  max-width: 64ch;
}

/* Ba thẻ cùng cấp */
.wealth-pillars {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
  align-items: stretch;
}

.wealth-pillars__item {
  min-width: 0;
}

.wealth-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  min-width: 0;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition:
    transform var(--dur-short) var(--ease-out),
    box-shadow var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out);
}

.wealth-card:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 3px;
  border-color: var(--color-brand-given);
}

.wealth-card__media {
  position: relative;
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-paper-2);
  border-bottom: var(--rule-hairline);
  overflow: hidden;
  flex-shrink: 0;
}

.wealth-card__badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  padding: 0.3125rem 0.75rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(51, 21, 31, 0.14);
  box-shadow: 0 4px 12px rgba(24, 16, 20, 0.14);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-ink);
  backdrop-filter: blur(6px);
}

.wealth-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--dur-short) var(--ease-out);
}

.wealth-card__brand-frame {
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-powder-pink);
  border-bottom: var(--rule-hairline);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: var(--space-lg);
  flex-shrink: 0;
}

.wealth-card__brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.75rem;
  height: 3.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-surface-white);
  border: 1px solid var(--color-status-preview-border);
  box-shadow: var(--shadow-whisper);
  color: var(--color-brand-given);
}

.wealth-card__brand-name {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 0.8vw + 1rem, 1.5rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 48, 'SOFT' 30;
  letter-spacing: -0.015em;
  color: var(--color-brand-given);
}

.wealth-card__body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: clamp(1.375rem, 2.75vw, 1.875rem);
  min-width: 0;
}

.wealth-card__icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.375rem;
  height: 2.375rem;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.wealth-card__title {
  margin: var(--space-2xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 0.7vw + 1rem, 1.5rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 25;
  line-height: 1.26;
  letter-spacing: -0.018em;
  color: var(--color-ink);
  transition: color var(--dur-micro) var(--ease-out);
}

.wealth-card__highlight {
  margin: 0 0 var(--space-2xs);
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.45vw + 0.925rem, 1.25rem);
  font-weight: 600;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--color-brand-given);
}

.wealth-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.68;
  color: var(--color-ink-2);
}

/* Nút chung bên dưới ba thẻ */
.wealth-actions {
  display: flex;
  justify-content: center;
  padding-top: var(--space-xs);
}

.wealth-cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  width: 100%;
  max-width: 20rem;
  min-height: 3.125rem;
  padding: var(--space-xs) var(--space-xs) var(--space-xs) var(--space-lg);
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

.wealth-cta__label {
  white-space: nowrap;
}

.wealth-cta__icon {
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
  .wealth-card:hover {
    transform: translateY(-3px);
    border-color: var(--color-brand-given);
    box-shadow: 0 14px 30px rgba(51, 21, 31, 0.1), var(--edge-highlight);
  }

  .wealth-card:hover .wealth-card__img {
    transform: scale(1.025);
  }

  .wealth-card:hover .wealth-card__title {
    color: var(--color-brand-given);
  }

  .wealth-cta:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .wealth-cta:hover .wealth-cta__icon {
    transform: translateX(2px);
  }
}

.wealth-cta:active {
  background: var(--color-accent-active);
  transform: translateY(0);
}

@media (min-width: 26rem) {
  .wealth-cta {
    width: auto;
    max-width: none;
    justify-content: center;
  }
}

@media (min-width: 56rem) {
  .wealth-pillars {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .wealth-card,
  .wealth-card__img,
  .wealth-card__title,
  .wealth-cta,
  .wealth-cta__icon {
    transition: none;
  }
}
</style>
