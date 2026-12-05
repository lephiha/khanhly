<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { NANG_BOOKING_PAGE_CONTENT } from '../config/nangWellness'
import { navigateApp } from '../composables/useAppRouter'
import NangBookingScheduler from './NangBookingScheduler.vue'

const COPY = NANG_BOOKING_PAGE_CONTENT
</script>

<template>
  <main id="main-content" class="booking-page" data-nang-booking-page="true" tabindex="-1">
    <section class="booking-head" aria-labelledby="booking-page-title">
      <div class="container booking-shell">
        <div class="booking-head__grid">
          <div class="booking-head__copy">
            <a
              class="booking-back-link"
              :href="COPY.backLink.href"
              data-booking-back="true"
              @click="navigateApp(COPY.backLink.href, $event)"
            >
              <ArrowLeft :size="15" :stroke-width="2" aria-hidden="true" />
              <span>{{ COPY.backLink.label }}</span>
            </a>
            <h1 id="booking-page-title" class="booking-head__title">{{ COPY.header.title }}</h1>
            <p class="booking-head__subtitle">{{ COPY.header.subtitle }}</p>
          </div>

          <figure class="booking-head__banner">
            <img
              class="booking-head__img"
              :src="COPY.header.bannerSrc"
              :alt="COPY.header.bannerAlt"
              :width="COPY.header.bannerWidth"
              :height="COPY.header.bannerHeight"
              :style="{ objectPosition: COPY.header.bannerObjectPosition }"
              loading="eager"
              decoding="sync"
              fetchpriority="high"
            />
          </figure>
        </div>
      </div>
    </section>

    <section class="booking-workspace" aria-labelledby="booking-picker-heading">
      <div class="container booking-shell">
        <NangBookingScheduler heading-id="booking-picker-heading" />
      </div>
    </section>
  </main>
</template>

<style scoped>
.booking-page {
  background: var(--color-paper);
  min-height: calc(100svh - var(--header-height));
  padding-bottom: clamp(3rem, 5vw, 5rem);
}

.booking-shell {
  width: 100%;
  max-width: 56rem;
  margin-inline: auto;
}

.booking-head {
  background: linear-gradient(180deg, var(--color-sun-cream) 0%, var(--color-paper) 100%);
  border-bottom: var(--rule-hairline);
  padding-block: clamp(0.875rem, 2vw, 1.5rem);
}

.booking-head__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(0.75rem, 2vw, 1.5rem);
  align-items: center;
}

.booking-head__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2xs);
  min-width: 0;
}

.booking-back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.625rem 0.25rem 0.375rem;
  border-radius: var(--radius-pill);
  background: var(--color-sun-soft);
  border: 1px solid var(--color-sun-border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-sun-ink);
  text-decoration: none;
  transition: background-color var(--dur-micro) var(--ease-out);
}

.booking-head__title {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 1.8vw + 0.85rem, 2.125rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.booking-head__subtitle {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-ink-2);
}

.booking-head__banner {
  margin: 0;
  width: 100%;
  height: 6.25rem;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--color-sun-border);
  background: var(--color-sun-cream);
  box-shadow: var(--shadow-whisper);
}

.booking-head__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.booking-workspace {
  padding-top: clamp(1rem, 2.5vw, 1.75rem);
}

@media (hover: hover) and (pointer: fine) {
  .booking-back-link:hover {
    background: var(--color-sun-active);
  }
}

@media (min-width: 48rem) {
  .booking-head__grid {
    grid-template-columns: minmax(0, 1.35fr) minmax(14rem, 19.5rem);
  }

  .booking-head__banner {
    height: 8.75rem;
  }
}
</style>
