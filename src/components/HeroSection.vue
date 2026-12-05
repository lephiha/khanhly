<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { HERO_PORTRAIT } from '../config/heroPortrait'
import { HERO_CONTENT, type HeroBrandPillItem } from '../config/siteContent'
import { navigateApp } from '../composables/useAppRouter'

const portraitVars = computed(() => ({
  '--portrait-fit': HERO_PORTRAIT.crop.objectFit,
  '--portrait-pos-desktop': HERO_PORTRAIT.crop.objectPositionDesktop,
  '--portrait-pos-mobile': HERO_PORTRAIT.crop.objectPositionMobile,
  '--portrait-scale': String(HERO_PORTRAIT.crop.scale),
  '--portrait-ratio-desktop': HERO_PORTRAIT.crop.desktopAspectRatio,
  '--portrait-ratio-mobile': HERO_PORTRAIT.crop.mobileAspectRatio,
}))

const activePendingBrand = ref<HeroBrandPillItem | null>(null)

function hasDedicatedBrandPage(
  brand: HeroBrandPillItem
): brand is HeroBrandPillItem & { href: string } {
  return typeof brand.href === 'string' && brand.href.trim().length > 0
}

function handlePendingBrandClick(brand: HeroBrandPillItem) {
  activePendingBrand.value = activePendingBrand.value?.id === brand.id ? null : brand
}
</script>

<template>
  <section id="hero" class="hero" :style="portraitVars" aria-labelledby="hero-heading">
    <div class="hero__media reveal" style="--i: 0">
      <figure class="hero__figure">
        <div class="hero__portrait-frame">
          <img
            class="hero__portrait-img"
            :src="HERO_PORTRAIT.src"
            :alt="HERO_PORTRAIT.alt"
            :width="HERO_PORTRAIT.width"
            :height="HERO_PORTRAIT.height"
            loading="eager"
            decoding="sync"
            fetchpriority="high"
          />
          <div class="hero__mobile-fade" aria-hidden="true"></div>
        </div>
      </figure>
    </div>

    <div class="hero__inner">
      <div class="hero__copy">
        <h1 id="hero-heading" class="hero__title reveal" style="--i: 1">
          {{ HERO_CONTENT.title }}
        </h1>

        <div class="hero__founder-row reveal" style="--i: 2">
          <span class="hero__founder-label">{{ HERO_CONTENT.founderLabel }}</span>
          <div class="hero__brand-pills">
            <template v-for="brand in HERO_CONTENT.founderBrands" :key="brand.id">
              <a
                v-if="hasDedicatedBrandPage(brand)"
                class="hero-brand-pill"
                :href="brand.href"
                :data-hero-brand="brand.id"
                @click="navigateApp(brand.href, $event)"
              >
                <span>{{ brand.label }}</span>
              </a>

              <button
                v-else
                type="button"
                class="hero-brand-pill"
                :class="{ 'is-selected': activePendingBrand?.id === brand.id }"
                :data-hero-brand="brand.id"
                :data-planned-href="brand.plannedHref"
                data-connection="pending"
                :aria-expanded="activePendingBrand?.id === brand.id ? 'true' : 'false'"
                @click="handlePendingBrandClick(brand)"
              >
                <span>{{ brand.label }}</span>
              </button>
            </template>
          </div>
        </div>

        <p
          v-if="activePendingBrand"
          class="hero__brand-note"
          data-hero-brand-note="true"
          role="status"
          aria-live="polite"
        >
          {{ activePendingBrand.pendingStatusMessage }}
        </p>

        <p class="hero__role reveal" style="--i: 3">
          {{ HERO_CONTENT.roleLine }}
        </p>

        <div class="hero__actions reveal" style="--i: 4">
          <a
            class="hero-btn hero-btn--primary"
            :href="HERO_CONTENT.primaryCta.href"
            data-hero-cta="health"
            @click="navigateApp(HERO_CONTENT.primaryCta.href, $event)"
          >
            <span class="hero-btn__label">{{ HERO_CONTENT.primaryCta.label }}</span>
            <span class="hero-btn__icon" aria-hidden="true">
              <ArrowRight :size="16" :stroke-width="2" />
            </span>
          </a>

          <a
            class="hero-btn hero-btn--secondary"
            :href="HERO_CONTENT.secondaryCta.href"
            data-hero-cta="startup"
            @click="navigateApp(HERO_CONTENT.secondaryCta.href, $event)"
          >
            <span class="hero-btn__label">{{ HERO_CONTENT.secondaryCta.label }}</span>
            <span class="hero-btn__icon hero-btn__icon--secondary" aria-hidden="true">
              <ArrowRight :size="16" :stroke-width="2" />
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Mobile-first (< 60rem): ảnh chân dung rõ mặt phía trên, khối chữ & 2 nút hành động đặt trên nền hồng phấn phía dưới */
.hero {
  --hero-portrait-lag: 1.25rem;
  position: relative;
  z-index: var(--z-base);
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  background: var(--color-hero-bg);
  scroll-margin-top: var(--header-height);
  clip-path: inset(0 0 -6rem 0);
}

