<script setup lang="ts">
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-vue-next'
import type { ContactTopicId } from '../config/contactForm'
import { FITX_PAGE_CONTENT } from '../config/inspireWealthPages'
import { navigateApp } from '../composables/useAppRouter'
import { openContactModal } from '../composables/useContactNavigation'

function scrollToSection(id: string, event: MouseEvent) {
  event.preventDefault()
  const el = document.getElementById(id)
  if (!el) return
  const headerEl = document.querySelector<HTMLElement>('.site-header')
  const headerHeight = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 72
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerHeight - 12)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
}

function handleOpenModal(
  topic: ContactTopicId,
  prefill: string,
  event: MouseEvent
) {
  openContactModal({
    topic,
    messagePrefill: prefill,
    event,
  })
}
</script>

<template>
  <main id="main-content" class="fitx-page" data-wealth-fitx-page="true" tabindex="-1">
    <!-- 1. Hero tông đen – hồng với ảnh thật lớp tập / workshop -->
    <section class="fitx-hero" aria-labelledby="fitx-hero-title">
      <div class="container fitx-shell">
        <div class="fitx-hero__grid">
          <div class="fitx-hero__copy">
            <a
              class="fitx-back-link"
              :href="FITX_PAGE_CONTENT.backLink.href"
              data-fitx-back="true"
              @click="navigateApp(FITX_PAGE_CONTENT.backLink.href, $event)"
            >
              <ArrowLeft :size="15" :stroke-width="2" aria-hidden="true" />
              <span>{{ FITX_PAGE_CONTENT.backLink.label }}</span>
            </a>

            <p class="fitx-hero__eyebrow">{{ FITX_PAGE_CONTENT.hero.eyebrow }}</p>
            <h1 id="fitx-hero-title" class="fitx-hero__title">
              {{ FITX_PAGE_CONTENT.hero.title }}
            </h1>
            <p class="fitx-hero__subtitle">{{ FITX_PAGE_CONTENT.hero.subtitle }}</p>

            <div class="fitx-hero__actions">
              <a
                class="fitx-btn fitx-btn--primary"
                :href="FITX_PAGE_CONTENT.hero.primaryCta.href"
                data-fitx-hero-cta="programs"
                @click="scrollToSection('mon-tap', $event)"
              >
                <span>{{ FITX_PAGE_CONTENT.hero.primaryCta.label }}</span>
                <span class="fitx-btn__icon" aria-hidden="true">
                  <ArrowDown :size="16" :stroke-width="2" />
                </span>
              </a>

              <a
                class="fitx-btn fitx-btn--outline-dark"
                :href="FITX_PAGE_CONTENT.hero.secondaryCta.href"
                data-fitx-hero-cta="gyms"
                @click="scrollToSection('phong-tap', $event)"
              >
                <span>{{ FITX_PAGE_CONTENT.hero.secondaryCta.label }}</span>
                <ArrowDown :size="15" :stroke-width="2" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure class="fitx-hero__media">
            <img
              class="fitx-hero__img"
              :src="FITX_PAGE_CONTENT.hero.imageSrc"
              :alt="FITX_PAGE_CONTENT.hero.imageAlt"
              :width="FITX_PAGE_CONTENT.hero.imageWidth"
              :height="FITX_PAGE_CONTENT.hero.imageHeight"
              loading="eager"
              decoding="sync"
              fetchpriority="high"
            />
          </figure>
        </div>
      </div>
    </section>

    <!-- 2. Các môn tập: Kháng Lực Độ Dáng nổi bật + các môn còn lại trên fitx.vn -->
    <section
      :id="FITX_PAGE_CONTENT.programs.id"
      class="fitx-band fitx-band--surface"
      aria-labelledby="fitx-programs-heading"
    >
      <div class="container fitx-shell">
        <header class="fitx-head">
          <div class="fitx-head__left">
            <span class="fitx-rule" aria-hidden="true"></span>
            <p class="fitx-eyebrow">{{ FITX_PAGE_CONTENT.programs.eyebrow }}</p>
            <h2 id="fitx-programs-heading" class="fitx-title">
              {{ FITX_PAGE_CONTENT.programs.heading }}
            </h2>
          </div>

          <a
            class="fitx-ext-link"
            :href="FITX_PAGE_CONTENT.programs.allProgramsUrl"
            target="_blank"
            rel="noopener noreferrer"
            data-fitx-all-programs="true"
          >
            <span>{{ FITX_PAGE_CONTENT.programs.allProgramsLabel }}</span>
            <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
          </a>
        </header>

        <!-- Thẻ nổi bật: Kháng Lực Độ Dáng -->
        <article class="fitx-spotlight" data-fitx-spotlight="khang-luc-do-dang">
          <figure class="fitx-spotlight__media">
            <img
              class="fitx-spotlight__img"
              :src="FITX_PAGE_CONTENT.programs.spotlight.imageSrc"
              :alt="FITX_PAGE_CONTENT.programs.spotlight.imageAlt"
              :width="FITX_PAGE_CONTENT.programs.spotlight.imageWidth"
              :height="FITX_PAGE_CONTENT.programs.spotlight.imageHeight"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div class="fitx-spotlight__body">
            <div class="fitx-spotlight__badges">
              <span class="fitx-pill fitx-pill--accent">{{ FITX_PAGE_CONTENT.programs.spotlight.badge }}</span>
              <span class="fitx-pill fitx-pill--open">{{ FITX_PAGE_CONTENT.programs.spotlight.status }}</span>
            </div>
            <h3 class="fitx-spotlight__title">{{ FITX_PAGE_CONTENT.programs.spotlight.name }}</h3>
            <p class="fitx-spotlight__desc">{{ FITX_PAGE_CONTENT.programs.spotlight.summary }}</p>
            <ul class="fitx-checks">
              <li v-for="(item, idx) in FITX_PAGE_CONTENT.programs.spotlight.highlights" :key="idx">
                <Check class="fitx-checks__icon" :size="15" :stroke-width="2" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </article>

        <!-- Các môn và hình thức còn lại -->
        <ul class="fitx-programs-grid">
          <li
            v-for="prog in FITX_PAGE_CONTENT.programs.items"
            :key="prog.id"
            class="fitx-program-card"
            :data-fitx-program="prog.id"
          >
            <figure class="fitx-program-card__media">
              <img
                class="fitx-program-card__img"
                :src="prog.imageSrc"
                :alt="prog.imageAlt"
                :width="prog.imageWidth"
                :height="prog.imageHeight"
                :style="{ objectPosition: prog.imageObjectPosition ?? '50% 35%' }"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div class="fitx-program-card__body">
              <span
                class="fitx-pill"
                :class="prog.status === 'Đang mở lớp' ? 'fitx-pill--open' : 'fitx-pill--pending'"
              >
                {{ prog.status }}
              </span>
              <h3 class="fitx-program-card__title">{{ prog.name }}</h3>
              <p class="fitx-program-card__desc">{{ prog.description }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. Khóa đào tạo K1–K11 ở giữa trang -->
    <section
      :id="FITX_PAGE_CONTENT.trainings.id"
      class="fitx-band fitx-band--blush"
      aria-labelledby="fitx-training-heading"
    >
      <div class="container fitx-shell">
        <header class="fitx-head">
          <div class="fitx-head__left">
            <span class="fitx-rule" aria-hidden="true"></span>
            <p class="fitx-eyebrow">{{ FITX_PAGE_CONTENT.trainings.eyebrow }}</p>
            <h2 id="fitx-training-heading" class="fitx-title">
              {{ FITX_PAGE_CONTENT.trainings.heading }}
            </h2>
            <p class="fitx-intro">{{ FITX_PAGE_CONTENT.trainings.intro }}</p>
          </div>
        </header>

        <div class="fitx-two-grid">
          <article
            v-for="item in FITX_PAGE_CONTENT.trainings.items"
            :key="item.id"
            class="fitx-training-card"
            :data-fitx-training="item.id"
          >
            <figure class="fitx-training-card__media">
              <img
                class="fitx-training-card__img"
                :src="item.imageSrc"
                :alt="item.imageAlt"
                :width="item.imageWidth"
                :height="item.imageHeight"
                :style="{ objectPosition: item.imageObjectPosition ?? '50% 35%' }"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div class="fitx-training-card__body">
              <div class="fitx-spotlight__badges">
                <span class="fitx-pill fitx-pill--accent">{{ item.batchLabel }}</span>
                <span class="fitx-pill fitx-pill--open">{{ item.status }}</span>
              </div>
              <h3 class="fitx-training-card__title">{{ item.title }}</h3>
              <p class="fitx-training-card__desc">{{ item.summary }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. Sự kiện sắp diễn ra: Thẻ riêng cho K12 -->
    <section
      :id="FITX_PAGE_CONTENT.upcomingK12.id"
      class="fitx-band fitx-band--surface"
      aria-labelledby="fitx-k12-heading"
    >
      <div class="container fitx-shell">
        <article class="fitx-k12-card" data-fitx-k12="true">
          <div class="fitx-k12-card__copy">
            <span class="fitx-pill fitx-pill--pending">{{ FITX_PAGE_CONTENT.upcomingK12.badge }}</span>
            <p class="fitx-eyebrow">{{ FITX_PAGE_CONTENT.upcomingK12.eyebrow }}</p>
            <h2 id="fitx-k12-heading" class="fitx-title">
              {{ FITX_PAGE_CONTENT.upcomingK12.heading }}
            </h2>
            <p class="fitx-intro">{{ FITX_PAGE_CONTENT.upcomingK12.summary }}</p>

            <dl
              v-if="FITX_PAGE_CONTENT.upcomingK12.schedule || FITX_PAGE_CONTENT.upcomingK12.location"
              class="fitx-k12-meta"
            >
              <div v-if="FITX_PAGE_CONTENT.upcomingK12.schedule">
                <dt>Lịch dự kiến</dt>
                <dd>{{ FITX_PAGE_CONTENT.upcomingK12.schedule }}</dd>
              </div>
              <div v-if="FITX_PAGE_CONTENT.upcomingK12.location">
                <dt>Địa điểm</dt>
                <dd>{{ FITX_PAGE_CONTENT.upcomingK12.location }}</dd>
              </div>
            </dl>
          </div>

          <div class="fitx-k12-card__actions">
            <a
              v-if="
                FITX_PAGE_CONTENT.upcomingK12.schedule &&
                FITX_PAGE_CONTENT.upcomingK12.location &&
                FITX_PAGE_CONTENT.upcomingK12.registrationUrl
              "
              class="fitx-btn fitx-btn--primary"
              :href="FITX_PAGE_CONTENT.upcomingK12.registrationUrl"
              target="_blank"
              rel="noopener noreferrer"
              data-fitx-k12-cta="register"
            >
              <span>{{ FITX_PAGE_CONTENT.upcomingK12.registerCtaLabel }}</span>
              <span class="fitx-btn__icon" aria-hidden="true">
                <ArrowUpRight :size="16" :stroke-width="2" />
              </span>
            </a>

            <button
              v-else
              type="button"
              class="fitx-btn fitx-btn--primary"
              data-fitx-k12-cta="inquiry"
              @click="
                handleOpenModal(
                  'co-van-khoi-nghiep',
                  FITX_PAGE_CONTENT.upcomingK12.inquiryPrefill,
                  $event
                )
              "
            >
              <span>{{ FITX_PAGE_CONTENT.upcomingK12.inquiryCtaLabel }}</span>
              <span class="fitx-btn__icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- 5. Câu chuyện HLV + link tới https://fitx.vn/coaches -->
    <section
      :id="FITX_PAGE_CONTENT.coaches.id"
      class="fitx-band fitx-band--blush"
      aria-labelledby="fitx-coaches-heading"
    >
      <div class="container fitx-shell">
        <header class="fitx-head">
          <div class="fitx-head__left">
            <span class="fitx-rule" aria-hidden="true"></span>
            <p class="fitx-eyebrow">{{ FITX_PAGE_CONTENT.coaches.eyebrow }}</p>
            <h2 id="fitx-coaches-heading" class="fitx-title">
              {{ FITX_PAGE_CONTENT.coaches.heading }}
            </h2>
            <p class="fitx-intro">{{ FITX_PAGE_CONTENT.coaches.rosterNote }}</p>
          </div>

          <a
            class="fitx-ext-link"
            :href="FITX_PAGE_CONTENT.coaches.allCoachesUrl"
            target="_blank"
            rel="noopener noreferrer"
            data-fitx-coaches-link="true"
          >
            <span>{{ FITX_PAGE_CONTENT.coaches.allCoachesLabel }}</span>
            <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
          </a>
        </header>

        <div class="fitx-two-grid">
          <article
            v-for="coach in FITX_PAGE_CONTENT.coaches.items"
            :key="coach.id"
            class="fitx-coach-card"
            :data-fitx-coach="coach.id"
          >
            <figure class="fitx-coach-card__media">
              <img
                class="fitx-coach-card__img"
                :src="coach.imageSrc"
                :alt="coach.imageAlt"
                :width="coach.imageWidth"
                :height="coach.imageHeight"
                :style="{ objectPosition: coach.imageObjectPosition ?? '50% 20%' }"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div class="fitx-coach-card__body">
              <h3 class="fitx-coach-card__name">{{ coach.name }}</h3>
              <p class="fitx-coach-card__role">{{ coach.role }}</p>
              <p class="fitx-coach-card__meta"><strong>Bộ môn:</strong> {{ coach.disciplines }}</p>
              <p class="fitx-coach-card__meta"><strong>Cột mốc:</strong> {{ coach.milestone }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 6. Hệ thống phòng tập gần cuối trang -->
    <section
      :id="FITX_PAGE_CONTENT.gyms.id"
      class="fitx-band fitx-band--surface"
      aria-labelledby="fitx-gyms-heading"
    >
      <div class="container fitx-shell">
        <header class="fitx-head">
          <div class="fitx-head__left">
            <span class="fitx-rule" aria-hidden="true"></span>
            <p class="fitx-eyebrow">{{ FITX_PAGE_CONTENT.gyms.eyebrow }}</p>
            <div class="fitx-gyms-title-row">
              <h2 id="fitx-gyms-heading" class="fitx-title">
                {{ FITX_PAGE_CONTENT.gyms.heading }}
              </h2>
              <span class="fitx-gyms-scale" data-fitx-gyms-scale="true">
                {{ FITX_PAGE_CONTENT.gyms.scaleHighlight }}
              </span>
            </div>
            <p class="fitx-intro">{{ FITX_PAGE_CONTENT.gyms.note }}</p>
          </div>
        </header>

        <ul class="fitx-gyms-grid" data-fitx-gyms-grid="true">
          <li
            v-for="branch in FITX_PAGE_CONTENT.gyms.branches"
            :key="branch.id"
            class="fitx-gym-card"
            :data-fitx-gym="branch.id"
          >
            <div class="fitx-gym-card__top">
              <MapPin class="fitx-gym-card__pin" :size="16" :stroke-width="1.9" aria-hidden="true" />
              <div class="fitx-gym-card__info">
                <h3 class="fitx-gym-card__name">{{ branch.name }}</h3>
                <p class="fitx-gym-card__addr">{{ branch.address }}</p>
              </div>
            </div>

            <a
              class="fitx-gym-card__dir"
              :href="branch.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              :data-fitx-gym-dir="branch.id"
            >
              <span>Chỉ đường</span>
              <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>

    <!-- 7. Cuối trang: Hai lựa chọn Tìm lớp tập phù hợp & Tìm hiểu đào tạo HLV -->
    <section
      :id="FITX_PAGE_CONTENT.bottomChoices.id"
      class="fitx-band fitx-band--blush fitx-bottom"
      aria-labelledby="fitx-bottom-heading"
    >
      <div class="container fitx-shell">
        <h2 id="fitx-bottom-heading" class="fitx-title fitx-title--center">
          {{ FITX_PAGE_CONTENT.bottomChoices.heading }}
        </h2>

        <div class="fitx-two-grid">
          <article class="fitx-choice-card">
            <h3 class="fitx-choice-card__title">
              {{ FITX_PAGE_CONTENT.bottomChoices.findClass.title }}
            </h3>
            <p class="fitx-choice-card__desc">
              {{ FITX_PAGE_CONTENT.bottomChoices.findClass.description }}
            </p>
            <button
              type="button"
              class="fitx-btn fitx-btn--primary"
              data-fitx-bottom-cta="find-class"
              @click="
                handleOpenModal(
                  FITX_PAGE_CONTENT.bottomChoices.findClass.topic,
                  FITX_PAGE_CONTENT.bottomChoices.findClass.prefill,
                  $event
                )
              "
            >
              <span>{{ FITX_PAGE_CONTENT.bottomChoices.findClass.title }}</span>
              <span class="fitx-btn__icon" aria-hidden="true">
                <ArrowRight :size="16" :stroke-width="2" />
              </span>
            </button>
          </article>

          <article class="fitx-choice-card">
            <h3 class="fitx-choice-card__title">
              {{ FITX_PAGE_CONTENT.bottomChoices.trainerTraining.title }}
            </h3>
            <p class="fitx-choice-card__desc">
              {{ FITX_PAGE_CONTENT.bottomChoices.trainerTraining.description }}
            </p>
            <button
              type="button"
              class="fitx-btn fitx-btn--secondary"
              data-fitx-bottom-cta="trainer-training"
              @click="
                handleOpenModal(
                  FITX_PAGE_CONTENT.bottomChoices.trainerTraining.topic,
                  FITX_PAGE_CONTENT.bottomChoices.trainerTraining.prefill,
                  $event
                )
              "
            >
              <span>{{ FITX_PAGE_CONTENT.bottomChoices.trainerTraining.title }}</span>
              <ArrowRight :size="16" :stroke-width="2" aria-hidden="true" />
            </button>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.fitx-page {
  background: var(--color-paper);
  min-height: calc(100svh - var(--header-height));
}

.fitx-shell {
  width: 100%;
  max-width: 68rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(1.5rem, 3vw, 2.25rem);
}

/* 1. Hero tông đen – hồng */
.fitx-hero {
  background: var(--color-video-stage-bg);
  color: var(--color-hero-overlay-ink);
  padding-block: clamp(1.75rem, 4vw, 3.25rem);
}

.fitx-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.5rem, 3.5vw, 2.5rem);
  align-items: center;
}

.fitx-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  min-width: 0;
}

