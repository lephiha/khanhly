<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Info,
  MapPin,
  X,
} from 'lucide-vue-next'
import {
  NANG_BOOKING_PAGE_CONTENT,
  NANG_BOOKING_TIMEZONE,
  NANG_BOOKING_ZALO_HREF,
  buildNangBookingZaloMessage,
  type NangBookingSlotOption,
} from '../config/nangWellness'
import { setModalOpenState } from '../composables/useContactNavigation'

withDefaults(
  defineProps<{
    headingId?: string
    showLocationBar?: boolean
  }>(),
  {
    headingId: 'booking-picker-heading',
    showLocationBar: true,
  }
)

const COPY = NANG_BOOKING_PAGE_CONTENT
const MODAL_ID = 'nang-booking-modal'

interface DateChoiceItem {
  isoKey: string
  dayLabel: string
  shortDate: string
  fullDateLabel: string
  isToday: boolean
}

const WEEKDAY_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] as const
const WEEKDAY_FULL = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'] as const
const DAY_MS = 86_400_000

const pad2 = (n: number) => String(n).padStart(2, '0')

function getZonedNow(date: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: NANG_BOOKING_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? '0')
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    minutes: (get('hour') % 24) * 60 + get('minute'),
  }
}

function buildDateChoices(now: Date, count: number): DateChoiceItem[] {
  const zoned = getZonedNow(now)
  const baseUtc = Date.UTC(zoned.year, zoned.month - 1, zoned.day)
  const list: DateChoiceItem[] = []
  for (let offset = 0; offset < count; offset += 1) {
    const d = new Date(baseUtc + offset * DAY_MS)
    const dd = pad2(d.getUTCDate())
    const mm = pad2(d.getUTCMonth() + 1)
    const yyyy = d.getUTCFullYear()
    const dow = d.getUTCDay()
    const special =
      offset === 0 ? COPY.dateSection.todayLabel : offset === 1 ? COPY.dateSection.tomorrowLabel : ''
    list.push({
      isoKey: `${yyyy}-${mm}-${dd}`,
      dayLabel: special || WEEKDAY_SHORT[dow]!,
      shortDate: `${dd}/${mm}`,
      fullDateLabel: `${special || WEEKDAY_FULL[dow]!}, ${dd}/${mm}/${yyyy}`,
      isToday: offset === 0,
    })
  }
  return list
}

const nowTick = ref(new Date())
let clockTimer: number | null = null

const dateChoices = computed(() => buildDateChoices(nowTick.value, COPY.daysCount))
const nowMinutes = computed(() => getZonedNow(nowTick.value).minutes)
const location = COPY.locations[0]!

const selectedDateIso = ref(dateChoices.value[0]!.isoKey)

watch(dateChoices, (list) => {
  if (!list.some((d) => d.isoKey === selectedDateIso.value)) {
    selectedDateIso.value = list[0]!.isoKey
  }
})

const selectedDate = computed(
  () => dateChoices.value.find((d) => d.isoKey === selectedDateIso.value) ?? dateChoices.value[0]!
)

function findDate(iso: string): DateChoiceItem | undefined {
  return dateChoices.value.find((d) => d.isoKey === iso)
}

function isSlotStarted(slot: NangBookingSlotOption, dateIso: string): boolean {
  const date = findDate(dateIso)
  if (!date?.isToday) return false
  return slot.minutesFromMidnight <= nowMinutes.value
}

const availableSlotCount = computed(
  () => COPY.timeSlots.filter((s) => !isSlotStarted(s, selectedDateIso.value)).length
)

type FieldKey = 'time' | 'name' | 'contact'

const isModalOpen = ref(false)
const dialogRef = ref<HTMLDialogElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const bodyRef = ref<HTMLElement | null>(null)
const nameInputRef = ref<HTMLInputElement | null>(null)
const contactInputRef = ref<HTMLInputElement | null>(null)
const timeSelectRef = ref<HTMLSelectElement | null>(null)
const manualBoxRef = ref<HTMLTextAreaElement | null>(null)
let triggerEl: HTMLElement | null = null
let prevDocOverflow = ''
let pointerDownOutside = false

