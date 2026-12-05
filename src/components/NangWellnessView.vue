<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, MapPin, Sparkles } from 'lucide-vue-next'
import {
  CONTACT_DIRECT_INFO,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
} from '../config/contactForm'
import {
  NANG_WELLNESS_BOOKING_SECTION_ID,
  NANG_WELLNESS_PAGE_CONTENT,
} from '../config/nangWellness'
import NangBookingScheduler from './NangBookingScheduler.vue'

const mapsDirectionsUrl = buildGoogleMapsDirectionsUrl()
const mapsEmbedUrl = buildGoogleMapsEmbedUrl()
const locationRef = ref<HTMLElement | null>(null)
const shouldLoadMap = ref(false)
let mapObserver: IntersectionObserver | null = null

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !locationRef.value) {
    shouldLoadMap.value = true
    return
  }
  mapObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        shouldLoadMap.value = true
        mapObserver?.disconnect()
        mapObserver = null
      }
    },
    { rootMargin: '250px 0px' }
  )
  mapObserver.observe(locationRef.value)
})

onBeforeUnmount(() => {
  mapObserver?.disconnect()
  mapObserver = null
})

function scrollToBooking(event: MouseEvent) {
  event.preventDefault()
  const target = document.getElementById(NANG_WELLNESS_BOOKING_SECTION_ID)
  if (!target) return
  const headerEl = document.querySelector<HTMLElement>('.site-header')
  const headerHeight = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 72
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 12)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top,
    behavior: reduced ? 'auto' : 'smooth',
  })
}
</script>

