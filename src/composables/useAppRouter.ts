import { nextTick, readonly, ref } from 'vue'
import {
  VIDEO_SERIES_BASE_PATH,
  INSPIRE_WELLNESS_BASE_PATH,
  findInspireWellnessEpisodeBySlug,
} from '../config/inspireWellness'
import {
  INSPIRE_WEALTH_BASE_PATH,
  INSPIRE_WEALTH_BUSINESS_PATH,
  INSPIRE_WEALTH_FITX_PATH,
  INSPIRE_WEALTH_NANG_PATH,
} from '../config/inspireWealth'
import {
  NANG_WELLNESS_BASE_PATH,
  NANG_WELLNESS_BOOKING_HREF,
  NANG_WELLNESS_BOOKING_SECTION_ID,
} from '../config/nangWellness'
import { BLOG_BASE_PATH, findBlogPostMetaBySlug } from '../config/blogRoutes'
import { ABOUT_BASE_PATH } from '../config/siteContent'
import { syncContactIntentFromLocation } from './useContactNavigation'

export type AppRoute =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'video-series' }
  | { name: 'inspire-wellness' }
  | { name: 'inspire-wellness-detail'; slug: string }
  | { name: 'inspire-wealth' }
  | { name: 'inspire-wealth-fitx' }
  | { name: 'inspire-wealth-nang' }
  | { name: 'inspire-wealth-business' }
  | { name: 'nang-wellness' }
  | { name: 'blog' }
  | { name: 'blog-detail'; slug: string }

function isLegacyNangBookingPath(pathname: string): boolean {
  return (pathname.replace(/\/+$/, '') || '/') === '/nang-wellness/dat-lich'
}

function parsePathname(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') {
    return { name: 'home' }
  }
  if (clean === '/ve-khanh-ly') {
    return { name: 'about' }
  }
  if (clean === '/video-series') {
    return { name: 'video-series' }
  }
  if (clean === '/inspire-wealth/fitx') {
    return { name: 'inspire-wealth-fitx' }
  }
  if (clean === '/inspire-wealth/nang-wellness') {
    return { name: 'inspire-wealth-nang' }
  }
  if (clean === '/inspire-wealth/hoc-kinh-doanh-online') {
    return { name: 'inspire-wealth-business' }
  }
  if (clean === '/inspire-wealth') {
    return { name: 'inspire-wealth' }
  }
  if (clean === '/nang-wellness/dat-lich' || clean === '/nang-wellness') {
    return { name: 'nang-wellness' }
  }
  if (clean === '/blog') {
    return { name: 'blog' }
  }
  const blogDetailMatch = clean.match(/^\/blog\/([^/]+)$/)
  if (blogDetailMatch?.[1]) {
    return {
      name: 'blog-detail',
      slug: decodeURIComponent(blogDetailMatch[1]),
    }
  }
  if (clean === '/inspire-wellness') {
    return { name: 'inspire-wellness' }
  }
  const detailMatch = clean.match(/^\/inspire-wellness\/([^/]+)$/)
  if (detailMatch?.[1]) {
    return {
      name: 'inspire-wellness-detail',
      slug: decodeURIComponent(detailMatch[1]),
    }
  }
  return { name: 'home' }
}

function updateDocumentTitleForRoute(route: AppRoute) {
  if (typeof document === 'undefined') return
  if (route.name === 'home') {
    document.title = 'Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'about') {
    document.title = 'Về Khánh Ly — Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'video-series') {
    document.title = 'Video Series — Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'inspire-wealth') {
    document.title = 'Inspire Wealth — Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'inspire-wealth-fitx') {
    document.title = 'FitX — Inspire Wealth | Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'inspire-wealth-nang') {
    document.title = 'Mô hình Nắng Wellness — Inspire Wealth | Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'inspire-wealth-business') {
    document.title = 'Học kinh doanh online — Inspire Wealth | Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'nang-wellness') {
    document.title = 'Nắng Wellness — Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'inspire-wellness') {
    document.title = 'Inspire Wellness — Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'blog') {
    document.title = 'Blog — Nguyễn Khánh Ly'
    return
  }
  if (route.name === 'blog-detail') {
    const post = findBlogPostMetaBySlug(route.slug)
    document.title = post
      ? `${post.title} — Blog | Nguyễn Khánh Ly`
      : 'Blog — Nguyễn Khánh Ly'
    return
  }
  const ep = findInspireWellnessEpisodeBySlug(route.slug)
  document.title = ep
    ? `${ep.title} — Video Series | Nguyễn Khánh Ly`
    : 'Video Series — Nguyễn Khánh Ly'
}

const currentRouteState = ref<AppRoute>(
  typeof window !== 'undefined' ? parsePathname(window.location.pathname) : { name: 'home' }
)

let popstateBound = false

