import fs from 'node:fs'
import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'
import { INSPIRE_WELLNESS_ROUTE_META } from './src/config/inspireWellnessRoutes.ts'
import { BLOG_POST_ROUTE_META, isBlogPostPublished } from './src/config/blogRoutes.ts'
import {
  SUCCESS_STORY_ROUTE_META,
  isSuccessStoryPublished,
} from './src/config/successStoriesRoutes.ts'
import { buildOgImageUrl, buildSeoUrl, resolveSiteUrl } from './src/config/siteSeo.ts'

const RESOLVED_SITE_URL = resolveSiteUrl(process.env.SITE_URL || process.env.VITE_SITE_URL)
const HAS_ENV_SITE_OVERRIDE = Boolean(
  (process.env.SITE_URL && process.env.SITE_URL.trim().length > 0) ||
    (process.env.VITE_SITE_URL && process.env.VITE_SITE_URL.trim().length > 0)
)

interface RouteHtmlOptions {
  title: string
  description: string
  canonicalPath: string
  ogType?: 'website' | 'profile' | 'article'
  jsonLd?: Record<string, unknown> | null
  noindex?: boolean
  prerenderBodyHtml?: string
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildRouteHtml(baseHtml: string, options: RouteHtmlOptions): string {
  const canonicalUrl = buildSeoUrl(options.canonicalPath, RESOLVED_SITE_URL)
  const ogImageUrl = buildOgImageUrl(RESOLVED_SITE_URL)
  const ogType = options.ogType ?? 'website'

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(options.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(options.description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${escapeHtml(ogType)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeHtml(options.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta property="og:description" content="${escapeHtml(options.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeHtml(options.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeHtml(options.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
    )

  if (options.noindex) {
    html = html.replace(
      /<\/head>/,
      '    <meta name="robots" content="noindex, follow" />\n  </head>'
    )
  }

  if (options.jsonLd === null) {
    html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  } else if (options.jsonLd) {
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(options.jsonLd)}</script>`
    )
  }

  if (options.prerenderBodyHtml) {
    html = html.replace(
      /<div id="app"><\/div>/,
      `<div id="app">${options.prerenderBodyHtml}</div>`
    )
  }

  return html
}

const HOME_PRERENDER_HTML = `
<main>
  <section aria-label="Giới thiệu Nguyễn Khánh Ly">
    <h1>Nguyễn Khánh Ly</h1>
    <p>Founder FitX · Nắng Wellness — Doanh nhân · ThS. Dược sĩ · Cố vấn · Nhà đào tạo</p>
    <p>Website của Nguyễn Khánh Ly, nhà sáng lập FitX và Nắng Wellness. Khám phá nội dung về chăm sóc sức khỏe chủ động, đào tạo và cố vấn khởi nghiệp.</p>
    <p>Từ nền tảng là một dược sĩ, tôi xây dựng mô hình chăm sóc sức khỏe, đào tạo hướng dẫn viên và cố vấn cho người muốn khởi nghiệp trong lĩnh vực này. 5+ năm kinh nghiệm · 5.000+ người đã được đồng hành.</p>
  </section>
</main>
`.trim()

const ABOUT_PRERENDER_HTML = `
<main>
  <section aria-label="Về Nguyễn Khánh Ly">
    <h1>Nguyễn Khánh Ly</h1>
    <p>Nhà sáng lập FitX và Nắng Wellness — Doanh nhân · ThS. Dược sĩ · Cố vấn · Nhà đào tạo</p>
    <p>Từ nền tảng là một dược sĩ, tôi xây dựng mô hình chăm sóc sức khỏe, đào tạo hướng dẫn viên và cố vấn cho người muốn khởi nghiệp trong lĩnh vực này.</p>
    <p>5+ năm kinh nghiệm · 5.000+ người đã được đồng hành</p>
    <h2>Hai mô hình tôi xây dựng</h2>
    <p>Từ một lớp tập đến hệ thống FitX (50+ cơ sở) và Nắng Wellness — không gian dưỡng sinh dành cho người bận rộn.</p>
  </section>
</main>
`.trim()

const HOME_WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Nguyễn Khánh Ly',
  alternateName: 'Khánh Ly',
  url: buildSeoUrl('/', RESOLVED_SITE_URL),
}

const ABOUT_PROFILE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: buildSeoUrl('/ve-khanh-ly/', RESOLVED_SITE_URL),
  mainEntity: {
    '@type': 'Person',
    name: 'Nguyễn Khánh Ly',
    alternateName: 'Khánh Ly',
    jobTitle: 'Nhà sáng lập FitX và Nắng Wellness',
    description: 'Doanh nhân · ThS. Dược sĩ · Cố vấn · Nhà đào tạo',
    url: buildSeoUrl('/ve-khanh-ly/', RESOLVED_SITE_URL),
    image: buildOgImageUrl(RESOLVED_SITE_URL),
    sameAs: [
      'https://www.facebook.com/profile.php?id=61596513240061',
      'https://fitx.vn/founders/nguyen-khanh-ly',
    ],
  },
}

/**
 * Xuất sẵn file HTML vật lý cho trang chủ và các trang con công khai,
 * đồng thời sinh title, description, canonical, JSON-LD, robots.txt và sitemap.xml
 * từ một nguồn SITE_URL duy nhất.
 */
function inspireWellnessStaticPagesPlugin(): Plugin {
  let outDir = 'dist'
  let rootDir = '.'

  return {
    name: 'inspire-wellness-static-pages',
    configResolved(config) {
      rootDir = config.root
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const rootIndexPath = path.join(outDir, 'index.html')
      if (!fs.existsSync(rootIndexPath)) return

      const baseHtml = fs.readFileSync(rootIndexPath, 'utf-8')
      const sitemapPaths: string[] = ['/']

      // 0. Cập nhật trang chủ /index.html với nội dung giới thiệu sẵn trong HTML tĩnh
      fs.writeFileSync(
        rootIndexPath,
        buildRouteHtml(baseHtml, {
          title: 'Nguyễn Khánh Ly | Nhà sáng lập FitX và Nắng Wellness',
          description:
            'Website của Nguyễn Khánh Ly, nhà sáng lập FitX và Nắng Wellness. Khám phá nội dung về chăm sóc sức khỏe chủ động, đào tạo và cố vấn khởi nghiệp.',
          canonicalPath: '/',
          ogType: 'website',
          jsonLd: HOME_WEBSITE_JSON_LD,
          prerenderBodyHtml: HOME_PRERENDER_HTML,
        }),
        'utf-8'
      )

      const videoSeriesDescription =
        'Video từ Khánh Ly về sức khỏe chủ động, kinh doanh và khởi nghiệp.'
      const wellnessDescription =
        'Tư vấn dinh dưỡng và chăm sóc sức khỏe 1:1 cùng Nguyễn Khánh Ly — các gói chăm sóc 7 ngày, 21 ngày và 90 ngày.'

      // 1. Trang danh sách Video Series: /video-series/index.html
      const videoSeriesDir = path.join(outDir, 'video-series')
      fs.mkdirSync(videoSeriesDir, { recursive: true })
      fs.writeFileSync(
        path.join(videoSeriesDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Video Series — Nguyễn Khánh Ly',
          description: videoSeriesDescription,
          canonicalPath: '/video-series/',
          jsonLd: null,
        }),
        'utf-8'
      )
      sitemapPaths.push('/video-series/')

      // 2. Trang Inspire Wellness riêng: /inspire-wellness/index.html
      const libraryDir = path.join(outDir, 'inspire-wellness')
      fs.mkdirSync(libraryDir, { recursive: true })
      fs.writeFileSync(
        path.join(libraryDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Inspire Wellness — Nguyễn Khánh Ly',
          description: wellnessDescription,
          canonicalPath: '/inspire-wellness/',
          jsonLd: null,
        }),
        'utf-8'
      )
      sitemapPaths.push('/inspire-wellness/')

      // 2b. Tất cả URL chi tiết video: /inspire-wellness/<slug>/index.html
      for (const ep of INSPIRE_WELLNESS_ROUTE_META) {
        const epDir = path.join(libraryDir, ep.slug)
        fs.mkdirSync(epDir, { recursive: true })
        fs.writeFileSync(
          path.join(epDir, 'index.html'),
          buildRouteHtml(baseHtml, {
            title: `${ep.title} — Video Series | Nguyễn Khánh Ly`,
            description: `${ep.title} — Video Series cùng Nguyễn Khánh Ly.`,
            canonicalPath: `/inspire-wellness/${ep.slug}/`,
            jsonLd: null,
          }),
          'utf-8'
        )
        sitemapPaths.push(`/inspire-wellness/${ep.slug}/`)
      }

      // 3. Trang Inspire Wealth và 3 trang chi tiết
      const wealthDir = path.join(outDir, 'inspire-wealth')
      fs.mkdirSync(wealthDir, { recursive: true })
      fs.writeFileSync(
        path.join(wealthDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Inspire Wealth — Nguyễn Khánh Ly',
          description:
            'Kinh doanh và khởi nghiệp trong lĩnh vực sức khỏe cùng Nguyễn Khánh Ly — Học kinh doanh online, FitX và Nắng Wellness.',
          canonicalPath: '/inspire-wealth/',
          jsonLd: null,
        }),
        'utf-8'
      )
      sitemapPaths.push('/inspire-wealth/')

      for (const sub of [
        {
          slug: 'fitx',
          title: 'FitX — Inspire Wealth | Nguyễn Khánh Ly',
          desc: 'Tìm hiểu mô hình tập kháng lực theo nhạc cùng FitX, các môn tập, khóa đào tạo HLV K1–K12 và hệ thống 50+ cơ sở.',
        },
        {
          slug: 'nang-wellness',
          title: 'Mô hình Nắng Wellness — Inspire Wealth | Nguyễn Khánh Ly',
          desc: 'Tìm hiểu mô hình không gian dưỡng sinh Nắng Wellness và cơ hội hợp tác cùng Khánh Ly.',
        },
        {
          slug: 'hoc-kinh-doanh-online',
          title: 'Học kinh doanh online — Inspire Wealth | Nguyễn Khánh Ly',
          desc: 'Bắt đầu kinh doanh trong lĩnh vực sức khỏe cùng Nguyễn Khánh Ly: xác định khách hàng, xây dựng dịch vụ đầu tiên và thử ý tưởng.',
        },
      ]) {
        const subDir = path.join(wealthDir, sub.slug)
        fs.mkdirSync(subDir, { recursive: true })
        fs.writeFileSync(
          path.join(subDir, 'index.html'),
          buildRouteHtml(baseHtml, {
            title: sub.title,
            description: sub.desc,
            canonicalPath: `/inspire-wealth/${sub.slug}/`,
            jsonLd: null,
          }),
          'utf-8'
        )
        sitemapPaths.push(`/inspire-wealth/${sub.slug}/`)
      }

      // 4. Trang Nắng Wellness & URL chuyển hướng cũ (noindex + canonical về /nang-wellness/)
      const nangDir = path.join(outDir, 'nang-wellness')
      fs.mkdirSync(nangDir, { recursive: true })
      fs.writeFileSync(
        path.join(nangDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Nắng Wellness — Nguyễn Khánh Ly',
          description:
            'Nắng Wellness — Gieo nắng lành, chạm yêu thương. Không gian dưỡng sinh chủ động và đặt lịch trải nghiệm tại Hà Đông, Hà Nội.',
          canonicalPath: '/nang-wellness/',
          jsonLd: null,
        }),
        'utf-8'
      )
      sitemapPaths.push('/nang-wellness/')

      const nangBookingDir = path.join(nangDir, 'dat-lich')
      fs.mkdirSync(nangBookingDir, { recursive: true })
      fs.writeFileSync(
        path.join(nangBookingDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Nắng Wellness — Nguyễn Khánh Ly',
          description:
            'Nắng Wellness — Gieo nắng lành, chạm yêu thương. Không gian dưỡng sinh chủ động và đặt lịch trải nghiệm tại Hà Đông, Hà Nội.',
          canonicalPath: '/nang-wellness/',
          jsonLd: null,
          noindex: true,
        }),
        'utf-8'
      )

      // 5. Trang Về Khánh Ly: /ve-khanh-ly/index.html
      const aboutDir = path.join(outDir, 've-khanh-ly')
      fs.mkdirSync(aboutDir, { recursive: true })
      fs.writeFileSync(
        path.join(aboutDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Về Nguyễn Khánh Ly | FitX và Nắng Wellness',
          description:
            'Nguyễn Khánh Ly — Nhà sáng lập FitX và Nắng Wellness. Doanh nhân, ThS. Dược sĩ, cố vấn và nhà đào tạo về chăm sóc sức khỏe chủ động và khởi nghiệp.',
          canonicalPath: '/ve-khanh-ly/',
          ogType: 'profile',
          jsonLd: ABOUT_PROFILE_JSON_LD,
          prerenderBodyHtml: ABOUT_PRERENDER_HTML,
        }),
        'utf-8'
      )
      sitemapPaths.push('/ve-khanh-ly/')

      // 6. Trang danh sách Blog và từng bài đã xuất bản
      const blogDir = path.join(outDir, 'blog')
      fs.mkdirSync(blogDir, { recursive: true })
      fs.writeFileSync(
        path.join(blogDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Blog — Nguyễn Khánh Ly',
          description:
            'Bài viết chia sẻ từ Nguyễn Khánh Ly về phát triển bản thân, chăm sóc sức khỏe chủ động và hành trình khởi nghiệp.',
          canonicalPath: '/blog/',
          jsonLd: null,
        }),
        'utf-8'
      )
      sitemapPaths.push('/blog/')

      for (const post of BLOG_POST_ROUTE_META) {
        const postDir = path.join(blogDir, post.slug)
        const published = isBlogPostPublished(post)
        fs.mkdirSync(postDir, { recursive: true })
        fs.writeFileSync(
          path.join(postDir, 'index.html'),
          buildRouteHtml(baseHtml, {
            title: `${post.title} — Blog | Nguyễn Khánh Ly`,
            description: post.excerpt,
            canonicalPath: `/blog/${post.slug}/`,
            ogType: 'article',
            jsonLd: null,
            noindex: !published,
          }),
          'utf-8'
        )
        if (published) {
          sitemapPaths.push(`/blog/${post.slug}/`)
        }
      }

      // 6b. Trang Câu chuyện thành công và từng câu chuyện đã xuất bản
      const storiesDir = path.join(outDir, 'cau-chuyen-thanh-cong')
      fs.mkdirSync(storiesDir, { recursive: true })
      fs.writeFileSync(
        path.join(storiesDir, 'index.html'),
        buildRouteHtml(baseHtml, {
          title: 'Câu chuyện thành công — Nguyễn Khánh Ly',
          description:
            'Những câu chuyện của học viên và thành viên đã đồng hành cùng Khánh Ly, từ lớp tập và khóa đào tạo đến những sự kiện của cộng đồng.',
          canonicalPath: '/cau-chuyen-thanh-cong/',
          jsonLd: null,
        }),
        'utf-8'
      )
      sitemapPaths.push('/cau-chuyen-thanh-cong/')

      for (const story of SUCCESS_STORY_ROUTE_META) {
        const storyDir = path.join(storiesDir, story.slug)
        const published = isSuccessStoryPublished(story)
        fs.mkdirSync(storyDir, { recursive: true })
        fs.writeFileSync(
          path.join(storyDir, 'index.html'),
          buildRouteHtml(baseHtml, {
            title: `${story.name} — Câu chuyện thành công | Nguyễn Khánh Ly`,
            description: story.summary,
            canonicalPath: `/cau-chuyen-thanh-cong/${story.slug}/`,
            ogType: 'article',
            jsonLd: null,
            noindex: !published,
          }),
          'utf-8'
        )
        if (published) {
          sitemapPaths.push(`/cau-chuyen-thanh-cong/${story.slug}/`)
        }
      }

      // 7. Xuất robots.txt và sitemap.xml từ SITE_URL
      const robotsTxt = [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${buildSeoUrl('/sitemap.xml', RESOLVED_SITE_URL)}`,
        '',
      ].join('\n')

      const uniquePaths = [...new Set(sitemapPaths)]
      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...uniquePaths.map(
          (p) => `  <url>\n    <loc>${buildSeoUrl(p, RESOLVED_SITE_URL)}</loc>\n  </url>`
        ),
        '</urlset>',
        '',
      ].join('\n')

      fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf-8')
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf-8')

      // Khi build với domain mặc định, đồng bộ luôn file tĩnh trong public/
      const publicDir = path.join(rootDir, 'public')
      if (!HAS_ENV_SITE_OVERRIDE && fs.existsSync(publicDir)) {
        fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8')
        fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  define: {
    __SITE_URL__: JSON.stringify(RESOLVED_SITE_URL),
  },
  plugins: [vue(), inspireWellnessStaticPagesPlugin()],
  preview: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
})
