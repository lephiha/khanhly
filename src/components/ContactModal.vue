<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { CONTACT_MODAL_COPY } from '../config/contactForm'
import {
  closeContactModal,
  consumeModalTriggerElement,
  useContactNavigation,
} from '../composables/useContactNavigation'
import ContactForm from './ContactForm.vue'

const {
  isContactModalOpen,
  modalTopicIntent,
  modalPackageIntent,
  modalMessagePrefill,
  modalShowPreferredTime,
  modalTitleOverride,
  modalIntroOverride,
  modalOpenRevision,
} = useContactNavigation()

const dialogRef = ref<HTMLDialogElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const bodyRef = ref<HTMLElement | null>(null)
const closeBtnRef = ref<HTMLButtonElement | null>(null)

let savedScrollY = 0
let prevDocOverflow = ''
let prevDocPaddingRight = ''
let pointerDownOutside = false

function lockBackgroundScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  savedScrollY = window.scrollY
  const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
  prevDocOverflow = document.documentElement.style.overflow
  prevDocPaddingRight = document.documentElement.style.paddingRight
  document.documentElement.style.overflow = 'hidden'
  if (scrollbarWidth > 0) {
    document.documentElement.style.paddingRight = `${scrollbarWidth}px`
  }
}

function unlockBackgroundScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  document.documentElement.style.overflow = prevDocOverflow
  document.documentElement.style.paddingRight = prevDocPaddingRight
  if (Math.abs(window.scrollY - savedScrollY) > 1) {
    window.scrollTo({ top: savedScrollY, behavior: 'instant' })
  }
}

function getFocusableElements(): HTMLElement[] {
  if (!panelRef.value) return []
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',')

  return Array.from(panelRef.value.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  )
}

function requestClose() {
  if (!isContactModalOpen.value) return
  closeContactModal()
}

function handleDialogCancel(event: Event) {
  event.preventDefault()
  requestClose()
}

function handleBackdropPointerDown(event: PointerEvent) {
  if (!panelRef.value) {
    pointerDownOutside = false
    return
  }
  pointerDownOutside = !panelRef.value.contains(event.target as Node)
}

function handleBackdropClick(event: MouseEvent) {
  if (!panelRef.value) return
  const clickedOutside = !panelRef.value.contains(event.target as Node)
  if (pointerDownOutside && clickedOutside) {
    requestClose()
  }
  pointerDownOutside = false
}

function handleDialogKeydown(event: KeyboardEvent) {
  if (!isContactModalOpen.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    requestClose()
    return
  }
  if (event.key !== 'Tab') return

  const focusables = getFocusableElements()
  if (focusables.length === 0) return

  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!
  const active = document.activeElement as HTMLElement | null

  if (event.shiftKey) {
    if (!active || active === first || !panelRef.value?.contains(active)) {
      event.preventDefault()
      last.focus({ preventScroll: true })
    }
  } else if (!active || active === last || !panelRef.value?.contains(active)) {
    event.preventDefault()
    first.focus({ preventScroll: true })
  }
}

watch(isContactModalOpen, async (open) => {
  const dialogEl = dialogRef.value
  if (!dialogEl) return

  if (open) {
    lockBackgroundScroll()
    await nextTick()

    if (!dialogEl.open) {
      dialogEl.showModal()
    }
    if (bodyRef.value) {
      bodyRef.value.scrollTop = 0
    }

    await nextTick()
    closeBtnRef.value?.focus({ preventScroll: true })
    return
  }

  if (dialogEl.open) {
    dialogEl.close()
  }
  unlockBackgroundScroll()

  const triggerEl = consumeModalTriggerElement()
  if (triggerEl && triggerEl.isConnected) {
    await nextTick()
    triggerEl.focus({ preventScroll: true })
    if (Math.abs(window.scrollY - savedScrollY) > 1) {
      window.scrollTo({ top: savedScrollY, behavior: 'instant' })
    }
  }
})

