import fs from 'node:fs'
import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'
import { INSPIRE_WELLNESS_ROUTE_META } from './src/config/inspireWellnessRoutes.ts'
import { BLOG_POST_ROUTE_META } from './src/config/blogRoutes.ts'

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildRouteHtml(baseHtml: string, title: string, description: string): string {
  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(description)}" />`
    )
}

/**
 * Xuất sẵn file HTML vật lý cho `/inspire-wellness/index.html` và tất cả các trang
 * `/inspire-wellness/<slug>/index.html` từ nguồn dữ liệu dùng chung để khi deploy tĩnh,
 * mở link trực tiếp hoặc F5 tải lại trang đều trả HTTP 200 (không bị 404).
 */
function inspireWellnessStaticPagesPlugin(): Plugin {
  let outDir = 'dist'

  return {
    name: 'inspire-wellness-static-pages',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const rootIndexPath = path.join(outDir, 'index.html')
      if (!fs.existsSync(rootIndexPath)) return

      const baseHtml = fs.readFileSync(rootIndexPath, 'utf-8')
      const videoSeriesDescription =
        'Video từ Khánh Ly về sức khỏe chủ động, kinh doanh và khởi nghiệp.'
      const wellnessDescription =
        'Tư vấn dinh dưỡng và chăm sóc sức khỏe 1:1 cùng Nguyễn Khánh Ly — các gói chăm sóc 7 ngày, 21 ngày và 90 ngày.'

      // 1. Trang danh sách Video Series: /video-series/index.html
      const videoSeriesDir = path.join(outDir, 'video-series')
      fs.mkdirSync(videoSeriesDir, { recursive: true })
      fs.writeFileSync(
        path.join(videoSeriesDir, 'index.html'),
        buildRouteHtml(baseHtml, 'Video Series — Nguyễn Khánh Ly', videoSeriesDescription),
        'utf-8'
      )

      // 2. Trang Inspire Wellness riêng: /inspire-wellness/index.html
      const libraryDir = path.join(outDir, 'inspire-wellness')
      fs.mkdirSync(libraryDir, { recursive: true })
      fs.writeFileSync(
        path.join(libraryDir, 'index.html'),
        buildRouteHtml(baseHtml, 'Inspire Wellness — Nguyễn Khánh Ly', wellnessDescription),
        'utf-8'
      )

      // 3. Giữ nguyên tất cả URL chi tiết video cũ: /inspire-wellness/<slug>/index.html
      for (const ep of INSPIRE_WELLNESS_ROUTE_META) {
        const epDir = path.join(libraryDir, ep.slug)
        fs.mkdirSync(epDir, { recursive: true })
        fs.writeFileSync(
          path.join(epDir, 'index.html'),
          buildRouteHtml(
            baseHtml,
            `${ep.title} — Video Series | Nguyễn Khánh Ly`,
            `${ep.title} — Video Series cùng Nguyễn Khánh Ly.`
          ),
          'utf-8'
        )
      }

      // 3. Trang Inspire Wealth và 3 trang chi tiết: /inspire-wealth/fitx/, /nang-wellness/, /hoc-kinh-doanh-online/
      const wealthDir = path.join(outDir, 'inspire-wealth')
      fs.mkdirSync(wealthDir, { recursive: true })
      fs.writeFileSync(
        path.join(wealthDir, 'index.html'),
        buildRouteHtml(
          baseHtml,
          'Inspire Wealth — Nguyễn Khánh Ly',
          'Học kinh doanh và khởi nghiệp trong lĩnh vực sức khỏe cùng Nguyễn Khánh Ly — Học kinh doanh online, FitX và Nắng Wellness.'
        ),
        'utf-8'
      )

      for (const sub of [
        {
          slug: 'fitx',
          title: 'FitX — Inspire Wealth | Nguyễn Khánh Ly',
          desc: 'Tìm hiểu mô hình tập kháng lực theo nhạc cùng FitX, các môn tập, khóa đào tạo HLV K1–K12 và hệ thống cơ sở.',
        },
        {
          slug: 'nang-wellness',
          title: 'Mô hình Nắng Wellness — Inspire Wealth | Nguyễn Khánh Ly',
          desc: 'Tìm hiểu mô hình không gian dưỡng sinh Nắng Wellness và cơ hội hợp tác cùng Khánh Ly.',
        },
        {
          slug: 'hoc-kinh-doanh-online',
          title: 'Học kinh doanh online — Inspire Wealth | Nguyễn Khánh Ly',
          desc: 'Bắt đầu kinh doanh trong lĩnh vực sức khỏe cùng Nguyễn Khánh Ly.',
        },
      ]) {
        const subDir = path.join(wealthDir, sub.slug)
        fs.mkdirSync(subDir, { recursive: true })
        fs.writeFileSync(
          path.join(subDir, 'index.html'),
          buildRouteHtml(baseHtml, sub.title, sub.desc),
          'utf-8'
        )
      }

      // 4. Trang Nắng Wellness & trang đặt lịch: /nang-wellness/index.html & /nang-wellness/dat-lich/index.html
      const nangDir = path.join(outDir, 'nang-wellness')
      fs.mkdirSync(nangDir, { recursive: true })
      fs.writeFileSync(
        path.join(nangDir, 'index.html'),
        buildRouteHtml(
          baseHtml,
          'Nắng Wellness — Nguyễn Khánh Ly',
          'Nắng Wellness — Gieo nắng lành, chạm yêu thương. Không gian dưỡng sinh chủ động và đặt lịch trải nghiệm tại Hà Đông, Hà Nội.'
        ),
        'utf-8'
      )

      const nangBookingDir = path.join(nangDir, 'dat-lich')
      fs.mkdirSync(nangBookingDir, { recursive: true })
      fs.writeFileSync(
        path.join(nangBookingDir, 'index.html'),
        buildRouteHtml(
          baseHtml,
          'Đặt lịch trải nghiệm tại Nắng Wellness — Nguyễn Khánh Ly',
          'Chọn ngày và khung giờ bạn muốn ghé Nắng Wellness tại Hà Đông, Hà Nội.'
        ),
        'utf-8'
      )

      // 5. Trang Về Khánh Ly: /ve-khanh-ly/index.html
      const aboutDir = path.join(outDir, 've-khanh-ly')
      fs.mkdirSync(aboutDir, { recursive: true })
      fs.writeFileSync(
        path.join(aboutDir, 'index.html'),
        buildRouteHtml(
          baseHtml,
          'Về Khánh Ly — Nguyễn Khánh Ly',
          'Nguyễn Khánh Ly — Doanh nhân – ThS. Dược sĩ – Cố vấn – Nhà đào tạo.'
        ),
        'utf-8'
      )

      // 5. Trang danh sách Blog và từng bài chi tiết: /blog/index.html & /blog/<slug>/index.html
      const blogDir = path.join(outDir, 'blog')
      fs.mkdirSync(blogDir, { recursive: true })
      fs.writeFileSync(
        path.join(blogDir, 'index.html'),
        buildRouteHtml(
          baseHtml,
          'Blog — Nguyễn Khánh Ly',
          'Bài viết chia sẻ từ Nguyễn Khánh Ly về phát triển bản thân, chăm sóc sức khỏe chủ động và hành trình khởi nghiệp.'
        ),
        'utf-8'
      )

      for (const post of BLOG_POST_ROUTE_META) {
        const postDir = path.join(blogDir, post.slug)
        fs.mkdirSync(postDir, { recursive: true })
        fs.writeFileSync(
          path.join(postDir, 'index.html'),
          buildRouteHtml(
            baseHtml,
            `${post.title} — Blog | Nguyễn Khánh Ly`,
            post.excerpt
          ),
          'utf-8'
        )
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [vue(), inspireWellnessStaticPagesPlugin()],
  preview: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
})