function ensureRouterListener() {
  if (popstateBound || typeof window === 'undefined') return
  popstateBound = true

  if (isLegacyNangBookingPath(window.location.pathname)) {
    window.history.replaceState({}, '', NANG_WELLNESS_BOOKING_HREF)
    nextTick().then(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(NANG_WELLNESS_BOOKING_SECTION_ID)?.scrollIntoView({
          behavior: 'instant',
          block: 'start',
        })
      })
    })
  }

  updateDocumentTitleForRoute(currentRouteState.value)

  window.addEventListener('popstate', () => {
    if (isLegacyNangBookingPath(window.location.pathname)) {
      window.history.replaceState({}, '', NANG_WELLNESS_BOOKING_HREF)
    }
    currentRouteState.value = parsePathname(window.location.pathname)
    updateDocumentTitleForRoute(currentRouteState.value)
  })
}

export function shouldInterceptClick(event?: MouseEvent): boolean {
  if (!event) return true
  if (event.defaultPrevented) return false
  if (event.button !== 0) return false
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
  return true
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Chuyển trang nội bộ (ví dụ `/`, `/inspire-wellness/`, `/inspire-wellness/<slug>/` hoặc `/#talks`).
 */
export async function navigateApp(href: string, event?: MouseEvent): Promise<void> {
  if (typeof window === 'undefined') return
  if (!shouldInterceptClick(event)) return

  const url = new URL(href, window.location.origin)
  if (url.origin !== window.location.origin) return

  event?.preventDefault()

  const nextRoute = parsePathname(url.pathname)
  const targetHash = isLegacyNangBookingPath(url.pathname)
    ? `#${NANG_WELLNESS_BOOKING_SECTION_ID}`
    : url.hash

  const normalizedPathname =
    nextRoute.name === 'home'
      ? '/'
      : nextRoute.name === 'about'
        ? ABOUT_BASE_PATH
        : nextRoute.name === 'video-series'
          ? VIDEO_SERIES_BASE_PATH
          : nextRoute.name === 'inspire-wealth'
            ? INSPIRE_WEALTH_BASE_PATH
            : nextRoute.name === 'inspire-wealth-fitx'
              ? INSPIRE_WEALTH_FITX_PATH
              : nextRoute.name === 'inspire-wealth-nang'
                ? INSPIRE_WEALTH_NANG_PATH
                : nextRoute.name === 'inspire-wealth-business'
                  ? INSPIRE_WEALTH_BUSINESS_PATH
                  : nextRoute.name === 'nang-wellness'
                    ? NANG_WELLNESS_BASE_PATH
                    : nextRoute.name === 'blog'
              ? BLOG_BASE_PATH
              : nextRoute.name === 'blog-detail'
                ? `${BLOG_BASE_PATH}${nextRoute.slug}/`
                : nextRoute.name === 'inspire-wellness'
                  ? INSPIRE_WELLNESS_BASE_PATH
                  : `${INSPIRE_WELLNESS_BASE_PATH}${nextRoute.slug}/`

  const nextFullUrl = `${normalizedPathname}${targetHash}`
  const currentFullUrl = `${window.location.pathname}${window.location.hash}`

  if (nextFullUrl !== currentFullUrl) {
    window.history.pushState({}, '', nextFullUrl)
  }

  const routeChanged =
    currentRouteState.value.name !== nextRoute.name ||
    (currentRouteState.value.name === 'inspire-wellness-detail' &&
      nextRoute.name === 'inspire-wellness-detail' &&
      currentRouteState.value.slug !== nextRoute.slug) ||
    (currentRouteState.value.name === 'blog-detail' &&
      nextRoute.name === 'blog-detail' &&
      currentRouteState.value.slug !== nextRoute.slug)

  currentRouteState.value = nextRoute
  updateDocumentTitleForRoute(nextRoute)

  if (targetHash && targetHash.length > 1) {
    syncContactIntentFromLocation()
  }

  await nextTick()

  if (targetHash && targetHash.length > 1) {
    const rawId = targetHash.slice(1).split('?')[0] ?? ''
    const scrollBehavior: ScrollBehavior =
      routeChanged || prefersReducedMotion() ? 'instant' : 'smooth'
    const scrollToTarget = () => {
      const el = rawId ? document.getElementById(rawId) : null
      if (!el) return false
      el.scrollIntoView({
        behavior: scrollBehavior,
        block: 'start',
      })
      return true
    }

    if (scrollToTarget()) {
      if (routeChanged) {
        window.requestAnimationFrame(() => {
          scrollToTarget()
        })
      }
      return
    }
  }

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: routeChanged || prefersReducedMotion() ? 'instant' : 'smooth',
  })
}

export function scrollCurrentPageToTop(event?: MouseEvent): void {
  if (typeof window === 'undefined') return
  if (!shouldInterceptClick(event)) return
  event?.preventDefault()
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}

export function useAppRouter() {
  ensureRouterListener()
  return {
    currentRoute: readonly(currentRouteState),
    navigateApp,
    scrollCurrentPageToTop,
  }
}

