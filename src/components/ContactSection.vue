<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
} from 'lucide-vue-next'
import {
  CONTACT_DIRECT_INFO,
  CONTACT_SECTION_COPY,
  buildGoogleMapsDirectionsUrl,
} from '../config/contactForm'
import { useContactNavigation } from '../composables/useContactNavigation'
import ContactForm from './ContactForm.vue'

const {
  selectedTopicIntent,
  selectedPackageIntent,
  selectionRevision,
  syncContactIntentFromLocation,
} = useContactNavigation()

const hasMessengerUrl = computed(() => {
  return Boolean(
    CONTACT_DIRECT_INFO.messengerUrl && CONTACT_DIRECT_INFO.messengerUrl.trim().length > 0
  )
})

const googleMapsDirectionsUrl = computed(() => buildGoogleMapsDirectionsUrl(CONTACT_DIRECT_INFO))

function onHashChange() {
  syncContactIntentFromLocation()
}

onMounted(() => {
  syncContactIntentFromLocation()
  window.addEventListener('hashchange', onHashChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', onHashChange)
})
</script>

<template>
  <section
    :id="CONTACT_SECTION_COPY.id"
    class="contact"
    aria-labelledby="contact-heading"
    tabindex="-1"
  >
    <div class="container contact__inner">
      <!-- Cột trái trên desktop / xếp phía trên form trên mobile -->
      <div class="contact__intro">
        <span class="contact__accent-rule" aria-hidden="true"></span>

        <h2 id="contact-heading" class="contact__title">
          {{ CONTACT_SECTION_COPY.heading }}
        </h2>

        <!-- Các hàng Hotline, Zalo, Email và Địa chỉ đặt ngay dưới tiêu đề -->
        <ul class="contact__direct-list" aria-label="Thông tin liên hệ trực tiếp">
          <!-- Hotline -->
          <li class="contact__direct-item">
            <a
              class="contact-row"
              :href="CONTACT_DIRECT_INFO.hotlineHref"
              data-contact-channel="hotline"
            >
              <span class="contact-row__icon" aria-hidden="true">
                <Phone :size="18" :stroke-width="1.85" />
              </span>
              <span class="contact-row__body">
                <span class="contact-row__label">{{ CONTACT_DIRECT_INFO.hotlineLabel }}</span>
                <span class="contact-row__value contact-row__value--num">
                  {{ CONTACT_DIRECT_INFO.hotlineDisplay }}
                </span>
              </span>
            </a>
          </li>

          <!-- Zalo -->
          <li class="contact__direct-item">
            <a
              class="contact-row"
              :href="CONTACT_DIRECT_INFO.zaloHref"
              target="_blank"
              rel="noopener noreferrer"
              data-contact-channel="zalo"
            >
              <span class="contact-row__icon" aria-hidden="true">
                <MessageCircle :size="18" :stroke-width="1.85" />
              </span>
              <span class="contact-row__body">
                <span class="contact-row__label">{{ CONTACT_DIRECT_INFO.zaloLabel }}</span>
                <span class="contact-row__value contact-row__value--num">
                  {{ CONTACT_DIRECT_INFO.zaloDisplay }}
                </span>
              </span>
              <ArrowUpRight
                class="contact-row__ext"
                :size="15"
                :stroke-width="1.85"
                aria-hidden="true"
              />
            </a>
          </li>

          <!-- Email -->
          <li class="contact__direct-item">
            <a
              class="contact-row"
              :href="CONTACT_DIRECT_INFO.emailHref"
              data-contact-channel="email"
            >
              <span class="contact-row__icon" aria-hidden="true">
                <Mail :size="18" :stroke-width="1.85" />
              </span>
              <span class="contact-row__body">
                <span class="contact-row__label">{{ CONTACT_DIRECT_INFO.emailLabel }}</span>
                <span class="contact-row__value">
                  {{ CONTACT_DIRECT_INFO.emailDisplay }}
                </span>
              </span>
            </a>
          </li>

          <!-- Facebook Messenger — chỉ hiện khi có link chat chính xác của chị Ly -->
          <li v-if="hasMessengerUrl" class="contact__direct-item">
            <a
              class="contact-row"
              :href="CONTACT_DIRECT_INFO.messengerUrl!"
              target="_blank"
              rel="noopener noreferrer"
              data-contact-channel="messenger"
            >
              <span class="contact-row__icon" aria-hidden="true">
                <MessageSquare :size="18" :stroke-width="1.85" />
              </span>
              <span class="contact-row__body">
                <span class="contact-row__label">{{ CONTACT_DIRECT_INFO.messengerLabel }}</span>
                <span class="contact-row__value">
                  {{ CONTACT_DIRECT_INFO.messengerDisplay }}
                </span>
              </span>
              <ArrowUpRight
                class="contact-row__ext"
                :size="15"
                :stroke-width="1.85"
                aria-hidden="true"
              />
            </a>
          </li>

          <!-- Địa chỉ + Chỉ đường trên Google Maps -->
          <li class="contact__direct-item">
            <a
              class="contact-row contact-row--address"
              :href="googleMapsDirectionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              data-contact-channel="address"
            >
              <span class="contact-row__icon" aria-hidden="true">
                <MapPin :size="18" :stroke-width="1.85" />
              </span>
              <span class="contact-row__body">
                <span class="contact-row__label-line">
                  <span class="contact-row__label">{{ CONTACT_DIRECT_INFO.addressLabel }}</span>
                  <span class="contact-row__directions">
                    <span>{{ CONTACT_DIRECT_INFO.directionsLabel }}</span>
                    <ArrowUpRight :size="13" :stroke-width="2" aria-hidden="true" />
                  </span>
                </span>
                <span class="contact-row__value contact-row__value--address">
                  {{ CONTACT_DIRECT_INFO.addressDisplay }}
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Cột phải trên desktop / bên dưới thông tin liên hệ trên mobile -->
      <div class="contact__panel">
        <ContactForm
          id-prefix="contact"
          :topic-intent="selectedTopicIntent"
          :package-intent="selectedPackageIntent"
          :intent-revision="selectionRevision"
          variant="card"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: var(--color-paper);
  border-top: var(--rule-hairline);
  padding-block: clamp(3.25rem, 5.5vw, 5rem) clamp(3.75rem, 6.5vw, 5.5rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.contact:focus:not(:focus-visible) {
  outline: none;
}

.contact__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.75rem, 4vw, 3.5rem);
  max-width: 74rem;
}