<template>
  <main id="main-content" class="nang-page" data-nang-wellness-page="true" tabindex="-1">
    <!-- 1. Ảnh bìa cover.png trong cùng container, hiển thị trọn ảnh theo tỷ lệ gốc + nút Đặt lịch trải nghiệm ngay dưới -->
    <section class="nang-hero" aria-labelledby="nang-hero-title">
      <div class="container nang-hero__inner">
        <h1 id="nang-hero-title" class="sr-only">
          {{ NANG_WELLNESS_PAGE_CONTENT.hero.title }} — {{ NANG_WELLNESS_PAGE_CONTENT.hero.tagline }}
        </h1>

        <figure class="nang-hero__cover-wrap" data-nang-hero-banner="true">
          <img
            class="nang-hero__cover"
            :src="NANG_WELLNESS_PAGE_CONTENT.hero.coverSrc"
            :alt="NANG_WELLNESS_PAGE_CONTENT.hero.coverAlt"
            :width="NANG_WELLNESS_PAGE_CONTENT.hero.coverWidth"
            :height="NANG_WELLNESS_PAGE_CONTENT.hero.coverHeight"
            loading="eager"
            decoding="sync"
            fetchpriority="high"
          />
        </figure>

        <div class="nang-hero__actions">
          <a
            class="nang-primary-btn"
            :href="`#${NANG_WELLNESS_BOOKING_SECTION_ID}`"
            data-nang-hero-cta="true"
            @click="scrollToBooking"
          >
            <span>{{ NANG_WELLNESS_PAGE_CONTENT.hero.ctaLabel }}</span>
            <span class="nang-primary-btn__icon nang-primary-btn__icon--down" aria-hidden="true">
              <ArrowDown :size="16" :stroke-width="2" />
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- 2. Lịch chọn ngày & khung giờ hiển thị ngay dưới hero (#dat-lich) -->
    <section
      :id="NANG_WELLNESS_PAGE_CONTENT.booking.id"
      class="nang-band nang-band--booking"
      aria-labelledby="nang-booking-heading"
    >
      <div class="container nang-band__inner">
        <NangBookingScheduler heading-id="nang-booking-heading" />
      </div>
    </section>

    <!-- 3. Không gian tại Nắng Wellness (space1.png & space2.png) -->
    <section
      :id="NANG_WELLNESS_PAGE_CONTENT.spaces.id"
      class="nang-band nang-band--blush"
      aria-labelledby="nang-spaces-heading"
    >
      <div class="container nang-band__inner">
        <header class="nang-band__head">
          <span class="nang-accent-rule" aria-hidden="true"></span>
          <p class="nang-eyebrow">{{ NANG_WELLNESS_PAGE_CONTENT.spaces.eyebrow }}</p>
          <h2 id="nang-spaces-heading" class="nang-band__title">
            {{ NANG_WELLNESS_PAGE_CONTENT.spaces.heading }}
          </h2>
          <p class="nang-band__intro">{{ NANG_WELLNESS_PAGE_CONTENT.spaces.intro }}</p>
        </header>

        <div class="nang-spaces-grid" data-nang-spaces-grid="true">
          <figure
            v-for="space in NANG_WELLNESS_PAGE_CONTENT.spaces.items"
            :key="space.id"
            class="nang-space-card"
            :data-nang-space="space.id"
          >
            <div class="nang-space-card__media">
              <img
                class="nang-space-card__img"
                :src="space.src"
                :alt="space.alt"
                :width="space.width"
                :height="space.height"
                :style="{ objectPosition: space.objectPosition }"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption class="nang-space-card__body">
              <h3 class="nang-space-card__title">{{ space.title }}</h3>
              <p class="nang-space-card__caption">{{ space.caption }}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 4. Trải nghiệm dưỡng sinh tại Nắng: Thiết bị (space.png) + Quy trình 1 buổi + Hỏi đáp -->
    <section
      :id="NANG_WELLNESS_PAGE_CONTENT.experience.id"
      class="nang-band nang-band--surface nang-experience"
      aria-labelledby="nang-experience-heading"
    >
      <div class="container nang-band__inner">
        <header class="nang-band__head">
          <span class="nang-accent-rule" aria-hidden="true"></span>
          <p class="nang-eyebrow">{{ NANG_WELLNESS_PAGE_CONTENT.experience.eyebrow }}</p>
          <h2 id="nang-experience-heading" class="nang-band__title">
            {{ NANG_WELLNESS_PAGE_CONTENT.experience.heading }}
          </h2>
          <p class="nang-band__intro">{{ NANG_WELLNESS_PAGE_CONTENT.experience.intro }}</p>
        </header>

        <!-- 4a. Thiết bị tại Nắng -->
        <article class="nang-equipment-card" data-nang-equipment="true">
          <figure class="nang-equipment-card__media">
            <img
              class="nang-equipment-card__img"
              :src="NANG_WELLNESS_PAGE_CONTENT.experience.equipment.imageSrc"
              :alt="NANG_WELLNESS_PAGE_CONTENT.experience.equipment.imageAlt"
              :width="NANG_WELLNESS_PAGE_CONTENT.experience.equipment.imageWidth"
              :height="NANG_WELLNESS_PAGE_CONTENT.experience.equipment.imageHeight"
              :style="{
                objectPosition: NANG_WELLNESS_PAGE_CONTENT.experience.equipment.imageObjectPosition,
              }"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div class="nang-equipment-card__body">
            <span class="nang-eyebrow nang-eyebrow--inline">
              <Sparkles :size="13" :stroke-width="2" aria-hidden="true" />
              <span>{{ NANG_WELLNESS_PAGE_CONTENT.experience.equipment.eyebrow }}</span>
            </span>
            <h3 class="nang-equipment-card__title">
              {{ NANG_WELLNESS_PAGE_CONTENT.experience.equipment.title }}
            </h3>
            <p class="nang-equipment-card__desc">
              {{ NANG_WELLNESS_PAGE_CONTENT.experience.equipment.description }}
            </p>

            <ul class="nang-equipment-list">
              <li
                v-for="(item, idx) in NANG_WELLNESS_PAGE_CONTENT.experience.equipment.highlights"
                :key="`equip-${idx}`"
              >
                <Check class="nang-equipment-list__check" :size="15" :stroke-width="2" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>

            <p class="nang-equipment-card__note">
              {{ NANG_WELLNESS_PAGE_CONTENT.experience.equipment.pendingSpecNote }}
            </p>
          </div>
        </article>

        <!-- 4b. Quy trình một buổi ghé Nắng -->
        <div class="nang-subblock" data-nang-process="true">
          <div class="nang-subblock__head">
            <h3 class="nang-subblock__title">
              {{ NANG_WELLNESS_PAGE_CONTENT.experience.process.heading }}
            </h3>
            <p class="nang-subblock__note">
              {{ NANG_WELLNESS_PAGE_CONTENT.experience.process.note }}
            </p>
          </div>

          <ol class="nang-process-grid">
            <li
              v-for="step in NANG_WELLNESS_PAGE_CONTENT.experience.process.steps"
              :key="step.id"
              class="nang-process-card"
            >
              <span class="nang-process-card__num">{{ step.stepNumber }}</span>
              <h4 class="nang-process-card__title">{{ step.title }}</h4>
              <p class="nang-process-card__desc">{{ step.description }}</p>
            </li>
          </ol>
        </div>

        <!-- 4c. Hỏi đáp khi đặt lịch -->
        <div class="nang-subblock" data-nang-faq="true">
          <h3 class="nang-subblock__title">
            {{ NANG_WELLNESS_PAGE_CONTENT.experience.faq.heading }}
          </h3>

          <div class="nang-faq-list">
            <details
              v-for="faq in NANG_WELLNESS_PAGE_CONTENT.experience.faq.items"
              :key="faq.id"
              class="nang-faq-item"
              :data-nang-faq-item="faq.id"
            >
              <summary class="nang-faq-item__q">
                <span>{{ faq.question }}</span>
                <ChevronDown class="nang-faq-item__chevron" :size="18" :stroke-width="1.9" aria-hidden="true" />
              </summary>
              <p class="nang-faq-item__a">{{ faq.answer }}</p>
            </details>
          </div>

          <div class="nang-faq-cta">
            <a
              class="nang-primary-btn"
              :href="`#${NANG_WELLNESS_BOOKING_SECTION_ID}`"
              data-nang-booking-cta="faq"
              @click="scrollToBooking"
            >
              <span>{{ NANG_WELLNESS_PAGE_CONTENT.experience.faq.ctaLabel }}</span>
              <span class="nang-primary-btn__icon" aria-hidden="true">
                <ArrowDown :size="16" :stroke-width="2" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Địa điểm & Google Maps ở cuối trang Nắng Wellness -->
    <section
      id="dia-diem"
      ref="locationRef"
      class="nang-band nang-band--blush nang-location-band"
      aria-labelledby="nang-location-heading"
      data-nang-location-section="true"
    >
      <div class="container nang-band__inner">
        <div class="nang-location-card">
          <div class="nang-location-card__copy">
            <span class="nang-accent-rule" aria-hidden="true"></span>
            <p class="nang-eyebrow">ĐỊA ĐIỂM</p>
            <h2 id="nang-location-heading" class="nang-location-card__title">
              Nắng Wellness — Văn Phú, Hà Đông
            </h2>
            <p class="nang-location-card__address">
              <MapPin class="nang-location-card__pin" :size="16" :stroke-width="1.9" aria-hidden="true" />
              <span>{{ CONTACT_DIRECT_INFO.addressDisplay }}</span>
            </p>
            <div class="nang-location-card__actions">
              <a
                class="nang-primary-btn"
                :href="mapsDirectionsUrl"
                target="_blank"
                rel="noopener noreferrer"
                data-nang-maps-cta="true"
              >
                <span>Mở trong Google Maps</span>
                <span class="nang-primary-btn__icon" aria-hidden="true">
                  <ArrowUpRight :size="16" :stroke-width="2" />
                </span>
              </a>
            </div>
          </div>

          <div class="nang-location-card__map" data-nang-map-wrap="true">
            <iframe
              v-if="shouldLoadMap"
              class="nang-location-card__iframe"
              title="Bản đồ Nắng Wellness — Văn Phú, Hà Đông"
              :src="mapsEmbedUrl"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              data-nang-map-iframe="true"
            ></iframe>
            <div v-else class="nang-location-card__map-placeholder" aria-hidden="true">
              <span>Đang tải bản đồ Nắng Wellness — Văn Phú, Hà Đông...</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.nang-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.nang-accent-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.nang-eyebrow {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1.3;
  color: var(--color-brand-given);
}