const form = reactive({
  dateIso: '',
  timeId: '',
  name: '',
  contact: '',
  notes: '',
})
const touched = reactive<Record<FieldKey, boolean>>({ time: false, name: false, contact: false })
const errors = reactive<Record<FieldKey, string>>({ time: '', name: '', contact: '' })
const zaloState = ref<{ kind: 'copied' | 'manual'; composedText: string } | null>(null)

const modalDate = computed(() => findDate(form.dateIso) ?? dateChoices.value[0]!)
const modalSlot = computed(() => COPY.timeSlots.find((s) => s.id === form.timeId) ?? null)

function isValidContactValue(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false
  if (/^[\d\s().+-]+$/.test(trimmed)) {
    const digits = trimmed.replace(/\D/g, '')
    return digits.length >= 9 && digits.length <= 15
  }
  return trimmed.replace(/\s+/g, '').length >= 3
}

function validateField(field: FieldKey): string {
  if (field === 'time') {
    const slot = modalSlot.value
    return slot && !isSlotStarted(slot, form.dateIso) ? '' : COPY.modal.errors.timeRequired
  }
  if (field === 'name') {
    return form.name.trim() ? '' : COPY.modal.errors.nameRequired
  }
  const val = form.contact.trim()
  if (!val) return COPY.modal.errors.contactRequired
  return isValidContactValue(val) ? '' : COPY.modal.errors.contactInvalid
}

function handleBlur(field: FieldKey) {
  touched[field] = true
  errors[field] = validateField(field)
}

function handleInput(field: FieldKey | 'notes') {
  zaloState.value = null
  if (field !== 'notes' && touched[field]) {
    errors[field] = validateField(field)
  }
}

function handleModalDateChange() {
  zaloState.value = null
  if (modalSlot.value && isSlotStarted(modalSlot.value, form.dateIso)) {
    form.timeId = ''
    touched.time = true
  }
  if (touched.time) errors.time = validateField('time')
  selectedDateIso.value = form.dateIso
}

function openBookingModal(slot: NangBookingSlotOption, event: MouseEvent) {
  if (isSlotStarted(slot, selectedDateIso.value)) return
  triggerEl = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  form.dateIso = selectedDateIso.value
  form.timeId = slot.id
  zaloState.value = null
  touched.time = false
  touched.name = false
  touched.contact = false
  errors.time = ''
  errors.name = ''
  errors.contact = ''
  isModalOpen.value = true
}

function closeBookingModal() {
  isModalOpen.value = false
}

watch(isModalOpen, async (open) => {
  const dialogEl = dialogRef.value
  if (!dialogEl) return
  setModalOpenState(MODAL_ID, open)

  if (open) {
    prevDocOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    if (!dialogEl.open) dialogEl.showModal()
    if (bodyRef.value) bodyRef.value.scrollTop = 0
    await nextTick()
    nameInputRef.value?.focus({ preventScroll: true })
    return
  }

  if (dialogEl.open) dialogEl.close()
  document.documentElement.style.overflow = prevDocOverflow
  if (triggerEl?.isConnected) {
    triggerEl.focus({ preventScroll: true })
  }
  triggerEl = null
})

function handleDialogCancel(event: Event) {
  event.preventDefault()
  closeBookingModal()
}

function handleBackdropPointerDown(event: PointerEvent) {
  pointerDownOutside = Boolean(panelRef.value && !panelRef.value.contains(event.target as Node))
}

function handleBackdropClick(event: MouseEvent) {
  const outside = Boolean(panelRef.value && !panelRef.value.contains(event.target as Node))
  if (pointerDownOutside && outside) closeBookingModal()
  pointerDownOutside = false
}

async function tryCopyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      return false
    }
  }
  return false
}

function selectManualText() {
  manualBoxRef.value?.focus()
  manualBoxRef.value?.select()
}

async function handleCopyRetry() {
  if (!zaloState.value) return
  const ok = await tryCopyText(zaloState.value.composedText)
  if (ok) {
    zaloState.value = { kind: 'copied', composedText: zaloState.value.composedText }
  } else {
    selectManualText()
  }
}

