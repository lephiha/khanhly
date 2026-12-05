<script setup lang="ts">
import type { Component } from 'vue'
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Check,
  Clock,
  Compass,
  HeartPulse,
  Leaf,
  Moon,
  Play,
  RefreshCw,
  Scale,
  Sun,
} from 'lucide-vue-next'
import {
  INSPIRE_WELLNESS_LANDING_CONTENT,
  WELLNESS_CONTACT_TOPIC,
  WELLNESS_PACKAGES_SECTION_ID,
  resolveTopicRelatedVideos,
  type WellnessCarePackage,
  type WellnessChallengeIcon,
  type WellnessDirectionIcon,
  type WellnessDirectionItem,
  type WellnessFatigueIcon,
} from '../config/inspireWellnessPage'
import type { InspireWellnessEpisode } from '../config/inspireWellness'
import { buildHomeContactHref, openContactModal } from '../composables/useContactNavigation'
import { navigateApp } from '../composables/useAppRouter'

const FATIGUE_ICON_MAP: Record<WellnessFatigueIcon, Component> = {
  neck: Sun,
  back: Activity,
  relax: Moon,
}

const CHALLENGE_ICON_MAP: Record<WellnessChallengeIcon, Component> = {
  schedule: Clock,
  cycle: RefreshCw,
  compass: Compass,
}

const DIRECTION_ICON_MAP: Record<WellnessDirectionIcon, Component> = {
  fatloss: Scale,
  endocrine: HeartPulse,
  metabolism: Activity,
  detox: Leaf,
}

function getTopicRelatedVideos(topic: WellnessDirectionItem): InspireWellnessEpisode[] {
  return resolveTopicRelatedVideos(topic.relatedVideoSlugs)
}

function hasApprovedPackageDetails(pkg: WellnessCarePackage): boolean {
  return Boolean(
    pkg.approvedSummary?.trim() ||
      pkg.suitableFor?.trim() ||
      pkg.sessionCount?.trim() ||
      pkg.trackingFormat?.trim() ||
      (pkg.materials && pkg.materials.length > 0) ||
      (pkg.approvedBenefits && pkg.approvedBenefits.length > 0) ||
      pkg.approvedGift?.trim() ||
      pkg.approvedCommitment?.trim()
  )
}

function handlePackageInquiryClick(pkg: WellnessCarePackage, event: MouseEvent) {
  openContactModal({
    topic: WELLNESS_CONTACT_TOPIC,
    packageName: pkg.title,
    event,
  })
}

function scrollToPackages(event: MouseEvent) {
  event.preventDefault()
  const target = document.getElementById(WELLNESS_PACKAGES_SECTION_ID)
  if (!target) return
  const headerEl = document.querySelector<HTMLElement>('.site-header')
  const headerHeight = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 72
  const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 12)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: targetTop,
    behavior: reduced ? 'auto' : 'smooth',
  })
}
</script>