.nang-eyebrow--inline {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}

/* 1. Ảnh bìa cover.png nguyên tỷ lệ trong cùng container + nút Đặt lịch trải nghiệm ngay dưới */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.nang-hero {
  background: var(--color-paper);
  padding-block: clamp(1rem, 2.2vw, 1.5rem) clamp(1.125rem, 2.4vw, 1.5rem);
}

.nang-hero__inner {
  width: 100%;
  max-width: 64rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.875rem;
}

.nang-hero__cover-wrap {
  margin: 0;
  width: 100%;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card);
  background: var(--color-surface-white);
}

.nang-hero__cover {
  display: block;
  width: 100%;
  height: auto;
}

.nang-hero__actions {
  display: flex;
  justify-content: center;
}

@media (min-width: 48rem) {
  .nang-hero__cover-wrap {
    border-radius: var(--radius-lg);
  }
}

/* Nút chính hồng kem đồng bộ toàn website */
.nang-primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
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
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.nang-primary-btn__icon {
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

/* Dải nội dung */
.nang-band {
  border-top: var(--rule-hairline);
  padding-block: clamp(2.5rem, 4.8vw, 4.25rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.nang-band--booking {
  background: var(--color-paper);
  padding-block: clamp(1.25rem, 2.5vw, 2rem) clamp(2.25rem, 4vw, 3.25rem);
}

.nang-band--surface {
  background: var(--color-paper);
}

.nang-band--blush {
  background: var(--color-paper-blush);
}

.nang-band__inner {
  width: 100%;
  max-width: 64rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2.25rem);
}

.nang-band__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  max-width: 48rem;
}

.nang-band__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.8vw + 0.875rem, 2.25rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.nang-band__intro {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-body);
  font-size: clamp(0.96875rem, 0.25vw + 0.92rem, 1.0625rem);
  line-height: 1.66;
  color: var(--color-ink-2);
}

