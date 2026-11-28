<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import {
  INSPIRE_WEALTH_PAGE_CONTENT,
  type InspireWealthModelItem,
} from '../config/inspireWealth'
import { buildHomeContactHref } from '../composables/useContactNavigation'
import { navigateApp } from '../composables/useAppRouter'

const contactHref = computed(() =>
  buildHomeContactHref(INSPIRE_WEALTH_PAGE_CONTENT.contactTopic)
)

function hasPhoto(
  model: InspireWealthModelItem
): model is InspireWealthModelItem & { imageSrc: string } {
  return typeof model.imageSrc === 'string' && model.imageSrc.trim().length > 0
}
</script>

<template>
  <main id="main-content" class="wealth-page" tabindex="-1">
    <section class="wealth-page__section" aria-labelledby="inspire-wealth-heading">
      <div class="container wealth-page__inner">
        <!-- Phần mở đầu theo lối kể chuyện -->
        <header class="wealth-hero">
          <span class="wealth-hero__accent-rule" aria-hidden="true"></span>
          <span class="wealth-hero__eyebrow">{{ INSPIRE_WEALTH_PAGE_CONTENT.eyebrow }}</span>
          <h1 id="inspire-wealth-heading" class="wealth-hero__title">
            {{ INSPIRE_WEALTH_PAGE_CONTENT.heading }}
          </h1>

          <div class="wealth-hero__story">
            <p
              v-for="(paragraph, idx) in INSPIRE_WEALTH_PAGE_CONTENT.introParagraphs"
              :key="`intro-${idx}`"
              class="wealth-hero__paragraph"
            >
              {{ paragraph }}
            </p>
          </div>
        </header>

        <!-- Hai khối giới thiệu mô hình: FitX (có ảnh thật + nút) & Nắng Wellness (3 thẻ nhỏ xếp dọc) -->
        <div class="wealth-models" aria-label="FitX và Nắng Wellness">
          <article
            v-for="model in INSPIRE_WEALTH_PAGE_CONTENT.models"
            :key="model.id"
            class="wealth-model"
            :class="{
              'wealth-model--with-media': hasPhoto(model),
              'wealth-model--text-only': !hasPhoto(model),
            }"
            :data-wealth-model="model.id"
          >
            <figure v-if="hasPhoto(model)" class="wealth-model__media">
              <img
                class="wealth-model__img"
                :src="model.imageSrc"
                :alt="model.imageAlt ?? model.name"
                :width="model.imageWidth"
                :height="model.imageHeight"
                :style="{ objectPosition: model.imageObjectPosition ?? '50% 50%' }"
                decoding="async"
              />
            </figure>

            <div class="wealth-model__body">
              <span class="wealth-model__rule" aria-hidden="true"></span>
              <h2 class="wealth-model__title">{{ model.name }}</h2>

              <p v-if="model.description" class="wealth-model__desc">{{ model.description }}</p>

              <!-- Các thẻ nhỏ có tiêu đề riêng xếp dọc theo phong cách hồng nhạt (dùng cho Nắng Wellness) -->
              <ul
                v-if="model.subCards?.length"
                class="wealth-subcards"
                :aria-label="`Câu chuyện ${model.name}`"
              >
                <li
                  v-for="card in model.subCards"
                  :key="card.id"
                  class="wealth-subcard"
                  :data-wealth-subcard="card.id"
                >
                  <h3 class="wealth-subcard__title">{{ card.title }}</h3>
                  <div class="wealth-subcard__body">
                    <p
                      v-for="(paragraph, pIdx) in card.paragraphs"
                      :key="`${card.id}-${pIdx}`"
                      class="wealth-subcard__text"
                    >
                      {{ paragraph }}
                    </p>
                  </div>
                </li>
              </ul>

              <div v-if="model.ctaLabel && model.ctaUrl" class="wealth-model__actions">
                <a
                  class="wealth-model__link"
                  :data-wealth-link="model.id"
                  :href="model.ctaUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{{ model.ctaLabel }}</span>
                  <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>

        <!-- Phần kết trang & Nút chính dẫn về form Liên hệ (chọn sẵn Cố vấn khởi nghiệp) -->
        <section class="wealth-closing" aria-label="Trao đổi về cơ hội hợp tác">
          <p class="wealth-closing__text">
            {{ INSPIRE_WEALTH_PAGE_CONTENT.closingParagraph }}
          </p>

          <div class="wealth-closing__actions">
            <a
              class="wealth-cta"
              data-wealth-cta="contact"
              :href="contactHref"
              @click="navigateApp(contactHref, $event)"
            >
              <span class="wealth-cta__label">
                {{ INSPIRE_WEALTH_PAGE_CONTENT.primaryCtaLabel }}
              </span>
              <span class="wealth-cta__icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </a>
          </div>
        </section>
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
  max-width: 62rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(2.25rem, 4.5vw, 3.5rem);
}