.hero::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  z-index: var(--z-raised);
  height: clamp(3rem, 9vh, 6rem);
  background: linear-gradient(to bottom, transparent, var(--color-hero-exit-veil));
  opacity: var(--hero-handoff-p, 0);
  pointer-events: none;
}

.hero__media {
  position: relative;
  z-index: var(--z-base);
  width: 100%;
  pointer-events: none;
}

.hero__media.reveal {
  transform: none;
  animation-name: hero-media-fade;
}

.hero__figure {
  margin: 0;
  width: 100%;
  transform: translate3d(
    0,
    calc(var(--hero-handoff-p, 0) * var(--hero-portrait-lag, 0px)),
    0
  );
  will-change: transform;
}

.hero__portrait-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  max-height: 20.5rem;
  overflow: hidden;
  background: var(--color-paper-3);
}

.hero__portrait-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 10%;
}

/* Chuyển êm mép dưới ảnh vào nền hồng phấn của phần chữ */
.hero__mobile-fade {
  position: absolute;
  inset: 72% 0 0 0;
  background: linear-gradient(to bottom, transparent 0%, var(--color-hero-bg) 100%);
  pointer-events: none;
}

.hero__inner {
  position: relative;
  z-index: calc(var(--z-base) + 2);
  width: 100%;
  padding: clamp(0.75rem, 3vw, 1.25rem) var(--page-gutter) clamp(2.25rem, 6vw, 3rem);
}

.hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  min-width: 0;
}

.hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 6vw, 2.25rem);
  font-weight: 700;
  font-variation-settings: 'opsz' 96, 'SOFT' 20;
  line-height: 1.12;
  letter-spacing: -0.015em;
  color: var(--color-ink);
  overflow-wrap: anywhere;
  min-width: 0;
}

.hero__founder-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs) var(--space-sm);
  min-width: 0;
}

.hero__founder-label {
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 3.6vw, 1.3125rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--color-brand-given);
}

.hero__brand-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
  min-width: 0;
}

.hero-brand-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.375rem;
  padding: 0.375rem 0.9375rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-card-border);
  background: var(--color-surface-white);
  color: var(--color-brand-given);
  box-shadow: var(--edge-highlight);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out),
    color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.hero-brand-pill.is-selected {
  background: var(--color-accent-soft);
  border-color: var(--color-accent);
  color: var(--color-ink);
}

.hero__brand-note {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--color-ink-2);
  max-width: 48ch;
}

.hero__role {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.875rem, 3vw, 1rem);
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-ink-2);
  max-width: 48ch;
  overflow-wrap: break-word;
}

.hero__actions {
  margin-top: var(--space-xs);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-sm);
  width: 100%;
  max-width: 24rem;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  min-height: 3rem;
  padding: var(--space-2xs) var(--space-xs) var(--space-2xs) var(--space-lg);
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.hero-btn--primary {
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-weight: 600;
}

.hero-btn--secondary {
  border: 1px solid var(--color-ink-2);
  background: var(--color-surface-white);
  color: var(--color-ink);
}

