<script setup lang="ts">
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-vue-next'
import brandLogo from '../assets/images/logo.png'
import { CONTACT_DIRECT_INFO } from '../config/contactForm'
import {
  FOOTER_CONTENT,
  NAV_DESTINATIONS,
  SITE_BRAND,
  type NavDestination,
} from '../config/siteContent'
import {
  navigateApp,
  scrollCurrentPageToTop,
  useAppRouter,
} from '../composables/useAppRouter'

const { currentRoute } = useAppRouter()
const currentYear = new Date().getFullYear()

function isNavItemActive(item: NavDestination): boolean {
  if (currentRoute.value.name === 'home' || currentRoute.value.name === 'about') {
    return item.id === 'about'
  }
  if (
    currentRoute.value.name === 'video-series' ||
    currentRoute.value.name === 'inspire-wellness-detail'
  ) {
    return item.id === 'video-series'
  }
  if (currentRoute.value.name === 'inspire-wellness') {
    return item.id === 'inspire-wellness'
  }
  if (currentRoute.value.name === 'inspire-wealth') {
    return item.id === 'inspire-wealth'
  }
  if (
    currentRoute.value.name === 'success-stories' ||
    currentRoute.value.name === 'success-story-detail'
  ) {
    return item.id === 'success-stories'
  }
  if (currentRoute.value.name === 'blog' || currentRoute.value.name === 'blog-detail') {
    return item.id === 'blog'
  }
  return false
}

function handleBrandClick(event: MouseEvent) {
  if (currentRoute.value.name === 'home') {
    scrollCurrentPageToTop(event)
    return
  }
  void navigateApp(SITE_BRAND.homeHref, event)
}

async function handleNavLinkClick(item: NavDestination, event: MouseEvent) {
  if (item.id === 'about' && currentRoute.value.name === 'home') {
    scrollCurrentPageToTop(event)
    return
  }
  await navigateApp(item.href, event)
}
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <div class="site-footer__groups">
        <!-- Nhóm 1: Thương hiệu -->
        <div class="site-footer__brand-group">
          <a
            class="site-footer__brand"
            :href="SITE_BRAND.homeHref"
            @click="handleBrandClick"
          >
            <img
              class="site-footer__brand-logo"
              :src="brandLogo"
              alt="Logo Nguyễn Khánh Ly"
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
            />
            <strong class="site-footer__brand-name">
              <span class="site-footer__brand-surname">{{ SITE_BRAND.surname }}</span>
              {{ ' ' }}
              <span class="site-footer__brand-given">{{ SITE_BRAND.givenName }}</span>
            </strong>
          </a>

          <p class="site-footer__summary">{{ FOOTER_CONTENT.summary }}</p>
        </div>

        <!-- Nhóm 2: Điều hướng -->
        <nav class="site-footer__nav-group" :aria-label="FOOTER_CONTENT.navigationHeading">
          <h2 class="site-footer__heading">{{ FOOTER_CONTENT.navigationHeading }}</h2>
          <ul class="site-footer__nav-list">
            <li v-for="item in NAV_DESTINATIONS" :key="item.id">
              <a
                class="site-footer__nav-link"
                :class="{ 'is-active': isNavItemActive(item) }"
                :href="item.href"
                :aria-current="isNavItemActive(item) ? 'page' : undefined"
                @click="handleNavLinkClick(item, $event)"
              >
                <span>{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </nav>

        <!-- Nhóm 3: Liên hệ -->
        <div class="site-footer__contact-group">
          <h2 class="site-footer__heading">{{ FOOTER_CONTENT.contactHeading }}</h2>
          <div class="site-footer__contact-actions">
            <a
              class="site-footer__phone"
              :href="CONTACT_DIRECT_INFO.hotlineHref"
              :aria-label="`${FOOTER_CONTENT.phoneAriaPrefix} ${CONTACT_DIRECT_INFO.hotlineDisplay}`"
            >
              <Phone :size="16" :stroke-width="1.9" aria-hidden="true" />
              <span>{{ CONTACT_DIRECT_INFO.hotlineDisplay }}</span>
            </a>

            <a
              class="site-footer__zalo-btn"
              :href="CONTACT_DIRECT_INFO.zaloHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle :size="16" :stroke-width="2" aria-hidden="true" />
              <span>{{ FOOTER_CONTENT.zaloButtonLabel }}</span>
              <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div class="site-footer__bottom">
        <p class="site-footer__copyright">© {{ currentYear }} {{ FOOTER_CONTENT.brand }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--color-paper);
  border-top: var(--rule-hairline);
  padding-block: clamp(2.25rem, 4vw, 3.25rem)
    max(4.75rem, calc(env(safe-area-inset-bottom) + 4.25rem));
}

