<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Copy,
  Info,
} from 'lucide-vue-next'
import {
  CONTACT_DIRECT_INFO,
  CONTACT_SECTION_COPY,
  CONTACT_TOPIC_OPTIONS,
  NANG_BOOKING_MODAL_COPY,
  buildComposedZaloMessage,
  buildPackageInquiryPrefill,
  isValidContactTopic,
  type ContactTopicId,
} from '../config/contactForm'

type FieldKey = 'name' | 'contact' | 'topic' | 'message'

interface ZaloHandoffState {
  kind: 'copied' | 'manual'
  composedText: string
}

const props = withDefaults(
  defineProps<{
    idPrefix?: string
    topicIntent?: ContactTopicId | ''
    packageIntent?: string
    messagePrefill?: string
    showPreferredTime?: boolean
    intentRevision?: number
    variant?: 'card' | 'embedded'
  }>(),
  {
    idPrefix: 'contact',
    topicIntent: '',
    packageIntent: '',
    messagePrefill: '',
    showPreferredTime: false,
    intentRevision: 0,
    variant: 'card',
  }
)

let lastAutoPrefilledMessage = ''
let lastPackageName = ''

const form = reactive<{
  name: string
  contact: string
  topic: ContactTopicId | ''
  preferredTime: string
  message: string
}>({
  name: '',
  contact: '',
  topic: '',
  preferredTime: '',
  message: '',
})

const touched = reactive<Record<FieldKey, boolean>>({
  name: false,
  contact: false,
  topic: false,
  message: false,
})

const errors = reactive<Record<FieldKey, string>>({
  name: '',
  contact: '',
  topic: '',
  message: '',
})

const zaloState = ref<ZaloHandoffState | null>(null)

const nameInputRef = ref<HTMLInputElement | null>(null)
const contactInputRef = ref<HTMLInputElement | null>(null)
const topicSelectRef = ref<HTMLSelectElement | null>(null)
const messageTextareaRef = ref<HTMLTextAreaElement | null>(null)
const manualCopyTextareaRef = ref<HTMLTextAreaElement | null>(null)

function fieldId(name: string): string {
  return `${props.idPrefix}-${name}`
}

function isValidContactValue(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false
  // Nếu nhập dạng số điện thoại (chỉ chứa chữ số và dấu cách / dấu chấm / gạch ngang / ngoặc / dấu +)
  if (/^[\d\s().+-]+$/.test(trimmed)) {
    const digitsOnly = trimmed.replace(/\D/g, '')
    return digitsOnly.length >= 9 && digitsOnly.length <= 15
  }
  // Cho phép tên/ID/link Zalo hoặc email liên hệ
  return trimmed.replace(/\s+/g, '').length >= 3
}

function validateField(field: FieldKey): string {
  switch (field) {
    case 'name': {
      return form.name.trim().length > 0 ? '' : CONTACT_SECTION_COPY.errors.nameRequired
    }
    case 'contact': {
      const trimmed = form.contact.trim()
      if (!trimmed) return CONTACT_SECTION_COPY.errors.contactRequired
      return isValidContactValue(trimmed) ? '' : CONTACT_SECTION_COPY.errors.contactInvalid
    }
    case 'topic': {
      return isValidContactTopic(form.topic) ? '' : CONTACT_SECTION_COPY.errors.topicRequired
    }
    case 'message': {
      return form.message.trim().length > 0 ? '' : CONTACT_SECTION_COPY.errors.messageRequired
    }
  }
}

function handleBlur(field: FieldKey) {
  touched[field] = true
  errors[field] = validateField(field)
}

function handleInput(field: FieldKey) {
  if (zaloState.value) {
    zaloState.value = null
  }
  if (touched[field]) {
    errors[field] = validateField(field)
  }
}

function focusField(field: FieldKey) {
  const map: Record<FieldKey, HTMLElement | null> = {
    name: nameInputRef.value,
    contact: contactInputRef.value,
    topic: topicSelectRef.value,
    message: messageTextareaRef.value,
  }
  map[field]?.focus()
}

