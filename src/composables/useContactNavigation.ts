import { computed, readonly, ref } from 'vue'
import {
  CONTACT_SECTION_COPY,
  isValidContactTopic,
  type ContactTopicId,
} from '../config/contactForm'

const selectedTopicIntent = ref<ContactTopicId | ''>('')
const selectedPackageIntent = ref<string>('')
const selectionRevision = ref(0)

// Trạng thái dùng chung cho modal liên hệ trên toàn website
const isContactModalOpen = ref(false)
const modalTopicIntent = ref<ContactTopicId | ''>('')
const modalPackageIntent = ref<string>('')
const modalMessagePrefill = ref<string>('')
const modalShowPreferredTime = ref(false)
const modalTitleOverride = ref<string>('')
const modalIntroOverride = ref<string>('')
const modalOpenRevision = ref(0)
let modalTriggerEl: HTMLElement | null = null

// Theo dõi các modal đang mở trên trang để tự động ẩn cụm liên hệ nổi
const openModalIds = ref<string[]>([])
const hasOpenModal = computed(() => openModalIds.value.length > 0)

export function setModalOpenState(modalId: string, open: boolean): void {
  const next = openModalIds.value.filter((id) => id !== modalId)
  if (open) {
    next.push(modalId)
  }
  openModalIds.value = next
}

export interface OpenContactModalOptions {
  topic?: ContactTopicId
  packageName?: string
  messagePrefill?: string
  showPreferredTime?: boolean
  modalTitle?: string
  modalIntro?: string
  event?: Event
  triggerEl?: HTMLElement | null
}

function shouldHandleTriggerEvent(event?: Event): boolean {
  if (!event) return true
  if (event.defaultPrevented) return false
  if (typeof MouseEvent !== 'undefined' && event instanceof MouseEvent) {
    if (event.button !== 0) return false
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
  }
  return true
}

export function openContactModal(options: OpenContactModalOptions = {}): void {
  if (typeof window === 'undefined') return
  if (!shouldHandleTriggerEvent(options.event)) return

  if (options.event) {
    options.event.preventDefault()
  }

  const eventTargetEl =
    options.event?.currentTarget instanceof HTMLElement
      ? options.event.currentTarget
      : options.event?.target instanceof HTMLElement
        ? options.event.target.closest<HTMLElement>('a, button, [tabindex]')
        : null

  modalTriggerEl =
    options.triggerEl ??
    eventTargetEl ??
    (document.activeElement instanceof HTMLElement ? document.activeElement : null)

  modalTopicIntent.value =
    options.topic && isValidContactTopic(options.topic) ? options.topic : ''
  modalPackageIntent.value = options.packageName?.trim() ?? ''
  modalMessagePrefill.value = options.messagePrefill?.trim() ?? ''
  modalShowPreferredTime.value = Boolean(options.showPreferredTime)
  modalTitleOverride.value = options.modalTitle?.trim() ?? ''
  modalIntroOverride.value = options.modalIntro?.trim() ?? ''
  modalOpenRevision.value += 1
  isContactModalOpen.value = true
  setModalOpenState('contact-modal', true)
}

export function consumeModalTriggerElement(): HTMLElement | null {
  const target = modalTriggerEl
  modalTriggerEl = null
  return target
}

export function closeContactModal(): void {
  isContactModalOpen.value = false
  setModalOpenState('contact-modal', false)
}

export function parseContactHash(hash: string): {
  isContactTarget: boolean
  topic: ContactTopicId | null
  packageName: string | null
} {
  if (!hash || !hash.startsWith('#')) {
    return { isContactTarget: false, topic: null, packageName: null }
  }

  const raw = hash.slice(1)
  const [sectionId, queryString = ''] = raw.split('?')
  if (sectionId !== CONTACT_SECTION_COPY.id) {
    return { isContactTarget: false, topic: null, packageName: null }
  }

  const params = new URLSearchParams(queryString)
  const topicParam = params.get('topic') ?? ''
  const packageParam = (params.get('package') ?? '').trim()
  return {
    isContactTarget: true,
    topic: isValidContactTopic(topicParam) ? topicParam : null,
    packageName: packageParam.length > 0 ? packageParam : null,
  }
}

export function buildContactHref(topic?: ContactTopicId, packageName?: string): string {
  const params = new URLSearchParams()
  if (topic) {
    params.set('topic', topic)
  }
  const cleanPackage = packageName?.trim()
  if (cleanPackage) {
    params.set('package', cleanPackage)
  }
  const query = params.toString()
  return query ? `#${CONTACT_SECTION_COPY.id}?${query}` : `#${CONTACT_SECTION_COPY.id}`
}

export function buildHomeContactHref(topic?: ContactTopicId, packageName?: string): string {
  return `/${buildContactHref(topic, packageName)}`
}

export function syncContactIntentFromLocation(): void {
  if (typeof window === 'undefined') return
  const parsed = parseContactHash(window.location.hash)
  if (!parsed.isContactTarget) return
  if (parsed.topic || parsed.packageName) {
    if (parsed.topic) {
      selectedTopicIntent.value = parsed.topic
    }
    selectedPackageIntent.value = parsed.packageName ?? ''
    selectionRevision.value += 1
  }
}

export function navigateToContact(
  topic?: ContactTopicId,
  event?: Event,
  packageName?: string
): void {
  if (typeof window === 'undefined') return

  if (event) {
    event.preventDefault()
  }

  // Khi nút truyền `topic` -> chọn sẵn chủ đề đó; khi không truyền `topic` -> để trống cho khách tự chọn
  selectedTopicIntent.value = topic ?? ''
  selectedPackageIntent.value = packageName?.trim() ?? ''
  selectionRevision.value += 1

  const targetHref = buildContactHref(topic, packageName)
  if (window.location.hash !== targetHref) {
    window.history.replaceState(null, '', targetHref)
  }

  const sectionEl = document.getElementById(CONTACT_SECTION_COPY.id)
  if (!sectionEl) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  sectionEl.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })

  sectionEl.focus({ preventScroll: true })
}

export function useContactNavigation() {
  return {
    selectedTopicIntent,
    selectedPackageIntent,
    selectionRevision,
    isContactModalOpen: readonly(isContactModalOpen),
    modalTopicIntent: readonly(modalTopicIntent),
    modalPackageIntent: readonly(modalPackageIntent),
    modalMessagePrefill: readonly(modalMessagePrefill),
    modalShowPreferredTime: readonly(modalShowPreferredTime),
    modalTitleOverride: readonly(modalTitleOverride),
    modalIntroOverride: readonly(modalIntroOverride),
    modalOpenRevision: readonly(modalOpenRevision),
    hasOpenModal,
    openContactModal,
    closeContactModal,
    setModalOpenState,
    navigateToContact,
    syncContactIntentFromLocation,
  }
}