async function handleSubmit() {
  zaloState.value = null
  const fields: FieldKey[] = ['time', 'name', 'contact']
  let firstInvalid: FieldKey | null = null
  for (const field of fields) {
    touched[field] = true
    errors[field] = validateField(field)
    if (errors[field] && !firstInvalid) firstInvalid = field
  }
  if (firstInvalid) {
    const map: Record<FieldKey, HTMLElement | null> = {
      time: timeSelectRef.value,
      name: nameInputRef.value,
      contact: contactInputRef.value,
    }
    map[firstInvalid]?.focus()
    return
  }

  const composedText = buildNangBookingZaloMessage({
    dateSummary: modalDate.value.fullDateLabel,
    timeSummary: modalSlot.value!.label,
    name: form.name,
    contact: form.contact,
    notes: form.notes,
  })

  const copied = await tryCopyText(composedText)
  if (copied) {
    zaloState.value = { kind: 'copied', composedText }
    window.open(NANG_BOOKING_ZALO_HREF, '_blank', 'noopener,noreferrer')
  } else {
    zaloState.value = { kind: 'manual', composedText }
  }

  await nextTick()
  const statusEl = bodyRef.value?.querySelector<HTMLElement>('[data-booking-zalo-state]')
  statusEl?.scrollIntoView({ block: 'nearest' })
}

onMounted(() => {
  clockTimer = window.setInterval(() => {
    nowTick.value = new Date()
  }, 30_000)
})

onBeforeUnmount(() => {
  if (clockTimer !== null) window.clearInterval(clockTimer)
  if (isModalOpen.value) {
    setModalOpenState(MODAL_ID, false)
    document.documentElement.style.overflow = prevDocOverflow
  }
})
</script>

