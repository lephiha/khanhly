<script setup lang="ts">
import { FEATURED_EVENTS, FEATURED_EVENTS_SECTION } from '../config/siteContent'
import InfinitePhotoMarquee from './InfinitePhotoMarquee.vue'
</script>

<template>
  <section
    :id="FEATURED_EVENTS_SECTION.id"
    class="featured-events"
    aria-labelledby="featured-events-heading"
  >
    <div class="container featured-events__inner">
      <div class="featured-events__stage">
        <header class="featured-events__head">
          <h2 id="featured-events-heading" class="featured-events__title">
            {{ FEATURED_EVENTS_SECTION.heading }}
          </h2>
        </header>

        <InfinitePhotoMarquee
          :items="FEATURED_EVENTS"
          region-label="Dải ảnh sự kiện nổi bật"
          :placeholder-badge="FEATURED_EVENTS_SECTION.placeholderBadge"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.featured-events {
  background: var(--color-surface-white);
  border-top: var(--rule-hairline);
  padding-block: clamp(2.75rem, 4.5vw, 3.75rem) clamp(3.5rem, 5.5vw, 4.75rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.featured-events__stage {
  width: 100%;
  max-width: 62.5rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2rem);
}

.featured-events__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.featured-events__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.65vw + 0.875rem, 2.375rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  overflow-wrap: anywhere;
  min-width: 0;
}
</style>
