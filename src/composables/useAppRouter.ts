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
import {
  SUCCESS_STORIES_BASE_PATH,
  findSuccessStoryMetaBySlug,
} from '../config/successStoriesRoutes'
import { ABOUT_BASE_PATH } from '../config/siteContent'
import { buildOgImageUrl, buildSeoUrl } from '../config/siteSeo'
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
  | { name: 'success-stories' }
  | { name: 'success-story-detail'; slug: string }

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
  if (clean === '/cau-chuyen-thanh-cong') {
    return { name: 'success-stories' }
  }
  const storyDetailMatch = clean.match(/^\/cau-chuyen-thanh-cong\/([^/]+)$/)
  if (storyDetailMatch?.[1]) {
    return {
      name: 'success-story-detail',
      slug: decodeURIComponent(storyDetailMatch[1]),
    }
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

function setRouteHeadMeta(title: string, description: string, canonicalPath: string) {
  if (typeof document === 'undefined') return
  const canonicalUrl = buildSeoUrl(canonicalPath)
  const ogImageUrl = buildOgImageUrl()

  document.title = title

  const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (descEl) descEl.content = description

  const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonicalEl) canonicalEl.href = canonicalUrl

  const ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
  if (ogUrlEl) ogUrlEl.content = canonicalUrl

  const ogTitleEl = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
  if (ogTitleEl) ogTitleEl.content = title

  const ogDescEl = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
  if (ogDescEl) ogDescEl.content = description

  const ogImageEl = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
  if (ogImageEl) ogImageEl.content = ogImageUrl

  const twTitleEl = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')
  if (twTitleEl) twTitleEl.content = title

  const twDescEl = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')
  if (twDescEl) twDescEl.content = description

  const twImageEl = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]')
  if (twImageEl) twImageEl.content = ogImageUrl
}