<template>
  <div class="booking-scheduler">
    <div v-if="showLocationBar" class="booking-location-bar" data-booking-location="confirmed">
      <span class="booking-location-bar__icon" aria-hidden="true">
        <MapPin :size="17" :stroke-width="1.9" />
      </span>
      <div class="booking-location-bar__body">
        <strong class="booking-location-bar__name">{{ location.name }}</strong>
        <span class="booking-location-bar__addr">{{ location.address }}</span>
      </div>
      <a
        class="booking-location-bar__dir"
        :href="location.mapsUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Chỉ đường</span>
        <ArrowUpRight :size="13" :stroke-width="2" aria-hidden="true" />
      </a>
    </div>

    <div class="booking-card" data-booking-picker="true">
      <div class="booking-card__head">
        <CalendarDays class="booking-card__icon" :size="19" :stroke-width="1.9" aria-hidden="true" />
        <h2 :id="headingId" class="booking-card__title">
          {{ COPY.dateSection.heading }}
        </h2>
      </div>
      <p class="booking-card__note">{{ COPY.dateSection.requestModeNote }}</p>

      <!-- Dải ngày cuộn ngang -->
      <div
        class="booking-date-strip"
        role="listbox"
        aria-label="Chọn ngày ghé Nắng Wellness"
        data-booking-dates="true"
      >
        <button
          v-for="choice in dateChoices"
          :key="choice.isoKey"
          type="button"
          role="option"
          :aria-selected="selectedDateIso === choice.isoKey ? 'true' : 'false'"
          class="booking-date-pill"
          :class="{ 'is-selected': selectedDateIso === choice.isoKey }"
          :data-booking-date="choice.isoKey"
          @click="selectedDateIso = choice.isoKey"
        >
          <span class="booking-date-pill__day">{{ choice.dayLabel }}</span>
          <span class="booking-date-pill__date">{{ choice.shortDate }}</span>
        </button>
      </div>

      <!-- Danh sách khung giờ -->
      <div class="booking-slots" data-booking-slots="true">
        <div class="booking-slots__top">
          <span class="booking-slots__label">
            <Clock :size="15" :stroke-width="1.9" aria-hidden="true" />
            <span>Giờ mong muốn</span>
          </span>
          <span class="booking-slots__date" data-booking-selected-date="true">
            {{ selectedDate.fullDateLabel }}
          </span>
        </div>

        <div class="booking-slots__grid">
          <button
            v-for="slot in COPY.timeSlots"
            :key="slot.id"
            type="button"
            class="booking-slot-btn"
            :class="{ 'is-past': isSlotStarted(slot, selectedDateIso) }"
            :disabled="isSlotStarted(slot, selectedDateIso)"
            :aria-label="
              isSlotStarted(slot, selectedDateIso)
                ? `${slot.label} — ${COPY.dateSection.pastSlotLabel}`
                : `Đặt lịch lúc ${slot.label}, ${selectedDate.fullDateLabel}`
            "
            :data-booking-slot="slot.id"
            @click="openBookingModal(slot, $event)"
          >
            <span class="booking-slot-btn__time">{{ slot.label }}</span>
            <span v-if="isSlotStarted(slot, selectedDateIso)" class="booking-slot-btn__state">
              {{ COPY.dateSection.pastSlotLabel }}
            </span>
          </button>
        </div>

        <p v-if="availableSlotCount === 0" class="booking-slots__empty">
          Các khung giờ hôm nay đã qua. Bạn chọn ngày khác trên dải ngày phía trên nhé.
        </p>
      </div>
    </div>

    <!-- Modal Đặt lịch trải nghiệm -->
    <dialog
      ref="dialogRef"
      class="booking-modal"
      data-booking-modal="true"
      aria-labelledby="booking-modal-title"
      aria-describedby="booking-modal-note"
      @cancel="handleDialogCancel"
      @pointerdown="handleBackdropPointerDown"
      @click="handleBackdropClick"
    >
      <div ref="panelRef" class="booking-modal__panel">
        <header class="booking-modal__header">
          <div class="booking-modal__heading">
            <span class="booking-modal__rule" aria-hidden="true"></span>
            <h2 id="booking-modal-title" class="booking-modal__title">{{ COPY.modal.title }}</h2>
            <p class="booking-modal__location">{{ location.name }}</p>
          </div>
          <button
            type="button"
            class="booking-modal__close"
            data-booking-modal-close="true"
            :aria-label="COPY.modal.closeLabel"
            @click="closeBookingModal"
          >
            <X :size="18" :stroke-width="2.1" aria-hidden="true" />
          </button>
        </header>

        <div ref="bodyRef" class="booking-modal__body">
          <form class="booking-form" novalidate @submit.prevent="handleSubmit">
            <div class="booking-form__row">
              <div class="booking-field">
                <label class="booking-field__label" for="booking-modal-date">
                  {{ COPY.modal.dateLabel }}
                </label>
                <div class="booking-select-wrap">
                  <select
                    id="booking-modal-date"
                    v-model="form.dateIso"
                    name="date"
                    class="booking-input booking-input--select"
                    @change="handleModalDateChange"
                  >
                    <option v-for="choice in dateChoices" :key="choice.isoKey" :value="choice.isoKey">
                      {{ choice.fullDateLabel }}
                    </option>
                  </select>
                  <ChevronDown class="booking-select-icon" :size="17" :stroke-width="1.8" aria-hidden="true" />
                </div>
              </div>

              <div class="booking-field">
                <label class="booking-field__label" for="booking-modal-time">
                  {{ COPY.modal.timeLabel }}
                </label>
                <div class="booking-select-wrap">
                  <select
                    id="booking-modal-time"
                    ref="timeSelectRef"
                    v-model="form.timeId"
                    name="time"
                    class="booking-input booking-input--select"
                    :class="{ 'is-invalid': Boolean(errors.time) }"
                    :aria-invalid="errors.time ? 'true' : undefined"
                    :aria-describedby="errors.time ? 'booking-modal-time-error' : undefined"
                    @change="handleInput('time')"
                    @blur="handleBlur('time')"
                  >
                    <option value="" disabled>{{ COPY.modal.timePlaceholder }}</option>
                    <option
                      v-for="slot in COPY.timeSlots"
                      :key="slot.id"
                      :value="slot.id"
                      :disabled="isSlotStarted(slot, form.dateIso)"
                    >
                      {{ slot.label }}{{ isSlotStarted(slot, form.dateIso) ? ` — ${COPY.dateSection.pastSlotLabel}` : '' }}
                    </option>
                  </select>
                  <ChevronDown class="booking-select-icon" :size="17" :stroke-width="1.8" aria-hidden="true" />
                </div>
                <p v-if="errors.time" id="booking-modal-time-error" class="booking-field__error">
                  <AlertCircle :size="14" :stroke-width="2" aria-hidden="true" />
                  <span>{{ errors.time }}</span>
                </p>
              </div>
            </div>

            <div class="booking-field">
              <label class="booking-field__label" for="booking-modal-name">
                {{ COPY.modal.nameLabel }} <span class="booking-required" aria-hidden="true">*</span>
              </label>
              <input
                id="booking-modal-name"
                ref="nameInputRef"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                required
                class="booking-input"
                :class="{ 'is-invalid': Boolean(errors.name) }"
                :placeholder="COPY.modal.namePlaceholder"
                :aria-invalid="errors.name ? 'true' : undefined"
                :aria-describedby="errors.name ? 'booking-modal-name-error' : undefined"
                @blur="handleBlur('name')"
                @input="handleInput('name')"
              />
              <p v-if="errors.name" id="booking-modal-name-error" class="booking-field__error">
                <AlertCircle :size="14" :stroke-width="2" aria-hidden="true" />
                <span>{{ errors.name }}</span>
              </p>
            </div>

            <div class="booking-field">
              <label class="booking-field__label" for="booking-modal-contact">
                {{ COPY.modal.contactLabel }} <span class="booking-required" aria-hidden="true">*</span>
              </label>
              <input
                id="booking-modal-contact"
                ref="contactInputRef"
                v-model="form.contact"
                type="text"
                name="contact"
                inputmode="tel"
                autocomplete="tel"
                required
                class="booking-input"
                :class="{ 'is-invalid': Boolean(errors.contact) }"
                :placeholder="COPY.modal.contactPlaceholder"
                :aria-invalid="errors.contact ? 'true' : undefined"
                :aria-describedby="errors.contact ? 'booking-modal-contact-error' : undefined"
                @blur="handleBlur('contact')"
                @input="handleInput('contact')"
              />
              <p v-if="errors.contact" id="booking-modal-contact-error" class="booking-field__error">
                <AlertCircle :size="14" :stroke-width="2" aria-hidden="true" />
                <span>{{ errors.contact }}</span>
              </p>
            </div>

            <div class="booking-field">
              <label class="booking-field__label" for="booking-modal-notes">
                {{ COPY.modal.notesLabel }}
              </label>
              <textarea
                id="booking-modal-notes"
                v-model="form.notes"
                name="notes"
                rows="3"
                class="booking-input booking-input--textarea"
                :placeholder="COPY.modal.notesPlaceholder"
                @input="handleInput('notes')"
              ></textarea>
            </div>

            <p id="booking-modal-note" class="booking-confirm-note" data-booking-confirm-note="true">
              <Info :size="15" :stroke-width="2" aria-hidden="true" />
              <span>{{ COPY.modal.confirmNote }}</span>
            </p>

            <button type="submit" class="booking-submit-btn" data-booking-submit="true">
              <span>{{ COPY.modal.submitLabel }}</span>
              <span class="booking-submit-btn__icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </button>

            <div class="booking-status-slot" role="status" aria-live="polite">
              <div
                v-if="zaloState?.kind === 'copied'"
                class="booking-status booking-status--copied"
                data-booking-zalo-state="copied"
              >
                <CheckCircle2 class="booking-status__icon" :size="18" :stroke-width="2" aria-hidden="true" />
                <div class="booking-status__body">
                  <p>{{ COPY.modal.copiedMessage }}</p>
                  <a
                    class="booking-status__link"
                    :href="NANG_BOOKING_ZALO_HREF"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-booking-open-zalo="true"
                  >
                    <span>{{ COPY.modal.openZaloLabel }}</span>
                    <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div
                v-else-if="zaloState?.kind === 'manual'"
                class="booking-status booking-status--manual"
                data-booking-zalo-state="manual"
              >
                <Info class="booking-status__icon" :size="18" :stroke-width="2" aria-hidden="true" />
                <div class="booking-status__body">
                  <p>{{ COPY.modal.manualMessage }}</p>
                  <textarea
                    ref="manualBoxRef"
                    class="booking-status__box"
                    readonly
                    rows="6"
                    :value="zaloState.composedText"
                    :aria-label="COPY.modal.previewLabel"
                    data-booking-manual-text="true"
                    @click="selectManualText"
                  ></textarea>
                  <div class="booking-status__actions">
                    <button type="button" class="booking-retry-btn" @click="handleCopyRetry">
                      <Copy :size="13" :stroke-width="2" aria-hidden="true" />
                      <span>{{ COPY.modal.copyAgainLabel }}</span>
                    </button>
                    <a
                      class="booking-status__link"
                      :href="NANG_BOOKING_ZALO_HREF"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-booking-open-zalo="true"
                    >
                      <span>{{ COPY.modal.openZaloLabel }}</span>
                      <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.booking-scheduler {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  width: 100%;
  min-width: 0;
}