.fitx-back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem 0.25rem 0.5rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-modal-close-border);
  background: var(--color-modal-close-bg);
  color: var(--color-stage-ink);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  text-decoration: none;
}

.fitx-hero__eyebrow {
  margin: var(--space-2xs) 0 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.fitx-hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.5vw + 1rem, 2.875rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-hero-overlay-ink);
}

.fitx-hero__subtitle {
  margin: 0;
  font-family: var(--font-body);
  font-size: clamp(0.96875rem, 0.3vw + 0.9rem, 1.0625rem);
  line-height: 1.65;
  color: var(--color-stage-meta);
  max-width: 54ch;
}

.fitx-hero__actions {
  margin-top: var(--space-xs);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.fitx-hero__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-modal-close-border);
}

.fitx-hero__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Nút */
.fitx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  min-height: 3rem;
  padding: var(--space-2xs) var(--space-md);
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}

.fitx-btn--primary {
  padding-inline: var(--space-lg) var(--space-xs);
  border: 1px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);
}

.fitx-btn--outline-dark {
  padding-inline: var(--space-lg);
  border: 1px solid var(--color-stage-ink);
  background: transparent;
  color: var(--color-stage-ink);
}

.fitx-btn--secondary {
  padding-inline: var(--space-lg);
  border: 1px solid var(--color-ink-2);
  background: var(--color-surface-white);
  color: var(--color-ink);
}