.site-footer__inner {
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 3vw, 2.5rem);
}

.site-footer__groups {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.75rem, 3vw, 2.5rem);
  align-items: start;
}

.site-footer__brand-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  min-width: 0;
}

.site-footer__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-height: 44px;
  text-decoration: none;
  transition: opacity var(--dur-micro) var(--ease-out);
}

.site-footer__brand-logo {
  display: block;
  height: 2.375rem;
  width: auto;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  background: transparent;
  flex-shrink: 0;
}

.site-footer__brand-name {
  font-family: var(--font-display);
  font-size: clamp(1.0625rem, 0.6vw + 0.92rem, 1.3125rem);
  font-weight: 700;
  font-variation-settings: 'opsz' 36, 'SOFT' 25;
  line-height: 1.15;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.site-footer__brand-surname {
  color: var(--color-brand-surname);
}

.site-footer__brand-given {
  color: var(--color-brand-given);
}

.site-footer__summary {
  margin: 0;
  max-width: 46ch;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--color-ink-2);
}

.site-footer__nav-group,
.site-footer__contact-group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  min-width: 0;
}

.site-footer__heading {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1.3;
  color: var(--color-muted);
}

.site-footer__nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2xs);
}

.site-footer__nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-ink-2);
  text-decoration: none;
  position: relative;
  transition: color var(--dur-micro) var(--ease-out);
}

.site-footer__nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.55rem;
  height: 1.5px;
  background: var(--color-accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--dur-short) var(--ease-out);
}

.site-footer__nav-link.is-active {
  color: var(--color-ink);
}

.site-footer__nav-link.is-active::after {
  transform: scaleX(1);
}

.site-footer__contact-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  min-width: 0;
}

.site-footer__phone {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-height: 44px;
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.3;
  color: var(--color-ink);
  text-decoration: none;
  white-space: nowrap;
  transition: color var(--dur-micro) var(--ease-out);
}

.site-footer__zalo-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  min-height: 44px;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-pill);
  border: 1px solid transparent;
  background: var(--color-accent);
  color: var(--color-accent-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

.site-footer__zalo-btn:active {
  transform: translateY(1px);
}

.site-footer__bottom {
  border-top: var(--rule-hairline);
  padding-top: var(--space-md);
}

.site-footer__copyright {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--color-muted);
}

@media (hover: hover) and (pointer: fine) {
  .site-footer__brand:hover {
    opacity: 0.88;
  }

  .site-footer__nav-link:hover {
    color: var(--color-ink);
  }

  .site-footer__nav-link:hover::after {
    transform: scaleX(1);
  }

  .site-footer__phone:hover {
    color: var(--color-brand-given);
  }

  .site-footer__zalo-btn:hover {
    background: var(--color-accent-hover);
  }
}

@media (min-width: 52rem) {
  .site-footer {
    padding-bottom: clamp(1.75rem, 2.5vw, 2.25rem);
  }

  .site-footer__groups {
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.9fr) minmax(0, 1fr);
    gap: clamp(2rem, 4vw, 4rem);
  }

  .site-footer__brand-logo {
    height: 2.625rem;
  }

  .site-footer__nav-list {
    gap: 0;
  }

  .site-footer__nav-link {
    min-height: 36px;
  }

  .site-footer__nav-link::after {
    bottom: 0.35rem;
  }
}
</style>