.hero-btn__icon {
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

.hero-btn__icon--secondary {
  background: var(--color-paper-2);
  color: var(--color-ink);
}

@media (hover: hover) and (pointer: fine) {
  .hero-brand-pill:hover {
    background: var(--color-accent-soft);
    border-color: var(--color-accent);
    color: var(--color-ink);
    transform: translateY(-1px);
  }

  .hero-btn--primary:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .hero-btn--secondary:hover {
    background: var(--color-paper-2);
    border-color: var(--color-ink);
    transform: translateY(-1.5px);
  }

  .hero-btn:hover .hero-btn__icon {
    transform: translateX(2px);
  }
}

.hero-brand-pill:active,
.hero-btn:active {
  transform: translateY(0);
}

@media (min-width: 34rem) {
  .hero__actions {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    width: auto;
    max-width: none;
  }

  .hero-btn {
    justify-content: center;
  }
}

@media (min-width: 44rem) {
  .hero {
    --hero-portrait-lag: 2.25rem;
  }
}

/* Desktop (>= 60rem / 960px): nền trắng ánh hồng, chữ + 2 nút bên trái, chân dung thật bên phải */
@media (min-width: 60rem) {
  .hero {
    --hero-portrait-lag: 4.25rem;
    flex-direction: row;
    min-height: clamp(35rem, calc(100dvh - var(--header-height)), 54rem);
    align-items: center;
    background: var(--color-hero-bg);
    padding-block: clamp(2.5rem, 4vw, 3.75rem);
    clip-path: inset(0 0 -10rem 0);
  }

  .hero__media {
    position: absolute;
    inset: 0 -3.5rem 0 auto;
    width: auto;
  }

  .hero__figure {
    width: auto;
    height: 100%;
    display: flex;
    justify-content: flex-end;
  }

  .hero__portrait-frame {
    width: auto;
    height: 100%;
    max-height: none;
    aspect-ratio: var(--portrait-ratio-desktop, 1 / 1);
    background: transparent;
    -webkit-mask-image: var(--mask-hero-portrait-left);
    mask-image: var(--mask-hero-portrait-left);
  }

  .hero__portrait-frame::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: var(--z-base);
    background: var(--glow-hero-portrait-upper-left);
    pointer-events: none;
  }

  .hero__portrait-img {
    object-fit: contain;
    object-position: var(--portrait-pos-desktop, 100% 100%);
    transform: none;
  }

  .hero__mobile-fade {
    display: none;
  }

  .hero__inner {
    position: static;
    max-width: var(--container-max);
    margin-inline: auto;
    padding-block: 0;
    padding-inline: var(--page-gutter);
  }

  .hero__copy {
    position: relative;
    z-index: calc(var(--z-base) + 2);
    gap: var(--space-md);
    max-width: clamp(28rem, 47vw, 42rem);
  }

  .hero__title {
    font-size: clamp(2.125rem, 2.85vw + 0.55rem, 3.625rem);
    font-weight: 700;
    font-variation-settings: 'opsz' 144, 'SOFT' 20;
    line-height: 1.1;
    letter-spacing: -0.02em;
    color: var(--color-ink);
  }

  .hero__founder-label {
    font-size: clamp(1.1875rem, 0.75vw + 0.95rem, 1.4375rem);
    line-height: 1.3;
  }

  .hero-brand-pill {
    min-height: 2.375rem;
    padding: 0.4375rem 1rem;
    font-size: var(--text-sm);
  }

  .hero__role {
    font-size: clamp(0.96875rem, 0.3vw + 0.88rem, 1.09375rem);
    line-height: 1.55;
    max-width: none;
  }

  .hero__actions {
    margin-top: var(--space-sm);
    gap: var(--space-md);
  }
}

@media (min-width: 76rem) {
  .hero__media {
    inset: 0 0 0 auto;
  }
}

/* Reveal orchestration */
.reveal {
  opacity: 0;
  transform: translateY(10px);
  animation: hero-reveal var(--dur-long) var(--ease-out) forwards;
  animation-delay: calc(var(--i, 0) * 80ms);
}

@keyframes hero-reveal {
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes hero-media-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero::after {
    display: none;
  }

  .hero-brand-pill,
  .hero-btn,
  .hero-btn__icon {
    transition: none;
  }

  .hero__figure {
    transform: none !important;
    will-change: auto;
  }

  .reveal {
    opacity: 0;
    transform: none;
    animation: hero-reveal-reduced 150ms linear forwards;
    animation-delay: 0ms;
  }

  @keyframes hero-reveal-reduced {
    to {
      opacity: 1;
      transform: none;
    }
  }
}
</style>