.fitx-btn__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: var(--color-paper);
  flex-shrink: 0;
}

/* Sections nền sáng */
.fitx-band {
  border-top: var(--rule-hairline);
  padding-block: clamp(2.5rem, 4.8vw, 4.25rem);
  scroll-margin-top: calc(var(--header-height) + var(--space-xs));
}

.fitx-band--surface {
  background: var(--color-paper);
}

.fitx-band--blush {
  background: var(--color-paper-blush);
}

.fitx-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-md);
}

.fitx-head__left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  max-width: 48rem;
}

.fitx-rule {
  display: block;
  width: 2.5rem;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
}

.fitx-eyebrow {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-brand-given);
}

.fitx-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.8vw + 0.875rem, 2.25rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 72, 'SOFT' 30;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.fitx-title--center {
  text-align: center;
}

.fitx-intro {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.66;
  color: var(--color-ink-2);
}

.fitx-ext-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-brand-given);
  text-decoration: none;
  border-bottom: 1.5px solid currentColor;
}

.fitx-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.625rem;
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.3;
}

.fitx-pill--accent {
  background: var(--color-accent-soft);
  border: 1px solid var(--color-status-preview-border);
  color: var(--color-brand-given);
}

.fitx-pill--open {
  background: var(--color-status-success-bg);
  border: 1px solid var(--color-status-success-border);
  color: var(--color-status-success);
}