<template>
  <main id="main-content" class="wellness-page" tabindex="-1">
    <!-- 1. Banner ảnh bìa + lời dẫn + nút cuộn xuống các gói chăm sóc -->
    <section class="wellness-hero" aria-labelledby="inspire-wellness-heading">
      <div class="container wellness-hero__inner">
        <figure class="wellness-hero__banner-wrap">
          <img
            class="wellness-hero__banner"
            :src="INSPIRE_WELLNESS_LANDING_CONTENT.hero.bannerSrc"
            :alt="INSPIRE_WELLNESS_LANDING_CONTENT.hero.bannerAlt"
            :width="INSPIRE_WELLNESS_LANDING_CONTENT.hero.bannerWidth"
            :height="INSPIRE_WELLNESS_LANDING_CONTENT.hero.bannerHeight"
            loading="eager"
            decoding="sync"
            fetchpriority="high"
          />
        </figure>

        <div class="wellness-hero__caption">
          <h1 id="inspire-wellness-heading" class="wellness-hero__lead">
            {{ INSPIRE_WELLNESS_LANDING_CONTENT.hero.leadLine }}
          </h1>

          <div class="wellness-hero__actions">
            <a
              class="wellness-primary-btn"
              :href="INSPIRE_WELLNESS_LANDING_CONTENT.hero.ctaHref"
              data-wellness-hero-cta
              @click="scrollToPackages"
            >
              <span>{{ INSPIRE_WELLNESS_LANDING_CONTENT.hero.ctaLabel }}</span>
              <span class="wellness-primary-btn__icon" aria-hidden="true">
                <ArrowDown :size="16" :stroke-width="2" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- LUỒNG 1: Dưỡng sinh & thư giãn tại Nắng Wellness (gộp chung 1 section, cùng nền, cùng lề ngang) -->
    <section
      :id="INSPIRE_WELLNESS_LANDING_CONTENT.fatigue.id"
      class="wellness-band wellness-band--surface"
      aria-labelledby="wellness-fatigue-heading"
    >
      <div class="container wellness-band__inner wellness-band__inner--flow1">
        <header class="wellness-band__head">
          <span class="wellness-accent-rule" aria-hidden="true"></span>
          <h2 id="wellness-fatigue-heading" class="wellness-band__title">
            {{ INSPIRE_WELLNESS_LANDING_CONTENT.fatigue.heading }}
          </h2>
        </header>

        <ul class="wellness-challenges-grid wellness-challenges-grid--compact">
          <li
            v-for="item in INSPIRE_WELLNESS_LANDING_CONTENT.fatigue.items"
            :key="item.id"
            class="wellness-challenge-card wellness-challenge-card--compact"
            :data-wellness-fatigue="item.id"
          >
            <span class="wellness-icon-box wellness-icon-box--compact" aria-hidden="true">
              <component
                :is="FATIGUE_ICON_MAP[item.icon]"
                :size="17"
                :stroke-width="1.75"
              />
            </span>
            <h3 class="wellness-challenge-card__title">{{ item.title }}</h3>
            <p class="wellness-challenge-card__desc">{{ item.description }}</p>
          </li>
        </ul>

        <!-- Hàng giới thiệu gọn Đến với Nắng Wellness ngay dưới hàng thẻ -->
        <div
          :id="INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.id"
          class="wellness-nang-row"
          data-wellness-nang-block="true"
        >
          <div class="wellness-nang-row__copy">
            <h3 id="wellness-nang-heading" class="wellness-nang-row__title">
              {{ INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.heading }}
            </h3>
            <p class="wellness-nang-row__desc">
              {{ INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.description }}
            </p>
            <div class="wellness-nang-row__actions">
              <a
                class="wellness-primary-btn"
                :href="INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.ctaHref"
                data-wellness-nang-cta="true"
                @click="navigateApp(INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.ctaHref, $event)"
              >
                <span>{{ INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.ctaLabel }}</span>
                <span class="wellness-primary-btn__icon" aria-hidden="true">
                  <ArrowRight :size="16" :stroke-width="2" />
                </span>
              </a>
            </div>
          </div>

          <figure class="wellness-nang-row__media">
            <img
              class="wellness-nang-row__img"
              :src="INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.imageSrc"
              :alt="INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.imageAlt"
              :width="INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.imageWidth"
              :height="INSPIRE_WELLNESS_LANDING_CONTENT.nangSpace.imageHeight"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>

    <!-- LUỒNG 2: Dinh dưỡng & chăm sóc sức khỏe 1:1 -->
    <!-- 3a. Vì sao bạn khó duy trì thay đổi? -->
    <section class="wellness-band wellness-band--blush" aria-labelledby="wellness-challenges-heading">
      <div class="container wellness-band__inner">
        <header class="wellness-band__head">
          <span class="wellness-accent-rule" aria-hidden="true"></span>
          <h2 id="wellness-challenges-heading" class="wellness-band__title">
            {{ INSPIRE_WELLNESS_LANDING_CONTENT.challenges.heading }}
          </h2>
        </header>

        <ul class="wellness-challenges-grid">
          <li
            v-for="item in INSPIRE_WELLNESS_LANDING_CONTENT.challenges.items"
            :key="item.id"
            class="wellness-challenge-card"
            :data-wellness-challenge="item.id"
          >
            <span class="wellness-icon-box" aria-hidden="true">
              <component
                :is="CHALLENGE_ICON_MAP[item.icon]"
                :size="19"
                :stroke-width="1.75"
              />
            </span>
            <h3 class="wellness-challenge-card__title">{{ item.title }}</h3>
            <p class="wellness-challenge-card__desc">{{ item.description }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- 3b. Khánh Ly đồng hành với bạn thế nào? -->
    <section class="wellness-band wellness-band--surface" aria-labelledby="wellness-approach-heading">
      <div class="container wellness-band__inner">
        <div class="wellness-approach__panel">
          <header class="wellness-band__head">
            <span class="wellness-accent-rule" aria-hidden="true"></span>
            <h2 id="wellness-approach-heading" class="wellness-band__title">
              {{ INSPIRE_WELLNESS_LANDING_CONTENT.approach.heading }}
            </h2>
            <p class="wellness-approach__intro">
              {{ INSPIRE_WELLNESS_LANDING_CONTENT.approach.intro }}
            </p>
          </header>

          <div class="wellness-approach__directions">
            <ul class="wellness-directions-grid">
              <li
                v-for="dir in INSPIRE_WELLNESS_LANDING_CONTENT.approach.directions"
                :key="dir.id"
                class="wellness-direction-card"
                :data-wellness-direction="dir.id"
              >
                <div class="wellness-direction-card__top">
                  <span class="wellness-icon-box wellness-icon-box--sm" aria-hidden="true">
                    <component
                      :is="DIRECTION_ICON_MAP[dir.icon]"
                      :size="18"
                      :stroke-width="1.75"
                    />
                  </span>
                  <h3 class="wellness-direction-card__title">{{ dir.title }}</h3>
                  <p class="wellness-direction-card__desc">{{ dir.description }}</p>
                </div>

                <!-- Tối đa 2 video liên quan từ Video Series; ẩn hoàn toàn nếu chủ đề chưa gắn video -->
                <div
                  v-if="getTopicRelatedVideos(dir).length > 0"
                  class="topic-videos"
                  :data-topic-videos="dir.id"
                >
                  <p class="topic-videos__label">
                    {{
                      dir.relatedVideosHeading ??
                      INSPIRE_WELLNESS_LANDING_CONTENT.approach.relatedVideosHeading
                    }}
                  </p>
                  <ul class="topic-videos__list">
                    <li
                      v-for="episode in getTopicRelatedVideos(dir)"
                      :key="episode.slug"
                      class="topic-videos__item"
                    >
                      <a
                        class="topic-video-link"
                        :href="episode.detailPath"
                        :data-topic-video-slug="episode.slug"
                        @click="navigateApp(episode.detailPath, $event)"
                      >
                        <span class="topic-video-link__thumb">
                          <img
                            v-if="episode.coverSrc"
                            class="topic-video-link__img"
                            :src="episode.coverSrc"
                            :alt="episode.coverAlt"
                            :width="episode.coverWidth"
                            :height="episode.coverHeight"
                            loading="lazy"
                            decoding="async"
                          />
                          <span class="topic-video-link__play" aria-hidden="true">
                            <Play :size="10" :stroke-width="2" />
                          </span>
                        </span>
                        <span class="topic-video-link__title">{{ episode.title }}</span>
                        <ArrowRight
                          class="topic-video-link__arrow"
                          :size="15"
                          :stroke-width="2"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Bạn nhận được gì khi đăng ký? (Gói 7, 21 và 90 ngày) -->
    <section
      :id="INSPIRE_WELLNESS_LANDING_CONTENT.packages.id"
      class="wellness-band wellness-band--blush wellness-packages"
      aria-labelledby="wellness-packages-heading"
    >
      <div class="container wellness-band__inner">
        <header class="wellness-band__head">
          <span class="wellness-accent-rule" aria-hidden="true"></span>
          <h2 id="wellness-packages-heading" class="wellness-band__title">
            {{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.heading }}
          </h2>
        </header>

        <div class="wellness-packages-grid">
          <article
            v-for="pkg in INSPIRE_WELLNESS_LANDING_CONTENT.packages.items"
            :key="pkg.id"
            class="package-card"
            :data-wellness-package="pkg.id"
          >
            <span class="package-card__duration">{{ pkg.durationBadge }}</span>
            <h3 class="package-card__title">{{ pkg.title }}</h3>

            <!-- Chỉ hiển thị các quyền lợi và thông tin đã được duyệt -->
            <div v-if="hasApprovedPackageDetails(pkg)" class="package-card__details">
              <p v-if="pkg.approvedSummary" class="package-card__summary">
                {{ pkg.approvedSummary }}
              </p>

              <dl
                v-if="pkg.suitableFor || pkg.sessionCount || pkg.trackingFormat"
                class="package-card__meta-list"
              >
                <div v-if="pkg.suitableFor" class="package-card__meta-row">
                  <dt>{{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.fieldLabels.suitableFor }}</dt>
                  <dd>{{ pkg.suitableFor }}</dd>
                </div>
                <div v-if="pkg.sessionCount" class="package-card__meta-row">
                  <dt>{{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.fieldLabels.sessionCount }}</dt>
                  <dd>{{ pkg.sessionCount }}</dd>
                </div>
                <div v-if="pkg.trackingFormat" class="package-card__meta-row">
                  <dt>
                    {{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.fieldLabels.trackingFormat }}
                  </dt>
                  <dd>{{ pkg.trackingFormat }}</dd>
                </div>
              </dl>

              <div v-if="pkg.materials && pkg.materials.length > 0" class="package-card__group">
                <p class="package-card__group-label">
                  {{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.fieldLabels.materials }}
                </p>
                <ul class="package-card__bullets">
                  <li v-for="(mat, idx) in pkg.materials" :key="`${pkg.id}-mat-${idx}`">
                    <Check class="package-card__check" :size="15" :stroke-width="2" aria-hidden="true" />
                    <span>{{ mat }}</span>
                  </li>
                </ul>
              </div>

              <div
                v-if="pkg.approvedBenefits && pkg.approvedBenefits.length > 0"
                class="package-card__group"
              >
                <p class="package-card__group-label">
                  {{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.fieldLabels.benefits }}
                </p>
                <ul class="package-card__bullets">
                  <li v-for="(benefit, idx) in pkg.approvedBenefits" :key="`${pkg.id}-ben-${idx}`">
                    <Check class="package-card__check" :size="15" :stroke-width="2" aria-hidden="true" />
                    <span>{{ benefit }}</span>
                  </li>
                </ul>
              </div>

              <p v-if="pkg.approvedGift" class="package-card__callout">
                <strong>{{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.fieldLabels.gift }}:</strong>
                {{ pkg.approvedGift }}
              </p>

              <p v-if="pkg.approvedCommitment" class="package-card__callout">
                <strong>{{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.fieldLabels.commitment }}:</strong>
                {{ pkg.approvedCommitment }}
              </p>
            </div>

            <p v-else class="package-card__pending">
              {{ INSPIRE_WELLNESS_LANDING_CONTENT.packages.pendingDetailsNote }}
            </p>

            <div class="package-card__footer">
              <a
                class="wellness-primary-btn package-card__cta"
                :href="buildHomeContactHref(WELLNESS_CONTACT_TOPIC, pkg.title)"
                :data-package-cta="pkg.id"
                @click="handlePackageInquiryClick(pkg, $event)"
              >
                <span>{{ pkg.ctaLabel }}</span>
                <span class="wellness-primary-btn__icon" aria-hidden="true">
                  <ArrowRight :size="16" :stroke-width="2" />
                </span>
              </a>
            </div>
          </article>
        </div>

        <!-- Link phụ cuối trang: Xem Video Series -->
        <div class="wellness-footer-link-wrap">
          <a
            class="wellness-secondary-link"
            :href="INSPIRE_WELLNESS_LANDING_CONTENT.footerLink.href"
            data-wellness-video-series-link
            @click="navigateApp(INSPIRE_WELLNESS_LANDING_CONTENT.footerLink.href, $event)"
          >
            <span>{{ INSPIRE_WELLNESS_LANDING_CONTENT.footerLink.label }}</span>
            <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.wellness-page {
  background: var(--color-paper-blush);
  min-height: calc(100svh - var(--header-height));
}

.wellness-accent-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

/* 1. Mở đầu với banner ảnh bìa ngang giữ đúng tỉ lệ */
.wellness-hero {
  background: var(--color-hero-bg);
  padding-block: clamp(1.25rem, 3vw, 2.25rem) clamp(2.25rem, 4.5vw, 3.25rem);
}

.wellness-hero__inner {
  width: 100%;
  max-width: 64rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(1.25rem, 2.75vw, 1.875rem);
}

.wellness-hero__banner-wrap {
  margin: 0;
  width: 100%;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card);
  background: var(--color-surface-white);
}

