declare const __SITE_URL__: string | undefined

/**
 * Nguồn cấu hình domain SEO duy nhất cho toàn website.
 * Giá trị mặc định hiện tại: https://khanhly.coreplus.vn/
 *
 * Khi đổi miền production sau này:
 * - Cập nhật DEFAULT_SITE_URL tại file này (src/config/siteSeo.ts), HOẶC
 * - Truyền biến môi trường SITE_URL (hoặc VITE_SITE_URL) khi chạy build / deploy.
 */
export const DEFAULT_SITE_URL = 'https://khanhly.coreplus.vn/'

export function normalizeSiteUrl(rawUrl?: string | null): string {
  const trimmed = rawUrl?.trim()
  if (!trimmed) return DEFAULT_SITE_URL
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`
}

export function resolveSiteUrl(envOverride?: string | null): string {
  if (envOverride && envOverride.trim().length > 0) {
    return normalizeSiteUrl(envOverride)
  }
  if (typeof __SITE_URL__ !== 'undefined' && __SITE_URL__) {
    return normalizeSiteUrl(__SITE_URL__)
  }
  return DEFAULT_SITE_URL
}

export const SITE_URL = resolveSiteUrl()

export function buildSeoUrl(routePath: string, siteUrl: string = SITE_URL): string {
  const base = normalizeSiteUrl(siteUrl).replace(/\/+$/, '')
  const normalizedPath = routePath.startsWith('/') ? routePath : `/${routePath}`
  return `${base}${normalizedPath}`
}

export function buildOgImageUrl(siteUrl: string = SITE_URL): string {
  return buildSeoUrl('/og-khanh-ly.jpg', siteUrl)
}
