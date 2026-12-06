<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type Component } from 'vue'
import { Award, Users } from 'lucide-vue-next'
import {
  ABOUT_SECTION,
  type AboutHighlightIcon,
  type AboutPortraitStatItem,
} from '../config/siteContent'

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
}

const statsRef = ref<HTMLElement | null>(null)
const hasCountStarted = ref(!props.animated)
const statValues = ref<Record<AboutPortraitStatItem['id'], number>>({
  experience: props.animated ? 0 : 5,
  community: props.animated ? 0 : 5000,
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
  if (!props.animated || hasCountStarted.value === false) {
    if (!props.animated) {
      return `${stat.useThousandsSeparator ? formatWithDotThousands(stat.targetValue) : stat.targetValue}${stat.prefixSuffixUnit}`
    }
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
      class="about-stat-box"
      :data-portrait-stat="stat.id"
      :data-about-highlight="stat.id"
    >
      <span class="about-stat-box__icon" aria-hidden="true">
        <component :is="STAT_ICON_MAP[stat.icon]" :size="18" :stroke-width="1.8" />
      </span>
      <span class="about-stat-box__text">
        <strong
          class="about-stat-box__value"
          :aria-label="`${stat.useThousandsSeparator ? formatWithDotThousands(stat.targetValue) : stat.targetValue}${stat.prefixSuffixUnit} ${stat.label}`"
        >
          {{ formatStatValue(stat) }}
        </strong>
        {{ ' ' }}
        <span class="about-stat-box__label">{{ stat.label }}</span>
      </span>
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
  gap: var(--space-xs);
}

.about-stat-box {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 0.6875rem 0.875rem;
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
  min-width: 0;
}

.about-stat-box__icon {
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

.about-stat-box__text {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.35;
  color: var(--color-ink-2);
  min-width: 0;
}

.about-stat-box__value {
  font-family: var(--font-display);
  font-size: var(--text-base);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--color-ink);
  white-space: nowrap;
}
</style>

