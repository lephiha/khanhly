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
  <main id="main-content" class="about-page" tabindex="-1">
    <section class="about-page__section" aria-labelledby="about-detail-heading">
      <div class="container about-page__inner">
        <nav class="about-page__nav" aria-label="Đường dẫn quay lại">
          <a
            class="about-page__back"
            :href="ABOUT_PAGE_CONTENT.backHomeHref"
            @click="navigateApp(ABOUT_PAGE_CONTENT.backHomeHref, $event)"
          >
            <ArrowLeft :size="16" :stroke-width="2" aria-hidden="true" />
            <span>{{ ABOUT_PAGE_CONTENT.backHomeLabel }}</span>
          </a>
        </nav>

        <article class="about-profile">
          <figure class="about-profile__media">
            <img
              class="about-profile__img"
              :src="portraitImg"
              :alt="ABOUT_PAGE_CONTENT.portraitAlt"
              width="960"
              height="960"
              decoding="async"
            />
          </figure>

          <div class="about-profile__body">
            <span class="about-profile__rule" aria-hidden="true"></span>
            <span class="about-profile__eyebrow">{{ ABOUT_PAGE_CONTENT.eyebrow }}</span>
            <h1 id="about-detail-heading" class="about-profile__title">
              {{ ABOUT_PAGE_CONTENT.fullName }}
            </h1>
            <p class="about-profile__role">{{ ABOUT_PAGE_CONTENT.roleLine }}</p>
            <p class="about-profile__bio">{{ ABOUT_PAGE_CONTENT.bio }}</p>

            <!-- Hai điểm nổi bật đặt ngay dưới đoạn giới thiệu -->
            <ul
              class="about-highlights"
              :aria-label="ABOUT_PAGE_CONTENT.highlightsLabel"
              data-about-highlights="true"
            >
              <li
                v-for="item in ABOUT_PAGE_CONTENT.highlights"
                :key="item.id"
                class="about-highlight-card"
                :data-about-highlight="item.id"
              >
                <span class="about-highlight-card__icon" aria-hidden="true">
                  <component
                    :is="HIGHLIGHT_ICON_MAP[item.icon]"
                    :size="18"
                    :stroke-width="1.8"
                  />
                </span>
                <span class="about-highlight-card__text">
                  <strong class="about-highlight-card__value">{{ item.value }}</strong>
                  {{ ' ' }}
                  <span class="about-highlight-card__label">{{ item.label }}</span>
                </span>
              </li>
            </ul>
          </div>
        </article>

        <section class="about-directions" :aria-label="ABOUT_PAGE_CONTENT.directionsHeading">
          <h2 class="about-directions__heading">{{ ABOUT_PAGE_CONTENT.directionsHeading }}</h2>

          <div class="about-directions__actions">
            <a
              class="about-dir-btn about-dir-btn--primary"
              :href="ABOUT_PAGE_CONTENT.healthAction.href"
              @click="navigateApp(ABOUT_PAGE_CONTENT.healthAction.href, $event)"
            >
              <span>{{ ABOUT_PAGE_CONTENT.healthAction.label }}</span>
              <span class="about-dir-btn__icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </a>

            <a
              class="about-dir-btn about-dir-btn--secondary"
              :href="ABOUT_PAGE_CONTENT.wealthAction.href"
              @click="navigateApp(ABOUT_PAGE_CONTENT.wealthAction.href, $event)"
            >
              <span>{{ ABOUT_PAGE_CONTENT.wealthAction.label }}</span>
              <span class="about-dir-btn__icon about-dir-btn__icon--secondary" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </a>
          </div>

          <a
            class="about-directions__contact"
            :href="ABOUT_PAGE_CONTENT.contactAction.href"
            @click="openContactModal({ event: $event })"
          >
            <span>{{ ABOUT_PAGE_CONTENT.contactAction.label }}</span>
            <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
          </a>
        </section>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.about-page__section {
  padding-block: clamp(2.25rem, 4.5vw, 4rem) clamp(4rem, 7vw, 6rem);
}