.wellness-hero__banner {
  display: block;
  width: 100%;
  height: auto;
}

.wellness-hero__caption {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-md);
  max-width: 44rem;
}

.wellness-hero__lead {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.45vw + 0.85rem, 1.875rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.3;
  letter-spacing: -0.018em;
  color: var(--color-ink);
  text-wrap: balance;
  overflow-wrap: break-word;
}

.wellness-hero__actions {
  display: flex;
  justify-content: center;
}

@media (min-width: 48rem) {
  .wellness-hero__banner-wrap {
    border-radius: var(--radius-lg);
  }
}

/* Nút chính thống nhất toàn trang */
.wellness-primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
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

.wellness-primary-btn__icon {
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

/* Các dải nội dung chính */
.wellness-band {
  border-top: var(--rule-hairline);
  padding-block: clamp(2.75rem, 5vw, 4.5rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.wellness-band--surface {
  background: var(--color-paper);
}

.wellness-band--blush {
  background: var(--color-paper-blush);
}

.wellness-band__inner {
  width: 100%;
  max-width: 64rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 3.5vw, 2.5rem);
}

.wellness-band__inner--flow1 {
  gap: 1.375rem;
}

.wellness-band__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  max-width: 48rem;
}

.wellness-band__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.8vw + 0.875rem, 2.375rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.wellness-icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.625rem;
  height: 2.625rem;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.wellness-icon-box--sm {
  width: 2.375rem;
  height: 2.375rem;
}

.wellness-icon-box--compact {
  width: 2.375rem;
  height: 2.375rem;
}

/* 2. Ba thẻ rào cản */
.wellness-challenges-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.125rem, 2.25vw, 1.5rem);
  align-items: stretch;
}