/* 2. Đặt lịch trải nghiệm */
.nang-booking-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
  align-items: stretch;
}

.nang-booking-card,
.nang-visit-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
  padding: clamp(1.375rem, 3vw, 2rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  min-width: 0;
}

.nang-booking-card__top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
}

.nang-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.3;
}

.nang-booking-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.nang-booking-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  border-top: var(--rule-hairline);
  padding-top: var(--space-md);
}

.nang-booking-step {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-sm);
}

.nang-booking-step__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-paper-blush);
  border: 1px solid var(--color-card-border);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.nang-booking-step__body {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.nang-booking-step__title {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.4;
  color: var(--color-ink);
}

.nang-booking-step__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-ink-2);
}

.nang-booking-card__actions {
  margin-top: auto;
  padding-top: var(--space-xs);
}

.nang-visit-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 0.6vw + 0.95rem, 1.3125rem);
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-ink);
}

.nang-visit-card__note {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-muted);
}

.nang-visit-list {
  list-style: none;
  margin: 0;
  padding: var(--space-sm) 0 0;
  border-top: var(--rule-hairline);
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.nang-visit-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-sm);
}

.nang-visit-item__icon {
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

.nang-visit-item__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.1875rem;
  min-width: 0;
}

.nang-visit-item__label {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-muted);
}

.nang-visit-item__val {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.5;
  color: var(--color-ink);
}

.nang-visit-item__link,
.nang-inline-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-brand-given);
  text-decoration: none;
  border-bottom: 1px solid currentColor;
}

/* 3. Không gian tại Nắng (2 cột desktop, 1 cột mobile) */
.nang-spaces-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
  align-items: stretch;
}

.nang-space-card {
  margin: 0;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  min-width: 0;
}

.nang-space-card__media {
  width: 100%;
  aspect-ratio: 3 / 2;
  background: var(--color-paper-2);
  overflow: hidden;
}

.nang-space-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nang-space-card__body {
  padding: clamp(1rem, 2.25vw, 1.375rem);
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
}

.nang-space-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.5vw + 0.92rem, 1.25rem);
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-ink);
}

.nang-space-card__caption {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-ink-2);
}