.about-page__inner {
  width: 100%;
  max-width: 62rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 3.5vw, 2.75rem);
}

.about-page__nav {
  display: flex;
  align-items: center;
}

.about-page__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 44px;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-ink-2);
  text-decoration: none;
  border-bottom: 1.5px solid var(--color-rule);
  transition:
    color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out);
}

.about-profile {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: center;
  padding: clamp(1.375rem, 3.5vw, 2.5rem);
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card), var(--edge-highlight);
}

.about-profile__media {
  margin: 0;
  width: 100%;
  max-width: 22rem;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-paper-2);
  border: var(--rule-hairline);
}

.about-profile__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 14%;
}

.about-profile__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  min-width: 0;
}

.about-profile__rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.about-profile__eyebrow {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.about-profile__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.2vw + 1rem, 2.75rem);
  font-weight: 600;
  font-variation-settings: 'opsz' 96, 'SOFT' 25;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  overflow-wrap: anywhere;
}

.about-profile__role {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.9375rem, 0.35vw + 0.88rem, 1.0625rem);
  font-weight: 600;
  line-height: 1.5;
  color: var(--color-brand-given);
}

.about-profile__bio {
  margin: var(--space-xs) 0 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.35vw + 0.92rem, 1.0625rem);
  line-height: 1.72;
  color: var(--color-ink-2);
  max-width: 58ch;
}

.about-highlights {
  list-style: none;
  margin: var(--space-md) 0 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-sm);
}

.about-highlight-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: var(--space-md);
  border-radius: var(--radius-md);
  background: var(--color-paper-blush);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--edge-highlight);
  min-width: 0;
}

.about-highlight-card__icon {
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

.about-highlight-card__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.125rem;
  min-width: 0;
}

.about-highlight-card__value {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1vw + 0.95rem, 1.5rem);
  font-weight: 600;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-brand-given);
}

.about-highlight-card__label {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-ink);
  overflow-wrap: break-word;
}

.about-directions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
  padding: clamp(1.375rem, 3.5vw, 2.25rem);
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  border-left: 3px solid var(--color-accent);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
}

.about-directions__heading {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1vw + 0.95rem, 1.625rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-ink);
}

.about-directions__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-sm);
  width: 100%;
  max-width: 24rem;
}

.about-dir-btn {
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

.about-dir-btn--primary {
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-weight: 600;
}

.about-dir-btn--secondary {
  border: 1px solid var(--color-ink-2);
  background: var(--color-surface-white);
  color: var(--color-ink);
}

.about-dir-btn__icon {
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

.about-dir-btn__icon--secondary {
  background: var(--color-paper-2);
  color: var(--color-ink);
}

.about-directions__contact {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 44px;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-ink);
  text-decoration: none;
  border-bottom: 1.5px solid var(--color-accent);
  transition: color var(--dur-micro) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .about-page__back:hover {
    color: var(--color-ink);
    border-bottom-color: var(--color-accent);
  }

  .about-dir-btn--primary:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .about-dir-btn--secondary:hover {
    background: var(--color-paper-2);
    border-color: var(--color-ink);
    transform: translateY(-1.5px);
  }

  .about-dir-btn:hover .about-dir-btn__icon {
    transform: translateX(2px);
  }

  .about-directions__contact:hover {
    color: var(--color-brand-given);
  }
}

@media (min-width: 24rem) {
  .about-highlights {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 34rem) {
  .about-highlight-card {
    flex-direction: row;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-sm) var(--space-md);
  }

  .about-directions__actions {
    flex-direction: row;
    flex-wrap: wrap;
    width: auto;
    max-width: none;
  }

  .about-dir-btn {
    justify-content: center;
  }
}

@media (min-width: 52rem) {
  .about-profile {
    grid-template-columns: minmax(16rem, 21rem) minmax(0, 1fr);
    gap: clamp(2rem, 4.5vw, 3.5rem);
  }

  .about-profile__media {
    max-width: none;
  }
}
</style>