.wellness-challenges-grid--compact {
  gap: clamp(0.875rem, 1.75vw, 1.25rem);
}

.wellness-challenge-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  height: 100%;
  padding: clamp(1.375rem, 3vw, 1.875rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
}

.wellness-challenge-card--compact {
  gap: var(--space-xs);
  padding: 1.375rem;
}

.wellness-challenge-card__title {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 0.55vw + 1rem, 1.3125rem);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--color-ink);
}

.wellness-challenge-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

/* Hàng giới thiệu gọn Đến với Nắng Wellness (cùng nền, không hộp bao hay đường kẻ tách) */
.wellness-nang-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2.5vw, 1.75rem);
  align-items: center;
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.wellness-nang-row__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  min-width: 0;
}

.wellness-nang-row__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.1vw + 0.9rem, 1.5625rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 30;
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: var(--color-ink);
}

.wellness-nang-row__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.64;
  color: var(--color-ink-2);
  max-width: 54ch;
}

.wellness-nang-row__actions {
  margin-top: var(--space-2xs);
  display: flex;
}

.wellness-nang-row__media {
  margin: 0;
  order: -1;
  width: 100%;
  aspect-ratio: 16 / 10;
  max-height: 13.75rem;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-paper-2);
  border: var(--rule-hairline);
  box-shadow: var(--shadow-whisper);
}