function validateAllFields(): boolean {
  const fields: FieldKey[] = ['name', 'contact', 'topic', 'message']
  let firstInvalid: FieldKey | null = null

  for (const field of fields) {
    touched[field] = true
    const err = validateField(field)
    errors[field] = err
    if (err && !firstInvalid) {
      firstInvalid = field
    }
  }

  if (firstInvalid) {
    focusField(firstInvalid)
    return false
  }

  return true
}

function getSelectedTopicLabel(topicId: ContactTopicId | ''): string {
  return CONTACT_TOPIC_OPTIONS.find((opt) => opt.value === topicId)?.label ?? ''
}

async function tryCopyTextToClipboard(text: string): Promise<boolean> {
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

function selectManualCopyText() {
  const el = manualCopyTextareaRef.value
  if (!el) return
  el.focus()
  el.select()
}

async function handleManualCopyRetry() {
  if (!zaloState.value) return
  const ok = await tryCopyTextToClipboard(zaloState.value.composedText)
  if (ok) {
    zaloState.value = {
      kind: 'copied',
      composedText: zaloState.value.composedText,
    }
  } else {
    selectManualCopyText()
  }
}

async function handleSubmit() {
  zaloState.value = null
  const isValid = validateAllFields()
  if (!isValid) return

  const composedText = buildComposedZaloMessage({
    name: form.name,
    contact: form.contact,
    topicLabel: getSelectedTopicLabel(form.topic),
    preferredTime: props.showPreferredTime ? form.preferredTime : '',
    message: form.message,
  })

  const copied = await tryCopyTextToClipboard(composedText)

  // Chỉ thông báo đã sao chép khi thao tác sao chép thành công; giữ nguyên dữ liệu đã nhập trong form
  if (copied) {
    zaloState.value = {
      kind: 'copied',
      composedText,
    }
    window.open(CONTACT_DIRECT_INFO.zaloHref, '_blank', 'noopener,noreferrer')
  } else {
    zaloState.value = {
      kind: 'manual',
      composedText,
    }
  }
}

watch(
  [
    () => props.topicIntent,
    () => props.packageIntent,
    () => props.messagePrefill,
    () => props.intentRevision,
  ],
  ([nextTopic, nextPackage, nextMessagePrefill, rev]) => {
    if (rev > 0) {
      zaloState.value = null
      touched.name = false
      touched.contact = false
      touched.topic = false
      touched.message = false
      errors.name = ''
      errors.contact = ''
      errors.topic = ''
      errors.message = ''
    }

    if (nextTopic && isValidContactTopic(nextTopic)) {
      form.topic = nextTopic
      errors.topic = ''
    } else if (rev > 0 && nextTopic === '') {
      form.topic = ''
      touched.topic = false
      errors.topic = ''
    }

    const cleanPackage = (nextPackage ?? '').trim()
    const cleanPrefill = (nextMessagePrefill ?? '').trim()
    const resolvedPrefill = cleanPackage
      ? buildPackageInquiryPrefill(cleanPackage)
      : cleanPrefill
    const currentTrimmed = form.message.trim()

    if (resolvedPrefill) {
      if (!currentTrimmed || currentTrimmed === lastAutoPrefilledMessage) {
        form.message = resolvedPrefill
      } else if (
        cleanPackage &&
        lastPackageName &&
        cleanPackage !== lastPackageName &&
        form.message.includes(lastPackageName)
      ) {
        form.message = form.message.replace(lastPackageName, cleanPackage)
      }
      lastAutoPrefilledMessage = resolvedPrefill
      lastPackageName = cleanPackage
      errors.message = ''
    } else if (rev > 0 && currentTrimmed === lastAutoPrefilledMessage) {
      form.message = ''
      lastAutoPrefilledMessage = ''
      lastPackageName = ''
      errors.message = ''
    }
  },
  { immediate: true }
)

defineExpose({
  focusFirstField: () => nameInputRef.value?.focus({ preventScroll: true }),
})
</script>

<template>
  <form
    class="contact-form"
    :class="{ 'contact-form--embedded': variant === 'embedded' }"
    novalidate
    @submit.prevent="handleSubmit"
  >
    <div class="contact-form__row">
      <!-- Họ tên -->
      <div class="contact-field">
        <label class="contact-field__label" :for="fieldId('name')">
          {{ CONTACT_SECTION_COPY.fields.nameLabel }}
        </label>
        <input
          :id="fieldId('name')"
          ref="nameInputRef"
          v-model="form.name"
          type="text"
          name="name"
          autocomplete="name"
          required
          class="contact-field__control contact-field__control--single"
          :class="{ 'is-invalid': Boolean(errors.name) }"
          :placeholder="CONTACT_SECTION_COPY.fields.namePlaceholder"
          :aria-invalid="errors.name ? 'true' : undefined"
          :aria-describedby="errors.name ? fieldId('name-error') : undefined"
          @blur="handleBlur('name')"
          @input="handleInput('name')"
        />
        <p
          :id="fieldId('name-error')"
          class="contact-field__feedback"
          :class="{ 'is-visible': Boolean(errors.name) }"
        >
          <template v-if="errors.name">
            <AlertCircle
              class="contact-field__feedback-icon"
              :size="14"
              :stroke-width="2"
              aria-hidden="true"
            />
            <span>{{ errors.name }}</span>
          </template>
        </p>
      </div>

      <!-- Số điện thoại hoặc Zalo -->
      <div class="contact-field">
        <label class="contact-field__label" :for="fieldId('contact')">
          {{ CONTACT_SECTION_COPY.fields.contactLabel }}
        </label>
        <input
          :id="fieldId('contact')"
          ref="contactInputRef"
          v-model="form.contact"
          type="text"
          name="contact"
          inputmode="tel"
          autocomplete="tel"
          required
          class="contact-field__control contact-field__control--single"
          :class="{ 'is-invalid': Boolean(errors.contact) }"
          :placeholder="CONTACT_SECTION_COPY.fields.contactPlaceholder"
          :aria-invalid="errors.contact ? 'true' : undefined"
          :aria-describedby="errors.contact ? fieldId('contact-error') : undefined"
          @blur="handleBlur('contact')"
          @input="handleInput('contact')"
        />
        <p
          :id="fieldId('contact-error')"
          class="contact-field__feedback"
          :class="{ 'is-visible': Boolean(errors.contact) }"
        >
          <template v-if="errors.contact">
            <AlertCircle
              class="contact-field__feedback-icon"
              :size="14"
              :stroke-width="2"
              aria-hidden="true"
            />
            <span>{{ errors.contact }}</span>
          </template>
        </p>
      </div>
    </div>

    <!-- Chủ đề -->
    <div class="contact-field">
      <label class="contact-field__label" :for="fieldId('topic')">
        {{ CONTACT_SECTION_COPY.fields.topicLabel }}
      </label>
      <div class="contact-field__select-wrap">
        <select
          :id="fieldId('topic')"
          ref="topicSelectRef"
          v-model="form.topic"
          name="topic"
          required
          class="contact-field__control contact-field__control--single contact-field__control--select"
          :class="{
            'is-placeholder': !form.topic,
            'is-invalid': Boolean(errors.topic),
          }"
          :aria-invalid="errors.topic ? 'true' : undefined"
          :aria-describedby="errors.topic ? fieldId('topic-error') : undefined"
          @blur="handleBlur('topic')"
          @change="handleInput('topic')"
        >
          <option value="" disabled>
            {{ CONTACT_SECTION_COPY.fields.topicPlaceholder }}
          </option>
          <option
            v-for="option in CONTACT_TOPIC_OPTIONS"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
        <ChevronDown
          class="contact-field__select-icon"
          :size="18"
          :stroke-width="1.75"
          aria-hidden="true"
        />
      </div>
      <p
        :id="fieldId('topic-error')"
        class="contact-field__feedback"
        :class="{ 'is-visible': Boolean(errors.topic) }"
      >
        <template v-if="errors.topic">
          <AlertCircle
            class="contact-field__feedback-icon"
            :size="14"
            :stroke-width="2"
            aria-hidden="true"
          />
          <span>{{ errors.topic }}</span>
        </template>
      </p>
    </div>

    <!-- Thời gian mong muốn (hiển thị khi mở form yêu cầu đặt lịch Nắng Wellness) -->
    <div v-if="showPreferredTime" class="contact-field">
      <label class="contact-field__label" :for="fieldId('preferred-time')">
        {{ CONTACT_SECTION_COPY.fields.preferredTimeLabel }}
      </label>
      <input
        :id="fieldId('preferred-time')"
        v-model="form.preferredTime"
        type="text"
        name="preferredTime"
        class="contact-field__control contact-field__control--single"
        :placeholder="CONTACT_SECTION_COPY.fields.preferredTimePlaceholder"
        @input="handleInput('message')"
      />
      <p class="contact-field__hint" data-booking-status-note="true">
        {{ NANG_BOOKING_MODAL_COPY.statusNote }}
      </p>
    </div>

    <!-- Lời nhắn -->
    <div class="contact-field">
      <label class="contact-field__label" :for="fieldId('message')">
        {{ CONTACT_SECTION_COPY.fields.messageLabel }}
      </label>
      <textarea
        :id="fieldId('message')"
        ref="messageTextareaRef"
        v-model="form.message"
        name="message"
        rows="4"
        required
        class="contact-field__control contact-field__control--textarea"
        :class="{ 'is-invalid': Boolean(errors.message) }"
        :placeholder="CONTACT_SECTION_COPY.fields.messagePlaceholder"
        :aria-invalid="errors.message ? 'true' : undefined"
        :aria-describedby="errors.message ? fieldId('message-error') : undefined"
        @blur="handleBlur('message')"
        @input="handleInput('message')"
      ></textarea>
      <p
        :id="fieldId('message-error')"
        class="contact-field__feedback"
        :class="{ 'is-visible': Boolean(errors.message) }"
      >
        <template v-if="errors.message">
          <AlertCircle
            class="contact-field__feedback-icon"
            :size="14"
            :stroke-width="2"
            aria-hidden="true"
          />
          <span>{{ errors.message }}</span>
        </template>
      </p>
    </div>

    <!-- Nút tiếp tục qua Zalo -->
    <div class="contact-form__footer">
      <div class="contact-form__actions">
        <button type="submit" class="contact-submit" data-contact-submit="true">
          <span class="contact-submit__label">
            {{ CONTACT_SECTION_COPY.submitLabel }}
          </span>
          <span class="contact-submit__icon" aria-hidden="true">
            <ArrowRight :size="16" :stroke-width="2" />
          </span>
        </button>
      </div>

      <!-- Phản hồi sau khi bấm Tiếp tục qua Zalo (chỉ báo đã sao chép khi sao chép thành công) -->
      <div class="contact-form__status-slot" role="status" aria-live="polite">
        <div
          v-if="zaloState?.kind === 'copied'"
          class="contact-status contact-status--copied"
          data-zalo-state="copied"
        >
          <CheckCircle2
            class="contact-status__icon"
            :size="18"
            :stroke-width="2"
            aria-hidden="true"
          />
          <div class="contact-status__content">
            <p class="contact-status__text">
              {{ CONTACT_SECTION_COPY.messages.copiedReadyForZalo }}
            </p>
            <a
              class="contact-status__zalo-link"
              :href="CONTACT_DIRECT_INFO.zaloHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{{ CONTACT_SECTION_COPY.openZaloLabel }}</span>
              <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          v-else-if="zaloState?.kind === 'manual'"
          class="contact-status contact-status--manual"
          data-zalo-state="manual"
        >
          <Info
            class="contact-status__icon"
            :size="18"
            :stroke-width="2"
            aria-hidden="true"
          />
          <div class="contact-status__content">
            <p class="contact-status__text">
              {{ CONTACT_SECTION_COPY.messages.manualCopyFallback }}
            </p>

            <textarea
              ref="manualCopyTextareaRef"
              class="contact-status__copy-box"
              readonly
              rows="4"
              :value="zaloState.composedText"
              aria-label="Nội dung lời nhắn để sao chép sang Zalo"
              @click="selectManualCopyText"
            ></textarea>

            <div class="contact-status__manual-actions">
              <button
                type="button"
                class="contact-status__retry-btn"
                @click="handleManualCopyRetry"
              >
                <Copy :size="14" :stroke-width="2" aria-hidden="true" />
                <span>{{ CONTACT_SECTION_COPY.copyAgainLabel }}</span>
              </button>

              <a
                class="contact-status__zalo-link"
                :href="CONTACT_DIRECT_INFO.zaloHref"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{{ CONTACT_SECTION_COPY.openZaloLabel }}</span>
                <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<style scoped>
