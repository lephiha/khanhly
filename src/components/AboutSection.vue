<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowRight,
  Briefcase,
  Compass,
  GraduationCap,
  Presentation,
} from 'lucide-vue-next'
import { ABOUT_SECTION, type AboutBadgeIcon } from '../config/siteContent'
import { navigateApp } from '../composables/useAppRouter'

const BADGE_ICON_MAP: Record<AboutBadgeIcon, Component> = {
  entrepreneur: Briefcase,
  pharmacist: GraduationCap,
  advisor: Compass,
  trainer: Presentation,
}
</script>

<template>
  <section :id="ABOUT_SECTION.id" class="about-band" aria-labelledby="about-heading">
    <div class="container about-band__inner">
      <div class="about-band__layout">
        <!-- Cột trái: một ảnh chân dung lớn dùng chung nguồn ảnh với Hero -->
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

        <!-- Cột phải: nhãn nhỏ, tiêu đề chính, 3 đoạn giới thiệu, 4 badge và nút -->
        <div class="about-band__content">
          <div class="about-band__header">
            <span class="about-band__rule" aria-hidden="true"></span>
            <p class="about-band__eyebrow">{{ ABOUT_SECTION.eyebrow }}</p>
            <h2 id="about-heading" class="about-band__title">
              {{ ABOUT_SECTION.heading }}
            </h2>
          </div>

          <div class="about-band__story">
            <p
              v-for="paragraph in ABOUT_SECTION.paragraphs"
              :key="paragraph.id"
              class="about-band__body"
            >
              <strong v-if="paragraph.leadStrong" class="about-band__lead">{{
                paragraph.leadStrong
              }}</strong>{{ paragraph.text }}
            </p>
          </div>

          <ul class="about-band__badges" aria-label="Vai trò của Nguyễn Khánh Ly">
            <li
              v-for="badge in ABOUT_SECTION.badges"
              :key="badge.id"
              class="about-badge"
              :data-about-badge="badge.id"
            >
              <component
                :is="BADGE_ICON_MAP[badge.icon]"
                class="about-badge__icon"
                :size="15"
                :stroke-width="1.75"
                aria-hidden="true"
              />
              <span class="about-badge__label">{{ badge.label }}</span>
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
    </div>
  </section>
</template>

<style scoped>
.about-band {
  background: var(--color-paper);
  border-top: var(--rule-hairline);
  padding-block: clamp(3rem, 5.5vw, 5rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.about-band__inner {
  width: 100%;
}

.about-band__layout {
  width: 100%;
  max-width: 64rem;
  margin-inline: auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.75rem, 4.5vw, 3.75rem);
  align-items: center;
}

.about-band__media {
  margin: 0;
  width: 100%;
  max-width: 24rem;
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
  font-size: clamp(1.5rem, 1.75vw + 0.875rem, 2.375rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
  overflow-wrap: break-word;
  max-width: 24ch;
}

.about-band__story {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: 58ch;
  min-width: 0;
}

.about-band__body {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.96875rem, 0.25vw + 0.92rem, 1.0625rem);
  line-height: 1.66;
  color: var(--color-ink-2);
  overflow-wrap: break-word;
}

.about-band__lead {
  font-weight: 600;
  color: var(--color-ink);
}

.about-band__badges {
  list-style: none;
  margin: var(--space-3xs) 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
}

.about-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4375rem;
  padding: 0.4375rem 0.875rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
}

.about-badge__icon {
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.about-band__actions {
  margin-top: var(--space-xs);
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

@media (min-width: 54rem) {
  .about-band__layout {
    grid-template-columns: minmax(20rem, 26.5rem) minmax(0, 1fr);
    gap: clamp(2.5rem, 5vw, 4.5rem);
  }

  .about-band__media {
    max-width: none;
  }
}
</style>