/* 4. Trải nghiệm & Thiết bị + Quy trình + Hỏi đáp */
.nang-experience {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.nang-equipment-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 3vw, 2rem);
  padding: clamp(1.25rem, 3vw, 1.875rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  align-items: center;
}

.nang-equipment-card__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-paper-2);
  border: var(--rule-hairline);
}

.nang-equipment-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nang-equipment-card__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  min-width: 0;
}

.nang-equipment-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 0.8vw + 0.96rem, 1.5rem);
  font-weight: 500;
  line-height: 1.26;
  color: var(--color-ink);
}

.nang-equipment-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.nang-equipment-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
}

.nang-equipment-list li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-xs);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.5;
  color: var(--color-ink);
}

.nang-equipment-list__check {
  color: var(--color-brand-given);
  margin-top: 0.2rem;
}

.nang-equipment-card__note {
  margin: var(--space-2xs) 0 0;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  background: var(--color-paper-blush);
  border: var(--rule-hairline);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-ink-2);
}

.nang-subblock {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding-top: var(--space-md);
  border-top: var(--rule-hairline);
}

.nang-subblock__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
  max-width: 48rem;
}

.nang-subblock__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1vw + 0.95rem, 1.625rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-ink);
}

.nang-subblock__note {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-ink-2);
}

.nang-process-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2vw, 1.5rem);
}

.nang-process-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: clamp(1.25rem, 2.5vw, 1.625rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
}

.nang-process-card__num {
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

.nang-process-card__title {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.5vw + 0.92rem, 1.25rem);
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-ink);
}

.nang-process-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.62;
  color: var(--color-ink-2);
}

/* FAQ */
.nang-faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.nang-faq-item {
  border-radius: var(--radius-md);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  padding: var(--space-md) var(--space-lg);
}

.nang-faq-item__q {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  line-height: 1.45;
  color: var(--color-ink);
  cursor: pointer;
}

.nang-faq-item__q::-webkit-details-marker {
  display: none;
}

.nang-faq-item__chevron {
  color: var(--color-brand-given);
  flex-shrink: 0;
  transition: transform var(--dur-short) var(--ease-out);
}

.nang-faq-item[open] .nang-faq-item__chevron {
  transform: rotate(180deg);
}

.nang-faq-item__a {
  margin: var(--space-sm) 0 0;
  padding-top: var(--space-sm);
  border-top: var(--rule-hairline);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.nang-faq-cta {
  margin-top: var(--space-xs);
  display: flex;
  justify-content: flex-start;
}

/* 5. Khối địa điểm & Google Maps ở cuối trang Nắng Wellness */
.nang-location-band {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.nang-location-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 3vw, 2.25rem);
  padding: clamp(1.25rem, 3vw, 2rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  align-items: center;
}

.nang-location-card__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  min-width: 0;
}

.nang-location-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.3125rem, 1.2vw + 0.92rem, 1.75rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 30;
  line-height: 1.24;
  letter-spacing: -0.015em;
  color: var(--color-ink);
}

.nang-location-card__address {
  margin: 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-xs);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-ink-2);
}

.nang-location-card__pin {
  color: var(--color-brand-given);
  margin-top: 0.2rem;
}

.nang-location-card__actions {
  margin-top: var(--space-2xs);
  display: flex;
}

.nang-location-card__map {
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 14rem;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: var(--rule-hairline);
  background: var(--color-paper-2);
}

.nang-location-card__iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.nang-location-card__map-placeholder {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  padding: var(--space-md);
  text-align: center;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  color: var(--color-muted);
}

@media (hover: hover) and (pointer: fine) {
  .nang-primary-btn:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .nang-primary-btn:hover .nang-primary-btn__icon {
    transform: translateX(2px);
  }

  .nang-primary-btn:hover .nang-primary-btn__icon--down {
    transform: translateY(2px);
  }
}

.nang-primary-btn:active {
  transform: translateY(0);
}

@media (min-width: 48rem) {
  .nang-spaces-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nang-equipment-card {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  }

  .nang-location-card {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  }
}

@media (min-width: 56rem) {
  .nang-booking-grid {
    grid-template-columns: minmax(0, 1.35fr) minmax(17.5rem, 0.9fr);
  }

  .nang-process-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