.wellness-nang-row__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 42%;
}

/* 3. Cách Khánh Ly đồng hành */
.wellness-approach__panel {
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2.25rem);
}

.wellness-approach__intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.3vw + 0.93rem, 1.0625rem);
  line-height: 1.7;
  color: var(--color-ink-2);
  max-width: 60ch;
}

.wellness-approach__directions {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.wellness-approach__sublabel {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.wellness-directions-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.125rem, 2.25vw, 1.5rem);
  align-items: stretch;
}

.wellness-direction-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
  height: 100%;
  padding: clamp(1.375rem, 3vw, 1.875rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  min-width: 0;
}

.wellness-direction-card__top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  min-width: 0;
}

.wellness-direction-card__title {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 0.6vw + 0.98rem, 1.375rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  line-height: 1.28;
  letter-spacing: -0.015em;
  color: var(--color-ink);
}

.wellness-direction-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.topic-videos {
  margin-top: auto;
  padding-top: var(--space-sm);
  border-top: var(--rule-hairline);
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.topic-videos__label {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.topic-videos__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.topic-videos__item {
  min-width: 0;
}

.topic-video-link {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-2xs) var(--space-sm) var(--space-2xs) var(--space-2xs);
  border-radius: var(--radius-sm);
  background: var(--color-paper-blush);
  border: var(--rule-hairline);
  color: var(--color-ink);
  text-decoration: none;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out);
}