/* Phần mở đầu kể chuyện */
.wealth-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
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
  font-size: clamp(1.875rem, 2.5vw + 1.05rem, 3rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.16;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
  max-width: 22ch;
}

.wealth-hero__story {
  margin-top: var(--space-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  max-width: 64ch;
}

.wealth-hero__paragraph {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.35vw + 0.925rem, 1.125rem);
  line-height: 1.72;
  color: var(--color-ink-2);
}

/* Hai khối FitX & Nắng Wellness */
.wealth-models {
  display: flex;
  flex-direction: column;
  gap: clamp(1.25rem, 3vw, 2rem);
}

.wealth-model {
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  min-width: 0;
}

.wealth-model--with-media {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.wealth-model--text-only {
  border-left: 3px solid var(--color-accent);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
}

.wealth-model__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 3 / 2;
  background: var(--color-paper-2);
  overflow: hidden;
  border-bottom: var(--rule-hairline);
}

.wealth-model__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wealth-model__body {
  padding: clamp(1.375rem, 3vw, 2.25rem);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: var(--space-sm);
  min-width: 0;
}

.wealth-model__rule {
  display: block;
  width: 2rem;
  height: 2px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.wealth-model__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 1.15vw + 0.98rem, 1.875rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 30;
  line-height: 1.24;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.wealth-model__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.68;
  color: var(--color-ink-2);
  max-width: 56ch;
}

/* 3 thẻ con xếp dọc theo phong cách hồng nhạt bên trong khối Nắng Wellness */
.wealth-subcards {
  list-style: none;
  margin: var(--space-sm) 0 0;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.wealth-subcard {
  width: 100%;
  padding: clamp(1.125rem, 2.2vw, 1.5rem) clamp(1.25rem, 2.6vw, 1.75rem);
  border-radius: var(--radius-md);
  background: var(--color-paper-blush);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--edge-highlight);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  min-width: 0;
}

.wealth-subcard__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.55vw + 0.94rem, 1.25rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 48, 'SOFT' 30;
  line-height: 1.34;
  letter-spacing: -0.015em;
  color: var(--color-brand-given);
  text-wrap: balance;
}

.wealth-subcard__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  min-width: 0;
}

.wealth-subcard__text {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.7;
  color: var(--color-ink-2);
  max-width: 64ch;
}

.wealth-model__actions {
  padding-top: var(--space-xs);
}

.wealth-model__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 2.75rem;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-ink);
  background: var(--color-surface-white);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .wealth-model__link:hover {
    background: var(--color-paper-blush);
    border-color: var(--color-brand-given);
    color: var(--color-brand-given);
    transform: translateY(-1.5px);
  }
}

/* Phần kết trang & CTA chính */
.wealth-closing {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-lg);
  padding: clamp(1.5rem, 3.5vw, 2.5rem);
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
}

.wealth-closing__text {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.925rem, 1.09375rem);
  line-height: 1.72;
  color: var(--color-ink);
  max-width: 62ch;
}

.wealth-closing__actions {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.wealth-cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  max-width: 100%;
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
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.wealth-cta__label {
  overflow-wrap: anywhere;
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

@media (min-width: 48rem) {
  .wealth-model--with-media {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    align-items: stretch;
  }

  .wealth-model__media {
    height: 100%;
    border-bottom: 0;
    border-right: var(--rule-hairline);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wealth-model__link,
  .wealth-cta,
  .wealth-cta__icon {
    transition: none;
  }
}
</style>