.booking-location-bar {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-sm);
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  background: var(--color-sun-cream);
  border: 1px solid var(--color-sun-border);
}

.booking-location-bar__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-sun-soft);
  color: var(--color-sun-ink);
}

.booking-location-bar__body {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.booking-location-bar__name {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
}

.booking-location-bar__addr {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.45;
  color: var(--color-ink-2);
}

.booking-location-bar__dir {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-sun-ink);
  text-decoration: none;
  border-bottom: 1px solid currentColor;
  white-space: nowrap;
}

.booking-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: clamp(1rem, 2.5vw, 1.5rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  min-width: 0;
}

.booking-card__head {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.booking-card__icon {
  color: var(--color-sun-ink);
  flex-shrink: 0;
}

.booking-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.1875rem, 0.8vw + 0.95rem, 1.5rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--color-ink);
}

.booking-card__note {
  margin: calc(var(--space-xs) * -1) 0 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.55;
  color: var(--color-ink-2);
}

.booking-date-strip {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding: 0.125rem 0.125rem 0.375rem;
  scroll-snap-type: x proximity;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
}

.booking-date-pill {
  flex: 0 0 auto;
  min-width: 4.75rem;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.1875rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: 1px solid var(--color-rule);
  color: var(--color-ink);
  cursor: pointer;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out);
}