.topic-video-link__thumb {
  position: relative;
  display: block;
  width: 2.75rem;
  aspect-ratio: 3 / 4;
  border-radius: 0.375rem;
  overflow: hidden;
  background: var(--color-paper-3);
  flex-shrink: 0;
}

.topic-video-link__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 25%;
}

.topic-video-link__play {
  position: absolute;
  right: 0.25rem;
  bottom: 0.25rem;
  width: 1.125rem;
  height: 1.125rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.topic-video-link__play :deep(svg) {
  fill: currentColor;
  transform: translateX(0.5px);
}

.topic-video-link__title {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-ink);
  overflow-wrap: break-word;
  min-width: 0;
}

.topic-video-link__arrow {
  color: var(--color-muted);
  flex-shrink: 0;
  transition:
    color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

/* 4. Ba thẻ gói 7, 21 và 90 ngày */
.wellness-packages {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.wellness-packages-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
  align-items: stretch;
}

.package-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  height: 100%;
  padding: clamp(1.5rem, 3.25vw, 2rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  min-width: 0;
}

.package-card__duration {
  display: inline-flex;
  align-items: center;
  padding: 0.3125rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.3;
}

.package-card__title {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 0.5vw + 0.96rem, 1.375rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  line-height: 1.26;
  letter-spacing: -0.015em;
  color: var(--color-ink);
}

.package-card__details {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  width: 100%;
}

.package-card__summary,
.package-card__pending {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.package-card__meta-list {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  padding-top: var(--space-xs);
  border-top: var(--rule-hairline);
}

.package-card__meta-row {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.package-card__meta-row dt {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-muted);
}

.package-card__meta-row dd {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-ink);
}

.package-card__group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
}

.package-card__group-label {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-muted);
}

.package-card__bullets {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
}

.package-card__bullets li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-xs);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-ink);
}

.package-card__check {
  color: var(--color-brand-given);
  margin-top: 0.2rem;
}

.package-card__callout {
  margin: 0;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  background: var(--color-paper-blush);
  border: var(--rule-hairline);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.55;
  color: var(--color-ink-2);
}

.package-card__footer {
  margin-top: auto;
  padding-top: var(--space-md);
  width: 100%;
  display: flex;
}

.package-card__cta {
  width: 100%;
}

/* Link phụ cuối trang */
.wellness-footer-link-wrap {
  margin-top: var(--space-sm);
  display: flex;
  justify-content: center;
  width: 100%;
}

.wellness-secondary-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 44px;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-ink-2);
  text-decoration: none;
  border-bottom: 1.5px solid var(--color-accent);
  transition: color var(--dur-micro) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .wellness-primary-btn:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .wellness-primary-btn:hover .wellness-primary-btn__icon {
    transform: translateX(2px);
  }

  .wellness-hero__actions .wellness-primary-btn:hover .wellness-primary-btn__icon {
    transform: translateY(2px);
  }

  .wellness-secondary-link:hover {
    color: var(--color-ink);
  }

  .topic-video-link:hover {
    background: var(--color-paper-2);
    border-color: var(--color-accent);
  }

  .topic-video-link:hover .topic-video-link__arrow {
    color: var(--color-ink);
    transform: translateX(2px);
  }
}

.wellness-primary-btn:active {
  transform: translateY(0);
}

@media (min-width: 48rem) {
  .wellness-directions-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 52rem) {
  .wellness-nang-row {
    grid-template-columns: minmax(0, 1.25fr) minmax(16.5rem, 23rem);
    gap: clamp(1.5rem, 3vw, 2.5rem);
  }

  .wellness-nang-row__media {
    order: 0;
    height: 13.125rem;
    max-height: 13.125rem;
  }
}

@media (min-width: 56rem) {
  .wellness-challenges-grid,
  .wellness-packages-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
