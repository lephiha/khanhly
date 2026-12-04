<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { MessageCircle, Phone, X } from 'lucide-vue-next'
import { CONTACT_DIRECT_INFO, FLOATING_CONTACT_COPY } from '../config/contactForm'
import { useContactNavigation } from '../composables/useContactNavigation'
import { useAppRouter } from '../composables/useAppRouter'

const { hasOpenModal } = useContactNavigation()
const { currentRoute } = useAppRouter()

const isExpanded = ref(false)
const dockRef = ref<HTMLElement | null>(null)
const toggleBtnRef = ref<HTMLButtonElement | null>(null)

function toggleExpanded() {
  isExpanded.value = !isExpanded.value
}

function collapseDock() {
  isExpanded.value = false
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!isExpanded.value || !dockRef.value) return
  if (!dockRef.value.contains(event.target as Node)) {
    collapseDock()
  }
}

function onDocumentKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isExpanded.value) {
    collapseDock()
    toggleBtnRef.value?.focus({ preventScroll: true })
  }
}

watch(hasOpenModal, (open) => {
  if (open) {
    collapseDock()
  }
})

watch(
  () => currentRoute.value,
  () => {
    collapseDock()
  }
)

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onDocumentKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onDocumentKeyDown)
})
</script>

<template>
  <aside
    v-if="!hasOpenModal"
    ref="dockRef"
    class="floating-dock"
    data-floating-contact="true"
    :aria-label="FLOATING_CONTACT_COPY.groupLabel"
  >
    <Transition name="dock-menu">
      <div
        v-if="isExpanded"
        id="floating-contact-shortcuts"
        class="floating-dock__menu"
        data-floating-shortcuts="true"
        role="group"
        :aria-label="FLOATING_CONTACT_COPY.groupLabel"
      >
        <a
          class="floating-dock__item"
          :href="CONTACT_DIRECT_INFO.zaloHref"
          target="_blank"
          rel="noopener noreferrer"
          data-floating-shortcut="zalo"
          @click="collapseDock"
        >
          <span class="floating-dock__item-label">{{ FLOATING_CONTACT_COPY.zaloLabel }}</span>
          <span class="floating-dock__item-icon" aria-hidden="true">
            <MessageCircle :size="18" :stroke-width="2" />
          </span>
        </a>

        <a
          class="floating-dock__item"
          :href="CONTACT_DIRECT_INFO.hotlineHref"
          data-floating-shortcut="call"
          @click="collapseDock"
        >
          <span class="floating-dock__item-label">{{ FLOATING_CONTACT_COPY.callLabel }}</span>
          <span class="floating-dock__item-icon" aria-hidden="true">
            <Phone :size="18" :stroke-width="2" />
          </span>
        </a>
      </div>
    </Transition>

    <button
      ref="toggleBtnRef"
      type="button"
      class="floating-dock__toggle"
      :class="{ 'is-expanded': isExpanded }"
      data-floating-toggle="true"
      :aria-expanded="isExpanded ? 'true' : 'false'"
      aria-controls="floating-contact-shortcuts"
      :aria-label="
        isExpanded
          ? FLOATING_CONTACT_COPY.toggleCloseLabel
          : FLOATING_CONTACT_COPY.toggleOpenLabel
      "
      @click="toggleExpanded"
    >
      <X v-if="isExpanded" :size="22" :stroke-width="2.1" aria-hidden="true" />
      <MessageCircle v-else :size="24" :stroke-width="2" aria-hidden="true" />
    </button>
  </aside>
</template>

<style scoped>
.floating-dock {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1.25rem, calc(env(safe-area-inset-bottom) + 0.875rem));
  z-index: var(--z-floating);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-sm);
  pointer-events: none;
}

.floating-dock__menu {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-xs);
  pointer-events: auto;
}

.floating-dock__item {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  min-height: 3rem;
  padding: var(--space-2xs) var(--space-2xs) var(--space-2xs) var(--space-md);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-card-border);
  background: var(--color-card-blush-white);
  color: var(--color-ink);
  box-shadow: var(--shadow-card), var(--edge-highlight);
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
    transform var(--dur-micro) var(--ease-out);
}

.floating-dock__item-label {
  padding-inline-end: var(--space-3xs);
}

.floating-dock__item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.375rem;
  height: 2.375rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
  flex-shrink: 0;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    color var(--dur-micro) var(--ease-out);
}

.floating-dock__toggle {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  box-shadow: var(--shadow-modal), var(--edge-highlight);
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.floating-dock__toggle.is-expanded {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: var(--color-paper);
}

@media (hover: hover) and (pointer: fine) {
  .floating-dock__item:hover {
    background: var(--color-paper-blush);
    border-color: var(--color-accent);
    transform: translateY(-1.5px);
  }

  .floating-dock__item:hover .floating-dock__item-icon {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: var(--color-accent-ink);
  }

  .floating-dock__toggle:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .floating-dock__toggle.is-expanded:hover {
    background: var(--color-ink-2);
    border-color: var(--color-ink-2);
  }
}

.floating-dock__item:active,
.floating-dock__toggle:active {
  transform: translateY(0);
}

.dock-menu-enter-active,
.dock-menu-leave-active {
  transition:
    opacity var(--dur-short) var(--ease-out),
    transform var(--dur-short) var(--ease-out);
}

.dock-menu-enter-from,
.dock-menu-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.96);
}

@media (min-width: 48rem) {
  .floating-dock {
    right: max(1.5rem, env(safe-area-inset-right));
    bottom: max(1.5rem, calc(env(safe-area-inset-bottom) + 1rem));
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-dock__item,
  .floating-dock__item-icon,
  .floating-dock__toggle,
  .dock-menu-enter-active,
  .dock-menu-leave-active {
    transition: none;
  }
}
</style>

