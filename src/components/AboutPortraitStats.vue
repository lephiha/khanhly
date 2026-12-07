<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type Component } from 'vue'
import { ArrowUpRight, Award, Sparkles, Users } from 'lucide-vue-next'
import {
  ABOUT_SECTION,
  type AboutHighlightIcon,
  type AboutPortraitStatItem,
} from '../config/siteContent'
import { navigateApp } from '../composables/useAppRouter'

const props = withDefaults(
  defineProps<{
    animated?: boolean
  }>(),
  {
    animated: false,
  }
)

const STAT_ICON_MAP: Record<AboutHighlightIcon, Component> = {
  experience: Award,
  community: Users,
  stories: Sparkles,
}

const statsRef = ref<HTMLElement | null>(null)
const hasCountStarted = ref(!props.animated)
const statValues = ref<Record<AboutPortraitStatItem['id'], number>>({
  experience: props.animated ? 0 : 5,
  community: props.animated ? 0 : 5000,
  stories: props.animated ? 0 : 200,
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

function formatStatValue(stat: AboutPortraitStatItem): string {
  if (!props.animated) {
    return `${stat.useThousandsSeparator ? formatWithDotThousands(stat.targetValue) : stat.targetValue}${stat.prefixSuffixUnit}`
  }
  const current = statValues.value[stat.id] ?? 0
  const formatted = stat.useThousandsSeparator
    ? formatWithDotThousands(current)
    : String(Math.round(current))
  return `${formatted}${stat.prefixSuffixUnit}`
}

function setFinalStatValues() {
  for (const stat of ABOUT_SECTION.portraitStats) {
    statValues.value[stat.id] = stat.targetValue
  }
}

function startCountAnimation() {
  if (!props.animated || hasCountStarted.value) return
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

onMounted(() => {
  if (!props.animated) {
    setFinalStatValues()
    return
  }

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
  <ul
    ref="statsRef"
    class="about-stats"
    :aria-label="ABOUT_SECTION.portraitStatsLabel"
    data-about-portrait-stats="true"
  >
    <li
      v-for="stat in ABOUT_SECTION.portraitStats"
      :key="stat.id"
      class="about-stat-item"
    >
      <a
        v-if="stat.href"
        class="about-stat-box about-stat-box--link"
        :href="stat.href"
        :data-portrait-stat="stat.id"
        :data-about-highlight="stat.id"
        @click="navigateApp(stat.href, $event)"
      >
        <span class="about-stat-box__icon" aria-hidden="true">
          <component :is="STAT_ICON_MAP[stat.icon]" :size="16" :stroke-width="1.8" />
        </span>
        <span class="about-stat-box__text">
          <strong
            class="about-stat-box__value"
            :aria-label="`${stat.useThousandsSeparator ? formatWithDotThousands(stat.targetValue) : stat.targetValue}${stat.prefixSuffixUnit} ${stat.label}`"
          >
            {{ formatStatValue(stat) }}
          </strong>
          <span class="about-stat-box__label">{{ stat.label }}</span>
        </span>
        <ArrowUpRight class="about-stat-box__arrow" :size="14" :stroke-width="2" aria-hidden="true" />
      </a>

      <div
        v-else
        class="about-stat-box"
        :data-portrait-stat="stat.id"
        :data-about-highlight="stat.id"
      >
        <span class="about-stat-box__icon" aria-hidden="true">
          <component :is="STAT_ICON_MAP[stat.icon]" :size="16" :stroke-width="1.8" />
        </span>
        <span class="about-stat-box__text">
          <strong
            class="about-stat-box__value"
            :aria-label="`${stat.useThousandsSeparator ? formatWithDotThousands(stat.targetValue) : stat.targetValue}${stat.prefixSuffixUnit} ${stat.label}`"
          >
            {{ formatStatValue(stat) }}
          </strong>
          <span class="about-stat-box__label">{{ stat.label }}</span>
        </span>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.about-stats {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

.about-stat-item {
  min-width: 0;
  display: flex;
}

.about-stat-item:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.about-stat-box {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
  min-width: 0;
}

.about-stat-box--link {
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition:
    border-color var(--dur-micro) var(--ease-out),
    background-color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.about-stat-box--link:focus-visible {
  outline: 2.5px solid var(--color-brand-given);
  outline-offset: 2px;
  border-color: var(--color-brand-given);
}

.about-stat-box__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.about-stat-box__text {
  display: flex;
  flex-direction: column;
  gap: 0.0625rem;
  font-family: var(--font-body);
  font-size: 0.71875rem;
  line-height: 1.3;
  color: var(--color-ink-2);
  min-width: 0;
}

.about-stat-box__value {
  font-family: var(--font-display);
  font-size: 0.96875rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--color-ink);
  white-space: nowrap;
}

.about-stat-box__arrow {
  margin-left: auto;
  color: var(--color-brand-given);
  flex-shrink: 0;
  transition: transform var(--dur-micro) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .about-stat-box--link:hover {
    border-color: var(--color-brand-given);
    background: var(--color-powder-pink);
    transform: translateY(-1px);
  }

  .about-stat-box--link:hover .about-stat-box__arrow {
    transform: translate(1px, -1px);
  }
}

@media (min-width: 54rem) {
  .about-stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .about-stat-item:last-child:nth-child(odd) {
    grid-column: auto;
  }

  .about-stat-box {
    padding: 0.5625rem 0.625rem;
    gap: 0.375rem;
  }
}
</style>
