export const BLOG_BASE_PATH = '/blog/'

export const DEFAULT_FACEBOOK_POST_TITLE = 'Bài chia sẻ trên Facebook'

export type BlogPostStatus = 'published' | 'draft'

export interface BlogPostRouteMeta {
  /** Đường dẫn định danh của bài viết (ví dụ: `'5-tu-duy-cua-nguoi-phu-nu-yeu-ban-than'`) */
  slug: string
  /** Đường dẫn đầy đủ trên website (`/blog/<slug>/`) */
  detailPath: string
  /** Tiêu đề bài viết (mặc định dùng `'Bài chia sẻ trên Facebook'` nếu chưa xác minh được tiêu đề) */
  title: string
  /** Chủ đề hiển thị trên thẻ bài và trang chi tiết */
  topic: string
  /** Mô tả ngắn hiển thị trên thẻ danh sách và đầu trang chi tiết */
  excerpt: string
  /**
   * Trạng thái bài viết:
   * - `'draft'`: Bản nháp (khi chưa có link bài viết gốc trên Facebook).
   * - `'published'`: Đã xuất bản kèm bài Facebook nhúng và link “Xem bài gốc trên Facebook”.
   */
  status: BlogPostStatus
  /**
   * Đường dẫn bài viết gốc trên Facebook.
   * Khi có URL hợp lệ và `status: 'published'`, trang chi tiết hiển thị khung nhúng Facebook
   * cùng liên kết “Xem bài gốc trên Facebook”.
   */
  facebookPostUrl: string | null
  /** Chiều cao tham chiếu từ mã nhúng ban đầu của Facebook (px) */
  embedInitialHeight: number
  /**
   * Chiều cao tối thiểu thực tế trên desktop (px) để khung nhúng hiển thị trọn nội dung bài viết
   * (tránh bị cắt khi mã nhúng ban đầu chỉ trả chiều cao mặc định 250px).
   */
  embedMinHeight: number
  /** Khóa ánh xạ ảnh bìa cục bộ trong `src/config/blog.ts` */
  coverKey: string
  coverAlt: string
  coverWidth: number
  coverHeight: number
  coverObjectPosition?: string
  coverFit?: 'cover' | 'contain'
}

export function buildBlogDetailPath(slug: string): string {
  return `${BLOG_BASE_PATH}${slug}/`
}

export function normalizeFacebookPostUrl(url: string): string {
  return url.trim().replace(/\/+$/, '')
}

export function hasValidFacebookPostUrl(
  post: Pick<BlogPostRouteMeta, 'facebookPostUrl'>
): post is { facebookPostUrl: string } {
  return (
    typeof post.facebookPostUrl === 'string' &&
    /^https?:\/\/(www\.|m\.)?facebook\.com\/.+/i.test(post.facebookPostUrl.trim())
  )
}

export function isBlogPostPublished(
  post: Pick<BlogPostRouteMeta, 'status' | 'facebookPostUrl'>
): boolean {
  return post.status === 'published' && hasValidFacebookPostUrl(post)
}

export function buildFacebookPostEmbedUrl(postUrl: string): string {
  return `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(postUrl.trim())}&show_text=true&width=500`
}

/**
 * Khử trùng lặp bài Blog theo URL Facebook chuẩn hóa và theo slug, giữ nguyên thứ tự hiển thị.
 */
export function dedupeBlogPosts(posts: readonly BlogPostRouteMeta[]): BlogPostRouteMeta[] {
  const seenUrls = new Set<string>()
  const seenSlugs = new Set<string>()
  const result: BlogPostRouteMeta[] = []

  for (const post of posts) {
    const normalizedSlug = post.slug.trim().toLowerCase()
    if (!normalizedSlug || seenSlugs.has(normalizedSlug)) continue

    const normalizedUrl = post.facebookPostUrl
      ? normalizeFacebookPostUrl(post.facebookPostUrl).toLowerCase()
      : null
    if (normalizedUrl && seenUrls.has(normalizedUrl)) continue

    seenSlugs.add(normalizedSlug)
    if (normalizedUrl) {
      seenUrls.add(normalizedUrl)
    }

    result.push({
      ...post,
      slug: normalizedSlug,
      detailPath: buildBlogDetailPath(normalizedSlug),
      title: post.title.trim() || DEFAULT_FACEBOOK_POST_TITLE,
    })
  }

  return result
}