.fitx-pill--pending {
  background: var(--color-paper-2);
  border: var(--rule-hairline);
  color: var(--color-ink-2);
}

/* Spotlight */
.fitx-spotlight {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.25rem, 3vw, 2rem);
  padding: clamp(1.25rem, 3vw, 1.875rem);
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  align-items: center;
}

.fitx-spotlight__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-paper-2);
}

.fitx-spotlight__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fitx-spotlight__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
}

.fitx-spotlight__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.fitx-spotlight__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 0.9vw + 0.95rem, 1.625rem);
  font-weight: 500;
  color: var(--color-ink);
}

.fitx-spotlight__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-ink-2);
}

.fitx-checks {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
}

.fitx-checks li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-xs);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-ink);
}

.fitx-checks__icon {
  color: var(--color-brand-given);
  margin-top: 0.2rem;
}

/* Lưới môn tập */
.fitx-programs-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2.25vw, 1.5rem);
}

.fitx-program-card,
.fitx-training-card,
.fitx-coach-card,
.fitx-choice-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-card), var(--edge-highlight);
  overflow: hidden;
  min-width: 0;
}

.fitx-program-card__media,
.fitx-training-card__media,
.fitx-coach-card__media {
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-paper-2);
  overflow: hidden;
}

.fitx-program-card__img,
.fitx-training-card__img,
.fitx-coach-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fitx-program-card__body,
.fitx-training-card__body,
.fitx-coach-card__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  padding: clamp(1.125rem, 2.5vw, 1.5rem);
}