.contact-form {
  padding: clamp(1.25rem, 3.5vw, 2.25rem);
  border-radius: var(--radius-lg);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
}

.contact-form--embedded {
  padding: 0;
  border-radius: 0;
  background: transparent;
  border: 0;
  box-shadow: none;
}

.contact-form__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-2xs);
}

.contact-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
  min-width: 0;
}

.contact-field__label {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.4;
  color: var(--color-ink);
}

.contact-field__control {
  width: 100%;
  min-width: 0;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-rule);
  outline: 2px solid transparent;
  outline-offset: 1px;
  background: var(--color-field-bg);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.5;
  transition:
    border-color var(--dur-micro) var(--ease-out),
    background-color var(--dur-micro) var(--ease-out);
}

.contact-field__control--single {
  height: 3rem;
  min-height: 3rem;
}

.contact-field__control--textarea {
  min-height: 7rem;
  resize: vertical;
}

.contact-field__control::placeholder {
  color: var(--color-neutral);
}

@media (hover: hover) and (pointer: fine) {
  .contact-field__control:hover:not(:disabled):not(.is-invalid) {
    border-color: var(--color-field-hover-border);
  }
}

.contact-field__control:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 1px;
  border-color: var(--color-ink);
}

.contact-field__control.is-invalid {
  border-color: var(--color-error-border);
  background: var(--color-error-bg);
}