.booking-date-pill__day {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
}

.booking-date-pill__date {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.2;
  color: var(--color-ink-2);
}

.booking-date-pill.is-selected {
  background: var(--color-sun-active);
  border: 1.5px solid var(--color-sun-ink);
  box-shadow: var(--shadow-whisper);
}

.booking-date-pill.is-selected .booking-date-pill__day,
.booking-date-pill.is-selected .booking-date-pill__date {
  color: var(--color-ink);
  font-weight: 700;
}

.booking-slots {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding-top: var(--space-md);
  border-top: var(--rule-hairline);
}

.booking-slots__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs);
}

.booking-slots__label {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
}

.booking-slots__date {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-sun-ink);
}

.booking-slots__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.625rem;
}

.booking-slot-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.125rem;
  min-height: 3rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--color-surface-white);
  border: 1px solid var(--color-sun-border);
  color: var(--color-ink);
  font-family: var(--font-body);
  cursor: pointer;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.booking-slot-btn__time {
  font-size: var(--text-sm);
  font-weight: 600;
}

.booking-slot-btn__state {
  font-size: 0.6875rem;
  color: var(--color-muted);
}

.booking-slot-btn.is-past {
  background: var(--color-field-disabled-bg);
  border-color: var(--color-rule-2);
  color: var(--color-neutral);
  opacity: 0.7;
  cursor: not-allowed;
}

.booking-slots__empty {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-ink-2);
}