const RAW_BLOG_POST_ENTRIES: readonly BlogPostRouteMeta[] = [
  // Bài 1 (cập nhật trực tiếp từ mục nháp “5 tư duy của người phụ nữ yêu bản thân” để không trùng)
  {
    slug: '5-tu-duy-cua-nguoi-phu-nu-yeu-ban-than',
    detailPath: buildBlogDetailPath('5-tu-duy-cua-nguoi-phu-nu-yeu-ban-than'),
    title: '5 tư duy của người phụ nữ yêu bản thân',
    topic: 'Phát triển bản thân',
    excerpt:
      'Tư duy khác đi, cuộc sống khác đi — phụ nữ cũng cần có những đặc quyền cho bản thân để hạnh phúc và tỏa sáng.',
    status: 'published',
    facebookPostUrl:
      'https://www.facebook.com/permalink.php?story_fbid=pfbid022GwcgmooyYXf8GcmKZVuTAkYns3mZt5gAqbFEaouRMtW6zud83YexzTjUDBzqU1vl&id=61596513240061',
    embedInitialHeight: 250,
    embedMinHeight: 680,
    coverKey: 'tu-duy-phu-nu-yeu-ban-than',
    coverAlt:
      'Nguyễn Khánh Ly chia sẻ 5 tư duy của người phụ nữ yêu bản thân: Tự tin, Tôn trọng ranh giới, Ưu tiên chăm sóc mình, Bao dung với mình và Tin mình có thể thay đổi',
    coverWidth: 480,
    coverHeight: 525,
    coverObjectPosition: '50% 50%',
    coverFit: 'contain',
  },

  // Bài 2
  {
    slug: 'thanh-cong-den-tu-nhung-gi-ban-kien-tri-thuc-hien-moi-ngay',
    detailPath: buildBlogDetailPath('thanh-cong-den-tu-nhung-gi-ban-kien-tri-thuc-hien-moi-ngay'),
    title: 'Thành công đến từ những gì bạn kiên trì thực hiện mỗi ngày',
    topic: 'Khởi nghiệp & Kinh doanh',
    excerpt:
      'Thành công không đến từ những gì bạn thỉnh thoảng làm, mà đến từ sự liên tục, nghiêm túc và kỷ luật mỗi ngày với công việc mình đã lựa chọn.',
    status: 'published',
    facebookPostUrl:
      'https://www.facebook.com/nguyen.khanhly.31/posts/pfbid02mpyNPiU319Go4KNnbR8PSqmZynnWrAAmMT6U24Qp7opXhHFNu2oeCFVa7oWbne7ol',
    embedInitialHeight: 717,
    embedMinHeight: 750,
    coverKey: 'thanh-cong-kien-tri-moi-ngay',
    coverAlt:
      'Nguyễn Khánh Ly chia sẻ thông điệp: Thành công không đến từ những gì bạn thỉnh thoảng làm, mà đến từ những gì bạn kiên trì thực hiện mỗi ngày',
    coverWidth: 350,
    coverHeight: 524,
    coverObjectPosition: '50% 10%',
    coverFit: 'cover',
  },

  // Bài 3
  {
    slug: 'dung-bao-gio-chap-nhan-song-thap-hon-tiem-nang-cua-chinh-minh',
    detailPath: buildBlogDetailPath(
      'dung-bao-gio-chap-nhan-song-thap-hon-tiem-nang-cua-chinh-minh'
    ),
    title: 'Đừng bao giờ chấp nhận sống thấp hơn tiềm năng của chính mình',
    topic: 'Phát triển bản thân',
    excerpt:
      'Đừng bao giờ hài lòng với một phiên bản của mình khi biết rằng bản thân còn có thể tốt hơn — mỗi người đều có những khả năng chưa khám phá hết.',
    status: 'published',
    facebookPostUrl:
      'https://www.facebook.com/nguyen.khanhly.31/posts/pfbid0adq133aiNGuspSFsss2stGx9kU15pp9soq2H3WzyXmqmanJGozESX5GmsaqLag8ml',
    embedInitialHeight: 250,
    embedMinHeight: 730,
    coverKey: 'dung-chap-nhan-song-thap-hon-tiem-nang',
    coverAlt:
      'Nguyễn Khánh Ly chia sẻ thông điệp: Đừng bao giờ chấp nhận phiên bản thấp hơn tiềm năng của chính mình',
    coverWidth: 350,
    coverHeight: 525,
    coverObjectPosition: '50% 10%',
    coverFit: 'cover',
  },
] as const

/**
 * Danh sách bài viết dùng chung cho `/blog/`, `/blog/<slug>/` và plugin xuất trang tĩnh trong `vite.config.ts`.
 */
export const BLOG_POST_ROUTE_META: readonly BlogPostRouteMeta[] = dedupeBlogPosts(
  RAW_BLOG_POST_ENTRIES
)

export function findBlogPostMetaBySlug(slug: string): BlogPostRouteMeta | undefined {
  const normalized = slug.trim().toLowerCase()
  return BLOG_POST_ROUTE_META.find((post) => post.slug === normalized)
}
