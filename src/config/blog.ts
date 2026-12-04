import blogPostCover1 from '../assets/images/blog/post-1.jpg'
import blogPostCover2 from '../assets/images/blog/post-2.jpg'
import blogPostCover3 from '../assets/images/blog/post-3.jpg'
import {
  BLOG_BASE_PATH,
  BLOG_POST_ROUTE_META,
  DEFAULT_FACEBOOK_POST_TITLE,
  buildBlogDetailPath,
  buildFacebookPostEmbedUrl,
  hasValidFacebookPostUrl,
  isBlogPostPublished,
  type BlogPostRouteMeta,
  type BlogPostStatus,
} from './blogRoutes'

export {
  BLOG_BASE_PATH,
  DEFAULT_FACEBOOK_POST_TITLE,
  buildBlogDetailPath,
  buildFacebookPostEmbedUrl,
  hasValidFacebookPostUrl,
  isBlogPostPublished,
  type BlogPostStatus,
}

export interface BlogPostItem extends BlogPostRouteMeta {
  coverSrc: string | null
}

/**
 * Bảng ánh xạ ảnh bìa cục bộ cho từng bài viết theo `coverKey`.
 */
const BLOG_COVER_BY_KEY: Readonly<Record<string, string>> = {
  'tu-duy-phu-nu-yeu-ban-than': blogPostCover1,
  'thanh-cong-kien-tri-moi-ngay': blogPostCover2,
  'dung-chap-nhan-song-thap-hon-tiem-nang': blogPostCover3,
}

export const BLOG_POSTS: readonly BlogPostItem[] = BLOG_POST_ROUTE_META.map((meta) => ({
  ...meta,
  coverSrc: BLOG_COVER_BY_KEY[meta.coverKey] ?? null,
}))

export function findBlogPostBySlug(slug: string): BlogPostItem | undefined {
  const normalized = slug.trim().toLowerCase()
  return BLOG_POSTS.find((post) => post.slug === normalized)
}

export const BLOG_PAGE_COPY = {
  eyebrow: 'Blog',
  heading: 'Blog',
  intro:
    'Bài viết chia sẻ từ Nguyễn Khánh Ly về phát triển bản thân, chăm sóc sức khỏe chủ động và hành trình khởi nghiệp.',
  readArticleLabel: 'Đọc bài',
  draftBadgeLabel: 'Bản nháp',
  backToBlogLabel: 'Quay lại Blog',
  viewOriginalFacebookLabel: 'Xem bài gốc trên Facebook',
  embedFallbackHint:
    'Nếu nội dung bài dài hoặc trình duyệt chặn khung nhúng, bạn có thể cuộn bên trong khung hoặc mở trực tiếp trên Facebook:',
  draftDetailBadge: 'Bản nháp · Chờ gắn link Facebook gốc',
  draftDetailHeading: 'Bài viết đang ở trạng thái bản nháp',
  draftDetailDescription:
    'Khung bài Facebook nhúng và liên kết “Xem bài gốc trên Facebook” đã được chuẩn bị sẵn và sẽ tự hiển thị ngay khi cập nhật đường dẫn bài viết gốc.',
  draftDetailContactLabel: 'Trao đổi với Khánh Ly',
  notFoundHeading: 'Không tìm thấy bài viết này',
  notFoundDescription:
    'Đường dẫn bài viết có thể đã thay đổi. Mời bạn quay lại trang Blog để xem các bài viết khác.',
} as const