.booking-modal {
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

.booking-modal[open] {
  display: grid;
  place-items: center;
}

.booking-modal::backdrop {
  background: var(--color-modal-backdrop);
}

.booking-modal__panel {
  display: flex;
  flex-direction: column;
  width: min(100%, 34rem);
  max-height: 100%;
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: 1px solid var(--color-sun-border);
  box-shadow: var(--shadow-modal);
  overflow: hidden;
}

.booking-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  padding: clamp(1rem, 3vw, 1.5rem) clamp(1rem, 3vw, 1.75rem) var(--space-md);
  background: var(--color-sun-cream);
  border-bottom: 1px solid var(--color-sun-border);
  flex-shrink: 0;
}

.booking-modal__heading {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
  min-width: 0;
}

.booking-modal__rule {
  display: block;
  width: 2.25rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-sun-border);
}

.booking-modal__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.3125rem, 1vw + 1rem, 1.625rem);
  font-weight: 500;
  line-height: 1.2;
  color: var(--color-ink);
}

.booking-modal__location {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  color: var(--color-ink-2);
}

.booking-modal__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-sun-border);
  background: var(--color-surface-white);
  color: var(--color-ink);
  cursor: pointer;
  flex-shrink: 0;
}

.booking-modal__body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: var(--space-md) clamp(1rem, 3vw, 1.75rem) clamp(1rem, 3vw, 1.5rem);
}

.booking-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.booking-form__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-sm);
}

.booking-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
  min-width: 0;
}

.booking-field__label {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
}

.booking-required {
  color: var(--color-brand-given);
}

.booking-input {
  width: 100%;
  min-width: 0;
  min-height: 2.875rem;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-rule);
  background: var(--color-field-bg);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.45;
}

.booking-input:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 1px;
  border-color: var(--color-ink);
}

.booking-input--textarea {
  min-height: 5.25rem;
  resize: vertical;
}

.booking-select-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.booking-input--select {
  appearance: none;
  padding-inline-end: var(--space-xl);
  cursor: pointer;
}

.booking-select-icon {
  position: absolute;
  right: var(--space-sm);
  color: var(--color-ink-2);
  pointer-events: none;
}

.booking-input.is-invalid {
  border-color: var(--color-error-border);
  background: var(--color-error-bg);
}

.booking-field__error {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.3125rem;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-error);
}

.booking-confirm-note {
  margin: var(--space-2xs) 0 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-xs);
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  background: var(--color-sun-cream);
  border: 1px solid var(--color-sun-border);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.5;
  color: var(--color-sun-ink);
}

.booking-confirm-note :deep(svg) {
  margin-top: 0.15rem;
}

.booking-submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  width: 100%;
  min-height: 3.125rem;
  padding: var(--space-2xs) var(--space-xs) var(--space-2xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.booking-submit-btn__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.125rem;
  height: 2.125rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-paper);
  flex-shrink: 0;
}

.booking-status {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.55;
}

.booking-status--copied {
  background: var(--color-status-success-bg);
  border: 1px solid var(--color-status-success-border);
  color: var(--color-status-success);
}

.booking-status--manual {
  background: var(--color-sun-cream);
  border: 1px solid var(--color-sun-border);
  color: var(--color-ink);
}

.booking-status__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  min-width: 0;
}

.booking-status__body p {
  margin: 0;
}

.booking-status__box {
  width: 100%;
  padding: var(--space-xs);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-rule);
  background: var(--color-surface-white);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--color-ink);
  resize: vertical;
}

.booking-status__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm);
}

.booking-retry-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3125rem;
  padding: 0.375rem 0.75rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-sun-border);
  background: var(--color-surface-white);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-ink);
  cursor: pointer;
}

.booking-status__link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  align-self: flex-start;
  font-weight: 600;
  color: var(--color-brand-given);
  text-decoration: none;
  border-bottom: 1px solid currentColor;
}

@media (hover: hover) and (pointer: fine) {
  .booking-date-pill:not(.is-selected):hover,
  .booking-slot-btn:not(.is-past):hover {
    background: var(--color-sun-soft);
    border-color: var(--color-sun-ink);
  }

  .booking-submit-btn:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1px);
  }

  .booking-modal__close:hover {
    background: var(--color-sun-soft);
  }
}

@media (min-width: 30rem) {
  .booking-form__row {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  }
}

@media (min-width: 40rem) {
  .booking-slots__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 48rem) {
  .booking-slots__grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}
</style>