function updateDocumentTitleForRoute(route: AppRoute) {
  if (typeof document === 'undefined') return
  if (route.name === 'home') {
    setRouteHeadMeta(
      'Nguyễn Khánh Ly | Nhà sáng lập FitX và Nắng Wellness',
      'Website của Nguyễn Khánh Ly, nhà sáng lập FitX và Nắng Wellness. Khám phá nội dung về chăm sóc sức khỏe chủ động, đào tạo và cố vấn khởi nghiệp.',
      '/'
    )
    return
  }
  if (route.name === 'about') {
    setRouteHeadMeta(
      'Về Nguyễn Khánh Ly | FitX và Nắng Wellness',
      'Nguyễn Khánh Ly — Nhà sáng lập FitX và Nắng Wellness. Doanh nhân, ThS. Dược sĩ, cố vấn và nhà đào tạo về chăm sóc sức khỏe chủ động và khởi nghiệp.',
      '/ve-khanh-ly/'
    )
    return
  }
  if (route.name === 'video-series') {
    setRouteHeadMeta(
      'Video Series — Nguyễn Khánh Ly',
      'Video từ Khánh Ly về sức khỏe chủ động, kinh doanh và khởi nghiệp.',
      '/video-series/'
    )
    return
  }
  if (route.name === 'inspire-wealth') {
    setRouteHeadMeta(
      'Inspire Wealth — Nguyễn Khánh Ly',
      'Kinh doanh và khởi nghiệp trong lĩnh vực sức khỏe cùng Nguyễn Khánh Ly — Học kinh doanh online, FitX và Nắng Wellness.',
      '/inspire-wealth/'
    )
    return
  }
  if (route.name === 'inspire-wealth-fitx') {
    setRouteHeadMeta(
      'FitX — Inspire Wealth | Nguyễn Khánh Ly',
      'Tìm hiểu mô hình tập kháng lực theo nhạc cùng FitX, các môn tập, khóa đào tạo HLV K1–K12 và hệ thống 50+ cơ sở.',
      '/inspire-wealth/fitx/'
    )
    return
  }
  if (route.name === 'inspire-wealth-nang') {
    setRouteHeadMeta(
      'Mô hình Nắng Wellness — Inspire Wealth | Nguyễn Khánh Ly',
      'Tìm hiểu mô hình không gian dưỡng sinh Nắng Wellness và cơ hội hợp tác cùng Khánh Ly.',
      '/inspire-wealth/nang-wellness/'
    )
    return
  }
  if (route.name === 'inspire-wealth-business') {
    setRouteHeadMeta(
      'Học kinh doanh online — Inspire Wealth | Nguyễn Khánh Ly',
      'Bắt đầu kinh doanh trong lĩnh vực sức khỏe cùng Nguyễn Khánh Ly: xác định khách hàng, xây dựng dịch vụ đầu tiên và thử ý tưởng.',
      '/inspire-wealth/hoc-kinh-doanh-online/'
    )
    return
  }
  if (route.name === 'nang-wellness') {
    setRouteHeadMeta(
      'Nắng Wellness — Nguyễn Khánh Ly',
      'Nắng Wellness — Gieo nắng lành, chạm yêu thương. Không gian dưỡng sinh chủ động và đặt lịch trải nghiệm tại Hà Đông, Hà Nội.',
      '/nang-wellness/'
    )
    return
  }
  if (route.name === 'inspire-wellness') {
    setRouteHeadMeta(
      'Inspire Wellness — Nguyễn Khánh Ly',
      'Tư vấn dinh dưỡng và chăm sóc sức khỏe 1:1 cùng Nguyễn Khánh Ly — các gói chăm sóc 7 ngày, 21 ngày và 90 ngày.',
      '/inspire-wellness/'
    )
    return
  }
  if (route.name === 'success-stories') {
    setRouteHeadMeta(
      'Câu chuyện thành công — Nguyễn Khánh Ly',
      'Những câu chuyện của học viên và thành viên đã đồng hành cùng Khánh Ly, từ lớp tập và khóa đào tạo đến những sự kiện của cộng đồng.',
      '/cau-chuyen-thanh-cong/'
    )
    return
  }
  if (route.name === 'success-story-detail') {
    const story = findSuccessStoryMetaBySlug(route.slug)
    setRouteHeadMeta(
      story ? `${story.name} — Câu chuyện thành công | Nguyễn Khánh Ly` : 'Câu chuyện thành công — Nguyễn Khánh Ly',
      story
        ? story.summary
        : 'Những câu chuyện của học viên và thành viên đã đồng hành cùng Khánh Ly, từ lớp tập và khóa đào tạo đến những sự kiện của cộng đồng.',
      story ? `/cau-chuyen-thanh-cong/${story.slug}/` : '/cau-chuyen-thanh-cong/'
    )
    return
  }
  if (route.name === 'blog') {
    setRouteHeadMeta(
      'Blog — Nguyễn Khánh Ly',
      'Bài viết chia sẻ từ Nguyễn Khánh Ly về phát triển bản thân, chăm sóc sức khỏe chủ động và hành trình khởi nghiệp.',
      '/blog/'
    )
    return
  }
  if (route.name === 'blog-detail') {
    const post = findBlogPostMetaBySlug(route.slug)
    setRouteHeadMeta(
      post ? `${post.title} — Blog | Nguyễn Khánh Ly` : 'Blog — Nguyễn Khánh Ly',
      post
        ? post.excerpt
        : 'Bài viết chia sẻ từ Nguyễn Khánh Ly về phát triển bản thân, chăm sóc sức khỏe chủ động và hành trình khởi nghiệp.',
      post ? `/blog/${post.slug}/` : '/blog/'
    )
    return
  }
  const ep = findInspireWellnessEpisodeBySlug(route.slug)
  setRouteHeadMeta(
    ep ? `${ep.title} — Video Series | Nguyễn Khánh Ly` : 'Video Series — Nguyễn Khánh Ly',
    ep
      ? `${ep.title} — Video Series cùng Nguyễn Khánh Ly.`
      : 'Video từ Khánh Ly về sức khỏe chủ động, kinh doanh và khởi nghiệp.',
    ep ? `/inspire-wellness/${ep.slug}/` : '/video-series/'
  )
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
                        : nextRoute.name === 'success-stories'
                          ? SUCCESS_STORIES_BASE_PATH
                          : nextRoute.name === 'success-story-detail'
                            ? `${SUCCESS_STORIES_BASE_PATH}${nextRoute.slug}/`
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

