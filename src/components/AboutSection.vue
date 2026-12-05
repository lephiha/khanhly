<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, type Component } from 'vue'
import {
  ArrowRight,
  Briefcase,
  Compass,
  GraduationCap,
  Presentation,
} from 'lucide-vue-next'
import {
  ABOUT_SECTION,
  type AboutBadgeIcon,
  type AboutPortraitStatItem,
} from '../config/siteContent'
import { navigateApp } from '../composables/useAppRouter'
import InfinitePhotoMarquee, { type MarqueePhotoItem } from './InfinitePhotoMarquee.vue'

const BADGE_ICON_MAP: Record<AboutBadgeIcon, Component> = {
  entrepreneur: Briefcase,
  pharmacist: GraduationCap,
  advisor: Compass,
  trainer: Presentation,
}

const statsRef = ref<HTMLElement | null>(null)
const hasCountStarted = ref(false)
const statValues = ref<Record<AboutPortraitStatItem['id'], number>>({
  experience: 0,
  community: 0,
})

let metricsObserver: IntersectionObserver | null = null
let countRafId: number | null = null
let reducedMotionMql: MediaQueryList | null = null

const COUNT_DURATION_MS = 1150

function formatWithDotThousands(num: number): string {
  return Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function formatStatNumber(stat: AboutPortraitStatItem): string {
  const current = statValues.value[stat.id] ?? 0
  return stat.useThousandsSeparator
    ? formatWithDotThousands(current)
    : String(Math.round(current))
}

function setFinalStatValues() {
  for (const stat of ABOUT_SECTION.portraitStats) {
    statValues.value[stat.id] = stat.targetValue
  }
}

function startCountAnimation() {
  if (hasCountStarted.value) return
  hasCountStarted.value = true

  if (reducedMotionMql?.matches) {
    setFinalStatValues()
    return
  }

  const startTs = performance.now()
  const step = (now: number) => {
    const progress = Math.min((now - startTs) / COUNT_DURATION_MS, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    for (const stat of ABOUT_SECTION.portraitStats) {
      statValues.value[stat.id] = stat.targetValue * eased
    }

    if (progress < 1) {
      countRafId = window.requestAnimationFrame(step)
    } else {
      setFinalStatValues()
      countRafId = null
    }
  }

  countRafId = window.requestAnimationFrame(step)
}

function onReducedMotionChange(event: MediaQueryListEvent) {
  if (event.matches) {
    if (countRafId !== null) {
      window.cancelAnimationFrame(countRafId)
      countRafId = null
    }
    hasCountStarted.value = true
    setFinalStatValues()
  }
}

const visibleAchievements = computed<MarqueePhotoItem[]>(() =>
  ABOUT_SECTION.achievements
    .filter((item) => typeof item.imageSrc === 'string' && item.imageSrc.trim().length > 0)
    .map((item) => ({
      id: item.id,
      title: item.title,
      imageSrc: item.imageSrc!,
      imageAlt: item.imageAlt,
      imageWidth: item.imageWidth ?? 800,
      imageHeight: item.imageHeight ?? 750,
      imageObjectPosition: item.imageObjectPosition,
    }))
)

onMounted(() => {
  reducedMotionMql = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotionMql.addEventListener('change', onReducedMotionChange)

  if (reducedMotionMql.matches) {
    hasCountStarted.value = true
    setFinalStatValues()
    return
  }

  if (typeof IntersectionObserver === 'undefined' || !statsRef.value) {
    startCountAnimation()
    return
  }

  metricsObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (entry && entry.isIntersecting) {
        metricsObserver?.disconnect()
        metricsObserver = null
        startCountAnimation()
      }
    },
    { threshold: 0.25 }
  )
  metricsObserver.observe(statsRef.value)
})

onBeforeUnmount(() => {
  metricsObserver?.disconnect()
  if (countRafId !== null) {
    window.cancelAnimationFrame(countRafId)
  }
  reducedMotionMql?.removeEventListener('change', onReducedMotionChange)
})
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

          <ul
            ref="statsRef"
            class="about-portrait-stats"
            :aria-label="ABOUT_SECTION.portraitStatsLabel"
            data-about-portrait-stats="true"
          >
            <li
              v-for="stat in ABOUT_SECTION.portraitStats"
              :key="stat.id"
              class="portrait-stat"
              :data-portrait-stat="stat.id"
            >
              <strong class="portrait-stat__value" :aria-label="`${stat.targetValue}${stat.prefixSuffixUnit} ${stat.label}`">
                <template v-if="stat.id === 'community'">
                  <span class="portrait-stat__num portrait-stat__num--comm">{{
                    `${formatStatNumber(stat)}${stat.prefixSuffixUnit}`
                  }}</span>
                </template>
                <template v-else>
                  <span class="portrait-stat__num portrait-stat__num--exp">{{
                    formatStatNumber(stat)
                  }}</span><span class="portrait-stat__unit">{{ stat.prefixSuffixUnit }}</span>
                </template>
              </strong>
              <span class="portrait-stat__label">{{ stat.label }}</span>
            </li>
          </ul>
        </div>

        <!-- Cột phải: nhãn nhỏ, tiêu đề chính, giới thiệu ngắn, 4 badge và nút Chi tiết về tôi -->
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
              <template v-if="paragraph.segments && paragraph.segments.length > 0">
                <template v-for="(segment, idx) in paragraph.segments" :key="`${paragraph.id}-${idx}`">
                  <strong v-if="segment.strong" class="about-band__lead">{{ segment.text }}</strong>
                  <template v-else>{{ segment.text }}</template>
                </template>
              </template>
              <template v-else>
                <strong v-if="paragraph.leadStrong" class="about-band__lead">{{
                  paragraph.leadStrong
                }}</strong>{{ paragraph.text }}
              </template>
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

/* Hai ô số liệu đặt sát mép dưới ảnh chân dung (cách ~7px) */
.about-portrait-stats {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.4375rem;
  align-items: stretch;
}

.portrait-stat {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.125rem;
  padding: 0.5625rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--edge-highlight);
  min-width: 0;
}

.portrait-stat__value {
  display: inline-flex;
  align-items: baseline;
  max-width: 100%;
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.7vw + 0.84rem, 1.25rem);
  font-weight: 600;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-brand-given);
  white-space: nowrap;
}

.portrait-stat__num {
  display: inline-block;
  font-variant-numeric: tabular-nums;
}

/* Giữ chiều rộng chữ số ổn định khi đếm lên từ 0 để chữ bên cạnh không bị giật */
.portrait-stat__num--exp {
  min-width: 1.05ch;
}

.portrait-stat__num--comm {
  min-width: 5.5ch;
}

.portrait-stat__unit {
  white-space: pre;
}

.portrait-stat__label {
  font-family: var(--font-body);
  font-size: clamp(0.71875rem, 0.2vw + 0.68rem, 0.78125rem);
  font-weight: 500;
  line-height: 1.35;
  color: var(--color-ink);
  overflow-wrap: break-word;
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

.about-band__story {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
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
  gap: 0.375rem;
  padding: 0.4375rem 0.78125rem;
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
    grid-template-columns: minmax(19rem, 22.5rem) minmax(0, 1fr);
    gap: clamp(2.25rem, 4vw, 3.5rem);
    align-items: center;
  }

  .about-band__left {
    max-width: none;
  }

  .about-band__badges {
    flex-wrap: nowrap;
  }

  .about-band__actions {
    align-self: flex-end;
  }
}
</style>