.contact__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.contact__accent-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  margin-bottom: var(--space-md);
}

.contact__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.625rem, 1.85vw + 0.9rem, 2.5rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
  overflow-wrap: anywhere;
  min-width: 0;
}

/* Các hàng liên hệ trực tiếp đặt ngay dưới tiêu đề */
.contact__direct-list {
  list-style: none;
  margin: var(--space-lg) 0 0;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.contact__direct-item {
  width: 100%;
  min-width: 0;
}

.contact-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-sm);
  width: 100%;
  min-height: 3.5rem;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: 1px solid var(--color-rule);
  color: var(--color-ink);
  text-decoration: none;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out);
}

.contact-row--address {
  align-items: flex-start;
  padding-block: var(--space-md);
}

.contact-row__icon {
  width: 2.375rem;
  height: 2.375rem;
  border-radius: var(--radius-sm);
  background: var(--color-paper-blush);
  border: 1px solid var(--color-rule-2);
  color: var(--color-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out);
}

.contact-row--address .contact-row__icon {
  margin-top: 0.125rem;
}

.contact-row__body {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.contact-row__label-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs);
}

.contact-row__label {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 500;
  line-height: 1.35;
  color: var(--color-muted);
}

.contact-row__value {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1.45;
  color: var(--color-ink);
  overflow-wrap: anywhere;
}

.contact-row__value--num {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.01em;
}

.contact-row__value--address {
  font-weight: 500;
  line-height: 1.5;
}

.contact-row__ext {
  color: var(--color-muted);
  flex-shrink: 0;
  transition:
    color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.contact-row__directions {
  display: inline-flex;
  align-items: center;
  gap: 0.1875rem;
  padding: 0.125rem var(--space-xs);
  border-radius: var(--radius-pill);
  background: var(--color-accent-soft);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  transition: background-color var(--dur-micro) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .contact-row:hover {
    background: var(--color-paper-blush);
    border-color: var(--color-ink-2);
  }

  .contact-row:hover .contact-row__icon {
    background: var(--color-accent-soft);
    border-color: var(--color-accent);
  }

  .contact-row:hover .contact-row__ext {
    color: var(--color-ink);
    transform: translate(1px, -1px);
  }

  .contact-row:hover .contact-row__directions {
    background: var(--color-accent);
  }
}

.contact-row:active {
  background: var(--color-paper-2);
}

.contact__panel {
  min-width: 0;
}

@media (min-width: 60rem) {
  .contact__inner {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: start;
  }

  .contact__intro {
    padding-top: var(--space-2xs);
  }
}
</style>