.contact-field__select-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.contact-field__control--select {
  appearance: none;
  padding-inline-end: var(--space-xl);
  cursor: pointer;
}

.contact-field__control--select.is-placeholder {
  color: var(--color-muted);
}

.contact-field__control--select option {
  color: var(--color-ink);
  background: var(--color-field-bg);
}

.contact-field__select-icon {
  position: absolute;
  right: var(--space-md);
  color: var(--color-ink-2);
  pointer-events: none;
}

.contact-field__feedback {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  min-height: 1.25rem;
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-error);
}

.contact-field__feedback-icon {
  flex-shrink: 0;
}

.contact-field__hint {
  margin: var(--space-3xs) 0 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--color-muted);
}

.contact-form__footer {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-md);
  margin-top: var(--space-xs);
}

.contact-form__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-sm);
}

.contact-submit {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  width: 100%;
  height: 3rem;
  min-height: 3rem;
  padding: var(--space-xs) var(--space-xs) var(--space-xs) var(--space-lg);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.contact-submit__label {
  white-space: nowrap;
}

.contact-submit__icon {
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

@media (hover: hover) and (pointer: fine) {
  .contact-submit:hover {
    background: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
    transform: translateY(-1.5px);
  }

  .contact-submit:hover .contact-submit__icon {
    transform: translateX(2px);
  }
}

.contact-submit:active {
  transform: translateY(0);
  background: var(--color-accent-active);
}

.contact-form__status-slot {
  min-height: 0.25rem;
}

.contact-status {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-rule);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.5;
}

.contact-status--copied {
  background: var(--color-status-success-bg);
  border-color: var(--color-status-success-border);
  color: var(--color-status-success);
}

.contact-status--manual {
  background: var(--color-status-preview-bg);
  border-color: var(--color-status-preview-border);
  color: var(--color-ink);
}

.contact-status__icon {
  margin-top: 0.125rem;
  flex-shrink: 0;
}

.contact-status__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  min-width: 0;
}

.contact-status__text {
  margin: 0;
}

.contact-status__copy-box {
  width: 100%;
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-rule);
  background: var(--color-field-bg);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.5;
  resize: none;
}

.contact-status__manual-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm);
}

.contact-status__retry-btn,
.contact-status__zalo-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  min-height: 2.75rem;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
}

.contact-status__retry-btn {
  border: 1px solid var(--color-rule);
  background: var(--color-surface-white);
  color: var(--color-ink);
}

.contact-status__zalo-link {
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
}

@media (min-width: 40rem) {
  .contact-form__row {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: var(--space-md);
  }

  .contact-form__actions {
    flex-direction: row;
    align-items: center;
    gap: var(--space-md);
  }

  .contact-submit {
    width: auto;
    justify-content: center;
  }

  .contact-form--embedded .contact-submit {
    width: 100%;
    justify-content: space-between;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-field__control,
  .contact-submit,
  .contact-submit__icon {
    transition: none;
  }
}
</style>