.fitx-program-card__title,
.fitx-training-card__title,
.fitx-coach-card__name,
.fitx-choice-card__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 0.55vw + 0.96rem, 1.3125rem);
  font-weight: 500;
  color: var(--color-ink);
}

.fitx-program-card__desc,
.fitx-training-card__desc,
.fitx-coach-card__meta,
.fitx-choice-card__desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.62;
  color: var(--color-ink-2);
}

.fitx-coach-card__role {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-brand-given);
}

.fitx-two-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.125rem, 2.5vw, 1.75rem);
}

/* K12 */
.fitx-k12-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  padding: clamp(1.375rem, 3vw, 2rem);
  border-radius: var(--radius-lg);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  box-shadow: var(--shadow-card);
}

.fitx-k12-card__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
  max-width: 44rem;
}

.fitx-k12-meta {
  margin: var(--space-xs) 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-lg);
}

.fitx-k12-meta dt {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-muted);
}

.fitx-k12-meta dd {
  margin: 0;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
}

/* Hệ thống phòng tập */
.fitx-gyms-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm);
}

.fitx-gyms-scale {
  display: inline-flex;
  align-items: center;
  padding: 0.3125rem 0.875rem;
  border-radius: var(--radius-pill);
  background: var(--color-powder-pink);
  border: 1px solid var(--color-status-preview-border);
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.5vw + 0.925rem, 1.25rem);
  font-weight: 600;
  font-variation-settings: 'opsz' 48, 'SOFT' 25;
  line-height: 1.2;
  color: var(--color-brand-given);
}

