<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { ABOUT_PAGE_CONTENT, ABOUT_SECTION } from '../config/siteContent'
import { navigateApp } from '../composables/useAppRouter'
import AboutPortraitStats from './AboutPortraitStats.vue'
import InfinitePhotoMarquee, { type MarqueePhotoItem } from './InfinitePhotoMarquee.vue'

const visibleAchievements = computed<MarqueePhotoItem[]>(() =>
  ABOUT_SECTION.achievements
    .filter((item) => typeof item.imageSrc === 'string' && item.imageSrc.trim().length > 0)
    .map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      imageSrc: item.imageSrc!,
      imageAlt: item.imageAlt,
      imageWidth: item.imageWidth ?? 800,
      imageHeight: item.imageHeight ?? 750,
      imageObjectPosition: item.imageObjectPosition,
    }))
)
</script>

<template>
  <section :id="ABOUT_SECTION.id" class="about-band" aria-labelledby="about-heading">
    <div class="container about-band__inner">
      <div class="about-band__layout">
        <!-- Cột trái: ảnh chân dung + hai ô số liệu đặt cạnh nhau ngay dưới ảnh -->
        <div class="about-band__left">
          <figure class="about-band__media">
            <img
              class="about-band__img"
              :src="ABOUT_SECTION.portraitSrc"
              :alt="ABOUT_SECTION.portraitAlt"
              :width="ABOUT_SECTION.portraitWidth"
              :height="ABOUT_SECTION.portraitHeight"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <AboutPortraitStats :animated="true" />
        </div>

        <!-- Cột phải: đồng bộ nội dung & bố cục phần mở đầu từ /ve-khanh-ly/ -->
        <div class="about-band__content">
          <div class="about-band__header">
            <span class="about-band__rule" aria-hidden="true"></span>
            <p class="about-band__eyebrow">{{ ABOUT_PAGE_CONTENT.eyebrow }}</p>
            <h2 id="about-heading" class="about-band__title">
              {{ ABOUT_PAGE_CONTENT.fullName }}
            </h2>
            <p class="about-band__role">{{ ABOUT_PAGE_CONTENT.roleLine }}</p>
            <p class="about-band__badge-pill">{{ ABOUT_PAGE_CONTENT.badgeLine }}</p>
          </div>

          <p class="about-band__body">{{ ABOUT_PAGE_CONTENT.homeBioLead }}</p>

          <ul class="about-intro-cards" data-home-about-cards="true">
            <li
              v-for="card in ABOUT_PAGE_CONTENT.introHighlights"
              :key="card.id"
              class="about-intro-card"
              :data-home-about-card="card.id"
            >
              <h3 class="about-intro-card__title">{{ card.homeTitle }}</h3>
              <p class="about-intro-card__desc">{{ card.homeDescription }}</p>
            </li>
          </ul>

          <div class="about-band__actions">
            <a
              class="about-band__btn"
              :href="ABOUT_SECTION.pageHref"
              data-about-cta="detail"
              @click="navigateApp(ABOUT_SECTION.pageHref, $event)"
            >
              <span>{{ ABOUT_SECTION.ctaLabel }}</span>
              <span class="about-band__btn-icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </a>
          </div>
        </div>
      </div>

      <!-- Dải ảnh thành tựu dưới toàn bộ phần giới thiệu & nút Chi tiết về tôi (tái sử dụng hiệu ứng Sự kiện nổi bật) -->
      <div
        v-if="visibleAchievements.length > 0"
        class="about-achievements"
        aria-labelledby="about-achievements-heading"
        data-about-achievements="true"
      >
        <h3 id="about-achievements-heading" class="about-achievements__heading">
          {{ ABOUT_SECTION.achievementsHeading }}
        </h3>
        <InfinitePhotoMarquee
          :items="visibleAchievements"
          :region-label="ABOUT_SECTION.achievementsAriaLabel"
          :loop-when-few="true"
          :compact="true"
          :open-modal-on-select="true"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-band {
  position: relative;
  z-index: calc(var(--z-base) + 1);
  background: var(--color-paper);
  border-top: var(--rule-hairline);
  padding-block: clamp(2rem, 3.6vw, 3rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.about-band__inner {
  width: 100%;
  max-width: 74rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.25rem, 1.8vw, 1.375rem);
}

.about-band__layout {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.75rem, 4vw, 3.25rem);
  align-items: start;
}

.about-band__left {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.4375rem;
  width: 100%;
  max-width: 23rem;
  min-width: 0;
}

.about-band__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-paper-2);
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card);
}

.about-band__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 14%;
}

.about-band__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
  min-width: 0;
}

.about-band__header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  min-width: 0;
}

.about-band__rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  margin-bottom: var(--space-3xs);
}

.about-band__eyebrow {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1.3;
  color: var(--color-brand-given);
}

.about-band__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.65vw + 0.875rem, 2.3125rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
  overflow-wrap: break-word;
}

.about-band__role {
  margin: 0.125rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.5vw + 0.925rem, 1.25rem);
  font-weight: 500;
  color: var(--color-brand-given);
}

.about-band__badge-pill {
  margin: 0.25rem 0 0;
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

.about-band__body {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.96875rem, 0.25vw + 0.92rem, 1.0625rem);
  line-height: 1.68;
  color: var(--color-ink-2);
  max-width: 60ch;
  overflow-wrap: break-word;
}

.about-intro-cards {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.625rem;
}

.about-intro-card {
  display: flex;
  flex-direction: column;
  gap: 0.3125rem;
  padding: 0.875rem 1.125rem;
  border-radius: var(--radius-md);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  min-width: 0;
}

.about-intro-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-ink);
}

.about-intro-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.62;
  color: var(--color-ink-2);
}

.about-band__actions {
  margin-top: var(--space-xs);
  width: 100%;
  display: flex;
  justify-content: flex-end;
}

.about-band__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  min-height: 3rem;
  padding: var(--space-2xs) var(--space-xs) var(--space-2xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-ink-2);
  background: var(--color-surface-white);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.about-band__btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  flex-shrink: 0;
  transition: transform var(--dur-short) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .about-band__btn:hover {
    background: var(--color-paper-2);
    border-color: var(--color-ink);
    transform: translateY(-1.5px);
  }

  .about-band__btn:hover .about-band__btn-icon {
    background: var(--color-accent-hover);
    transform: translateX(2px);
  }
}

.about-band__btn:active {
  transform: translateY(0);
}

.about-achievements {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  padding-top: 0.9375rem;
  border-top: var(--rule-hairline);
  width: 100%;
  min-width: 0;
}

.about-achievements__heading {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 1vw + 0.9rem, 1.5rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 48, 'SOFT' 30;
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: var(--color-ink);
  text-align: left;
}

@media (min-width: 54rem) {
  .about-band__layout {
    grid-template-columns: minmax(22rem, 26rem) minmax(0, 1fr);
    gap: clamp(2rem, 3.5vw, 3rem);
    align-items: start;
  }

  .about-band__left {
    max-width: none;
  }

  .about-intro-cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
