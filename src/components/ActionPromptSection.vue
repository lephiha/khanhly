<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowRight, Compass, HeartPulse } from 'lucide-vue-next'
import { ACTION_PROMPT_SECTION, type ActionPromptCardIcon } from '../config/siteContent'
import { navigateApp } from '../composables/useAppRouter'
import { openContactModal } from '../composables/useContactNavigation'

const CARD_ICON_MAP: Record<ActionPromptCardIcon, Component> = {
  health: HeartPulse,
  wealth: Compass,
}
</script>

<template>
  <section
    :id="ACTION_PROMPT_SECTION.id"
    class="action-prompt"
    aria-labelledby="action-prompt-heading"
  >
    <div class="container action-prompt__inner">
      <header class="action-prompt__head">
        <span class="action-prompt__rule" aria-hidden="true"></span>
        <h2 id="action-prompt-heading" class="action-prompt__title">
          {{ ACTION_PROMPT_SECTION.heading }}
        </h2>
      </header>

      <div class="action-prompt__grid">
        <article
          v-for="card in ACTION_PROMPT_SECTION.cards"
          :key="card.id"
          class="prompt-card"
          :data-prompt-card="card.id"
        >
          <span class="prompt-card__icon-box" aria-hidden="true">
            <component
              :is="CARD_ICON_MAP[card.icon]"
              class="prompt-card__icon"
              :size="20"
              :stroke-width="1.75"
            />
          </span>

          <h3 class="prompt-card__title">{{ card.title }}</h3>
          <p class="prompt-card__desc">{{ card.description }}</p>

          <div class="prompt-card__footer">
            <a
              class="prompt-card__btn"
              :href="card.href"
              :data-action-prompt="card.id"
              @click="navigateApp(card.href, $event)"
            >
              <span>{{ card.ctaLabel }}</span>
              <span class="prompt-card__btn-icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </a>
          </div>
        </article>
      </div>

      <div class="action-prompt__contact-wrap">
        <a
          class="action-prompt__contact"
          :href="ACTION_PROMPT_SECTION.contactAction.href"
          data-action-prompt="contact"
          @click="openContactModal({ event: $event })"
        >
          <span>{{ ACTION_PROMPT_SECTION.contactAction.label }}</span>
          <ArrowRight :size="15" :stroke-width="2" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.action-prompt {
  background: var(--color-paper-blush);
  border-top: var(--rule-hairline);
  padding-block: clamp(2.75rem, 5vw, 4.25rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.action-prompt__inner {
  width: 100%;
  max-width: 62.5rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(1.75rem, 3.5vw, 2.5rem);
}

.action-prompt__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-sm);
  max-width: 44rem;
}

.action-prompt__rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.action-prompt__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.65vw + 0.875rem, 2.25rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
  overflow-wrap: break-word;
}

.action-prompt__grid {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 1.75rem);
  align-items: stretch;
}

.prompt-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: var(--space-sm);
  height: 100%;
  padding: clamp(1.5rem, 3.5vw, 2.25rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  min-width: 0;
}

.prompt-card__icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-bottom: var(--space-3xs);
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  flex-shrink: 0;
}

.prompt-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 0.9vw + 0.98rem, 1.5625rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  line-height: 1.26;
  letter-spacing: -0.015em;
  color: var(--color-ink);
}

.prompt-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 0.22vw + 0.9rem, 1.03125rem);
  line-height: 1.68;
  color: var(--color-ink-2);
  overflow-wrap: break-word;
}

.prompt-card__footer {
  margin-top: auto;
  padding-top: var(--space-md);
  width: 100%;
  display: flex;
  align-items: center;
}

.prompt-card__btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  width: 100%;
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

.prompt-card__btn-icon {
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

.action-prompt__contact-wrap {
  display: flex;
  justify-content: center;
  width: 100%;
}

.action-prompt__contact {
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
  .prompt-card__btn:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .prompt-card__btn:hover .prompt-card__btn-icon {
    transform: translateX(2px);
  }

  .action-prompt__contact:hover {
    color: var(--color-ink);
  }
}

.prompt-card__btn:active {
  transform: translateY(0);
}

@media (min-width: 26rem) {
  .prompt-card__btn {
    width: auto;
    justify-content: center;
  }
}

@media (min-width: 48rem) {
  .action-prompt__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