.fitx-gyms-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-sm);
}

.fitx-gym-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.4375rem;
  padding: 0.75rem 0.9375rem;
  border-radius: var(--radius-md);
  background: var(--color-card-blush-white);
  border: 1px solid var(--color-card-border);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
  min-width: 0;
}

.fitx-gym-card__top {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 0.4375rem;
  width: 100%;
  min-width: 0;
}

.fitx-gym-card__pin {
  color: var(--color-brand-given);
  margin-top: 0.15rem;
}

.fitx-gym-card__info {
  display: flex;
  flex-direction: column;
  gap: 0.1875rem;
  min-width: 0;
}

.fitx-gym-card__name {
  margin: 0;
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.32;
  color: var(--color-ink);
  overflow-wrap: break-word;
}

.fitx-gym-card__addr {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.45;
  color: var(--color-ink-2);
  overflow-wrap: break-word;
}

.fitx-gym-card__dir {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-brand-given);
  text-decoration: none;
  border-bottom: 1px solid currentColor;
}

/* Hai lựa chọn cuối trang */
.fitx-bottom {
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
}

.fitx-choice-card {
  padding: clamp(1.375rem, 3vw, 1.875rem);
  align-items: flex-start;
  gap: var(--space-sm);
}

.fitx-choice-card .fitx-btn {
  margin-top: auto;
}

@media (min-width: 48rem) {
  .fitx-hero__grid {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
  }

  .fitx-spotlight {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  }

  .fitx-programs-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .fitx-two-grid,
  .fitx-gyms-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .fitx-k12-card {
    flex-direction: row;
    align-items: center;
  }
}

@media (min-width: 60rem) {
  .fitx-programs-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .fitx-gyms-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
