<script setup lang="ts">
export interface InspireWellnessArticleCardItem {
  id: string
  /** Chỉ điền khi đoạn nội dung đã có tiêu đề sẵn (không tự đặt thêm tiêu đề mới) */
  title?: string
  text: string
  isQuote?: boolean
}

defineProps<{
  headingId: string
  heading: string
  items: readonly InspireWellnessArticleCardItem[]
  listLabel?: string
}>()
</script>

<template>
  <section class="iw-card-group" :aria-labelledby="headingId">
    <h2 :id="headingId" class="iw-card-group__heading">
      <span class="iw-card-group__bar" aria-hidden="true"></span>
      <span>{{ heading }}</span>
    </h2>

    <ul class="iw-card-group__list" :aria-label="listLabel ?? heading">
      <li
        v-for="item in items"
        :key="item.id"
        class="iw-card-group__card"
        :class="{ 'iw-card-group__card--quote': item.isQuote }"
        :data-article-card="item.id"
      >
        <h3 v-if="item.title" class="iw-card-group__card-title">{{ item.title }}</h3>
        <blockquote v-if="item.isQuote" class="iw-card-group__card-text">
          {{ item.text }}
        </blockquote>
        <p v-else class="iw-card-group__card-text">
          {{ item.text }}
        </p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.iw-card-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
  padding-top: var(--space-lg);
  border-top: var(--rule-hairline);
  min-width: 0;
}

.iw-card-group__heading {
  margin: 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-size: clamp(1.3125rem, 1.1vw + 0.95rem, 1.75rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 30;
  line-height: 1.26;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.iw-card-group__bar {
  display: block;
  width: 0.21875rem;
  height: 1.15em;
  margin-top: 0.1em;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  flex-shrink: 0;
}

.iw-card-group__list {
  list-style: none;
  margin: var(--space-2xs) 0 0;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.iw-card-group__card {
  width: 100%;
  padding: clamp(1.125rem, 2.2vw, 1.5rem) clamp(1.25rem, 2.6vw, 1.75rem);
  border-radius: var(--radius-md);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  min-width: 0;
}

.iw-card-group__card--quote {
  border-left: 3px solid var(--color-accent);
}

.iw-card-group__card-title {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(1.03125rem, 0.35vw + 0.94rem, 1.125rem);
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
  color: var(--color-brand-given);
}

.iw-card-group__card-text {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.68;
  color: var(--color-ink-2);
  max-width: 60ch;
}
</style>