onBeforeUnmount(() => {
  if (isContactModalOpen.value) {
    closeContactModal()
    unlockBackgroundScroll()
  }
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="contact-modal"
    data-contact-modal="true"
    aria-labelledby="contact-modal-title"
    aria-describedby="contact-modal-intro"
    @cancel="handleDialogCancel"
    @pointerdown="handleBackdropPointerDown"
    @click="handleBackdropClick"
    @keydown="handleDialogKeydown"
  >
    <div ref="panelRef" class="contact-modal__panel">
      <header class="contact-modal__header">
        <div class="contact-modal__heading-group">
          <span class="contact-modal__rule" aria-hidden="true"></span>
          <h2 id="contact-modal-title" class="contact-modal__title">
            {{ modalTitleOverride || CONTACT_MODAL_COPY.title }}
          </h2>
          <p id="contact-modal-intro" class="contact-modal__intro">
            {{ modalIntroOverride || CONTACT_MODAL_COPY.intro }}
          </p>
        </div>

        <button
          ref="closeBtnRef"
          type="button"
          class="contact-modal__close"
          data-contact-modal-close="true"
          :aria-label="CONTACT_MODAL_COPY.closeLabel"
          @click="requestClose"
        >
          <X :size="18" :stroke-width="2.1" aria-hidden="true" />
        </button>
      </header>

      <div ref="bodyRef" class="contact-modal__body">
        <ContactForm
          id-prefix="contact-modal"
          :topic-intent="modalTopicIntent"
          :package-intent="modalPackageIntent"
          :message-prefill="modalMessagePrefill"
          :show-preferred-time="modalShowPreferredTime"
          :intent-revision="modalOpenRevision"
          variant="embedded"
        />
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.contact-modal {
  position: fixed;
  inset: 0;
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: max(0.75rem, env(safe-area-inset-top)) max(0.75rem, env(safe-area-inset-right))
    max(0.75rem, env(safe-area-inset-bottom)) max(0.75rem, env(safe-area-inset-left));
  border: 0;
  background: transparent;
  overflow: hidden;
  overscroll-behavior: contain;
}

.contact-modal[open] {
  display: grid;
  place-items: center;
}

.contact-modal::backdrop {
  background: var(--color-modal-backdrop);
  backdrop-filter: blur(4px);
}

.contact-modal__panel {
  width: min(100%, 35rem);
  max-height: calc(100vh - 1.5rem);
  max-height: calc(100dvh - 1.5rem);
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-modal), var(--edge-highlight);
  overflow: hidden;
  animation: contact-modal-enter var(--dur-short) var(--ease-out) both;
}

.contact-modal__header {
  flex: 0 0 auto;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  padding: clamp(1.125rem, 3vw, 1.5rem) clamp(1.125rem, 3vw, 1.75rem) clamp(1rem, 2.5vw, 1.25rem);
  background: var(--color-paper-blush);
  border-bottom: var(--rule-hairline);
}

.contact-modal__heading-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  min-width: 0;
}

.contact-modal__rule {
  display: block;
  width: 2.25rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.contact-modal__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 1.5vw + 0.9rem, 1.75rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 30;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.contact-modal__intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.58;
  color: var(--color-ink-2);
  max-width: 46ch;
}

.contact-modal__close {
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-card-border);
  background: var(--color-surface-white);
  color: var(--color-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.contact-modal__body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: clamp(1.125rem, 3vw, 1.5rem) clamp(1.125rem, 3vw, 1.75rem) clamp(1.25rem, 3.5vw, 1.75rem);
}

@media (hover: hover) and (pointer: fine) {
  .contact-modal__close:hover {
    background: var(--color-paper-2);
    border-color: var(--color-accent);
    transform: scale(1.04);
  }
}

.contact-modal__close:active {
  transform: scale(0.98);
}

@media (min-width: 48rem) {
  .contact-modal {
    padding: var(--space-lg);
  }

  .contact-modal__panel {
    max-height: calc(100vh - 3rem);
    max-height: calc(100dvh - 3rem);
  }
}

@keyframes contact-modal-enter {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-modal__panel {
    animation: none;
  }

  .contact-modal__close {
    transition: none;
  }
}
</style>

