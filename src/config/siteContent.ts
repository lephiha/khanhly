import stagePlaceholder01 from '../assets/images/stage-placeholder-01.jpg'
import stagePlaceholder02 from '../assets/images/stage-placeholder-02.jpg'
import stagePlaceholder03 from '../assets/images/stage-placeholder-03.jpg'
import stagePlaceholder04 from '../assets/images/stage-placeholder-04.jpg'
import talksCoVanKhoiNghiep from '../assets/images/talks-co-van-khoi-nghiep.jpg'
import talksDinhDuongSucKhoe from '../assets/images/talks-dinh-duong-suc-khoe.jpg'
import talksChamSocSucKhoe from '../assets/images/talks-cham-soc-suc-khoe.jpg'
import talksWorkshopFitx from '../assets/images/talks-workshop-fitx.jpg'
import eventPlaceholder01 from '../assets/images/event-placeholder-01.jpg'
import eventPlaceholder02 from '../assets/images/event-placeholder-02.jpg'
import eventPlaceholder03 from '../assets/images/event-placeholder-03.jpg'
import eventPlaceholder04 from '../assets/images/event-placeholder-04.jpg'
import fitxLogo from '../assets/images/fitx-logo.png'
import { buildContactHref } from '../composables/useContactNavigation'
import type { ContactTopicId } from './contactForm'
import { HERO_PORTRAIT } from './heroPortrait'
import {
  VIDEO_SERIES_BASE_PATH,
  INSPIRE_WELLNESS_BASE_PATH,
  INSPIRE_WELLNESS_EPISODES,
  type InspireWellnessEpisode,
} from './inspireWellness'
import { INSPIRE_WEALTH_BASE_PATH, INSPIRE_WEALTH_FITX_PATH } from './inspireWealth'
import { NANG_WELLNESS_BASE_PATH } from './nangWellness'
import { BLOG_BASE_PATH } from './blogRoutes'
import { SUCCESS_STORIES_BASE_PATH } from './successStoriesRoutes'

export interface NavDestination {
  id: string
  label: string
  href: string
}

export type VideoSeriesItem = InspireWellnessEpisode

export interface StageClipItem {
  id: string
  /** Tên clip chia sẻ tại sự kiện / lớp học / workshop */
  title: string
  /** Tên sự kiện / lớp học (chỉ điền khi đã xác nhận thông tin thật; để `null` sẽ tự ẩn) */
  eventName: string | null
  /** Ảnh bìa dọc 9:16 cục bộ (import từ `src/assets/images/...`) */
  coverSrc: string
  /** Alt text cho ảnh bìa */
  coverAlt: string
  /** Kích thước gốc của ảnh bìa */
  coverWidth: number
  coverHeight: number
  /** Tùy chỉnh điểm căn khung ảnh 9:16 (mặc định `'50% 20%'`) */
  coverObjectPosition?: string
  /** Đánh dấu thẻ đang dùng ảnh minh họa tạm (hiện nhãn “Ảnh minh họa”) */
  isPlaceholder?: boolean
  /**
   * Đường dẫn file video MP4 riêng của từng thẻ (ví dụ import từ `src/assets/videos/chia-se-01.mp4`
   * hoặc đường dẫn `/videos/chia-se-01.mp4` trong `public/videos/`).
   * - Khi `null`: bấm thẻ vẫn mở hộp thoại 9:16 hiển thị ảnh bìa và dòng “Video sẽ được cập nhật”.
   * - Khi gắn đường dẫn MP4: bấm thẻ mở hộp thoại và phát clip HTML `<video controls playsinline>` (chỉ tải khi mở thẻ).
   */
  videoSrc: string | null
  /**
   * Đường dẫn điều hướng nội bộ khi thẻ chưa có video thật (ảnh minh họa dẫn sang trang chuyên mục).
   * - Hai thẻ dinh dưỡng dẫn sang `/inspire-wellness/`
   * - Hai thẻ khởi nghiệp dẫn sang `/inspire-wealth/`
   */
  targetHref?: string | null
  /** Tên đích hiển thị cho trợ năng (aria-label) khi thẻ là liên kết */
  targetLabel?: string
  /** Liên kết Facebook Reel dự phòng nếu cần tham chiếu thêm */
  reelUrl?: string | null
}

export interface TalkTopicItem {
  id: string
  /** Mã chủ đề chọn sẵn trên form Liên hệ (#lien-he) */
  contactTopic: ContactTopicId
  /** Tên chủ đề chia sẻ / workshop */
  title: string
  /** Mô tả ngắn về chủ đề */
  description: string
  /** Tiêu đề nhóm gạch đầu dòng riêng của thẻ (mặc định dùng `TALKS_SECTION.takeawaysHeading`) */
  takeawaysHeading?: string
  /** Các giá trị chính / nội dung thực hành người tham dự nhận được */
  takeaways: string[]
  /** Nhãn nút hành động riêng của từng thẻ (mặc định dùng `TALKS_SECTION.ctaLabel`) */
  ctaLabel?: string
  /** Kiểu bố cục ảnh của thẻ: `'portrait'` (cột dọc bên phải) hoặc `'wide'` (hàng ngang rộng bên dưới nội dung) */
  mediaLayout?: 'portrait' | 'wide'
  /** Ảnh workshop hoặc chân dung cục bộ (`null` khi dùng khung ảnh tạm trong preview) */
  imageSrc: string | null
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  /** Nhãn hiển thị trong khung ảnh tạm khi chưa có ảnh thật phù hợp */
  placeholderFrameNote?: string
  /** Vị trí căn khung ảnh (ví dụ `'50% 32%'`) */
  imageObjectPosition?: string
  /** Đánh dấu ảnh minh họa trong bản preview */
  isPlaceholderImage?: boolean
  /** Tên chương trình cụ thể — chỉ hiển thị khi đã chốt (để `null` sẽ tự ẩn) */
  programName: string | null
  /** Thời lượng — chỉ hiển thị khi đã chốt (để `null` sẽ tự ẩn) */
  duration: string | null
  /** Chi phí / mức phí — chỉ hiển thị khi đã chốt (để `null` sẽ tự ẩn) */
  fee: string | null
  /** Kết quả cụ thể — chỉ hiển thị khi đã chốt (để `null` sẽ tự ẩn) */
  confirmedOutcome: string | null
  /**
   * Đích liên hệ (ví dụ `'#lien-he?topic=co-van-khoi-nghiep'`).
   * Khi chưa có form Liên hệ (`null`), nút tự ở trạng thái chờ kết nối.
   */
  contactHref: string | null
}

export interface FeaturedEventItem {
  id: string
  /** Tên sự kiện hiển thị bên dưới ảnh gần vuông */
  title: string
  /** Ảnh sự kiện cục bộ (import từ `src/assets/images/...`) */
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageObjectPosition?: string
  /** Đánh dấu thẻ đang dùng tư liệu minh họa trong bản preview */
  isPlaceholder?: boolean
  /**
   * Liên kết bài viết / album chi tiết của sự kiện.
   * Chỉ gắn link khi có đích thật (`null` -> hiển thị thẻ tĩnh).
   */
  detailUrl: string | null
}

export type SocialPlatform = 'facebook' | 'tiktok' | 'fitx' | 'instagram' | 'youtube'

export interface MediaChannelItem {
  id: string
  platform: SocialPlatform
  /** Tên kênh hiển thị dưới icon */
  name: string
  /**
   * URL trang chính thức của kênh / thương hiệu.
   * Khi `null`, kênh hiển thị ở chế độ minh họa tĩnh trong preview.
   */
  url: string | null
  /**
   * Số lượng người theo dõi (ví dụ `'45k+'`).
   * Chỉ hiển thị khi được cung cấp số liệu thật; để `null` sẽ tự ẩn.
   */
  followers: string | null
  /** Logo ảnh PNG nền trong suốt (tùy chọn, dùng cho thương hiệu riêng như FitX) */
  logoSrc?: string
  logoWidth?: number
  logoHeight?: number
}

export const ABOUT_BASE_PATH = '/ve-khanh-ly/'

export const SITE_BRAND = {
  fullName: 'Nguyễn Khánh Ly',
  surname: 'Nguyễn',
  givenName: 'Khánh Ly',
  homeHref: '/',
} as const

/**
 * Menu chính 5 tab: Về Khánh Ly (Trang chủ), Video Series, Inspire Wellness, Inspire Wealth, Blog.
 */
export const NAV_DESTINATIONS: NavDestination[] = [
  {
    id: 'about',
    label: 'Về Khánh Ly',
    href: '/',
  },
  {
    id: 'video-series',
    label: 'Video Series',
    href: VIDEO_SERIES_BASE_PATH,
  },
  {
    id: 'inspire-wellness',
    label: 'Inspire Wellness',
    href: INSPIRE_WELLNESS_BASE_PATH,
  },
  {
    id: 'inspire-wealth',
    label: 'Inspire Wealth',
    href: INSPIRE_WEALTH_BASE_PATH,
  },
  {
    id: 'success-stories',
    label: 'Câu chuyện thành công',
    href: SUCCESS_STORIES_BASE_PATH,
  },
  {
    id: 'blog',
    label: 'Blog',
    href: BLOG_BASE_PATH,
  },
]

export const FITX_PLANNED_BASE_PATH = '/fitx/'
export const NANG_WELLNESS_PLANNED_BASE_PATH = '/nang-wellness/'

export interface HeroBrandPillItem {
  id: 'fitx' | 'nang-wellness'
  label: string
  /**
   * Đường dẫn trang thương hiệu riêng khi đã dựng (ví dụ `'/fitx/'` hoặc `'/nang-wellness/'`).
   * Để `null` khi trang riêng chưa được dựng để tránh dẫn tới 404.
   */
  href: string | null
  /** Đích điều hướng dự kiến khi hoàn thiện trang thương hiệu riêng */
  plannedHref: string
  pendingStatusMessage: string
}

export const HERO_CONTENT = {
  title: 'Nguyễn Khánh Ly',
  founderLabel: 'Founder',
  founderBrands: [
    {
      id: 'fitx',
      label: 'FitX',
      href: INSPIRE_WEALTH_FITX_PATH,
      plannedHref: INSPIRE_WEALTH_FITX_PATH,
      pendingStatusMessage: '',
    },
    {
      id: 'nang-wellness',
      label: 'Nắng Wellness',
      href: NANG_WELLNESS_BASE_PATH,
      plannedHref: NANG_WELLNESS_BASE_PATH,
      pendingStatusMessage: '',
    },
  ] as readonly HeroBrandPillItem[],
  roleLine: 'Doanh nhân · ThS. Dược sĩ · Cố vấn · Nhà đào tạo',
  primaryCta: {
    label: 'Tìm hiểu về sức khỏe',
    href: INSPIRE_WELLNESS_BASE_PATH,
  },
  secondaryCta: {
    label: 'Tìm hiểu về khởi nghiệp',
    href: INSPIRE_WEALTH_BASE_PATH,
  },
} as const

export const VIDEO_SERIES_SECTION = {
  id: 'video-series',
  heading: 'Series video Inspire',
  readyActionLabel: 'Xem chi tiết video',
  allVideosLabel: 'Xem tất cả video',
  allVideosHref: VIDEO_SERIES_BASE_PATH,
  prevLabel: 'Reel trước',
  nextLabel: 'Reel tiếp theo',
  pauseLabel: 'Tạm dừng tự trượt',
  resumeLabel: 'Tiếp tục tự trượt',
  missingCoverBadge: 'Đang cập nhật bìa',
  autoAdvanceMs: 2000,
} as const

/**
 * Dùng chung danh sách các tập từ `INSPIRE_WELLNESS_EPISODES` (đợt mới xếp trước) cho carousel trên Trang chủ.
 */
export const VIDEO_SERIES: VideoSeriesItem[] = INSPIRE_WELLNESS_EPISODES

export type AboutBadgeIcon = 'entrepreneur' | 'pharmacist' | 'advisor' | 'trainer'

export interface AboutBadgeItem {
  id: string
  label: string
  icon: AboutBadgeIcon
}

export interface AboutParagraphSegment {
  text: string
  strong?: boolean
}

export interface AboutParagraphItem {
  id: string
  leadStrong?: string
  text: string
  segments?: readonly AboutParagraphSegment[]
}

export interface AboutAchievementPhotoItem {
  id: string
  /** Chú thích ngắn hiển thị bên dưới ảnh trong dải ảnh thành tựu */
  title: string
  /** Mô tả ngắn hiển thị trong modal chi tiết */
  description?: string
  /** Ảnh thật cục bộ trong dự án (`null` khi đang chờ bổ sung ảnh đợt sau -> tự động ẩn) */
  imageSrc: string | null
  imageAlt: string
  imageWidth?: number
  imageHeight?: number
  imageObjectPosition?: string
}

export type AboutHighlightIcon = 'experience' | 'community' | 'stories'

export interface AboutPortraitStatItem {
  id: 'experience' | 'community' | 'stories'
  icon: AboutHighlightIcon
  targetValue: number
  useThousandsSeparator?: boolean
  prefixSuffixUnit: string
  label: string
  href?: string
}

export const ABOUT_SECTION = {
  id: 'gioi-thieu',
  eyebrow: 'VỀ KHÁNH LY',
  heading: 'Đồng hành chăm sóc sức khỏe và cố vấn khởi nghiệp',
  paragraphs: [
    {
      id: 'intro',
      text: 'Tôi là Nguyễn Khánh Ly – nhà sáng lập FitX và Nắng Wellness.',
      segments: [
        { text: 'Tôi là Nguyễn Khánh Ly – nhà sáng lập ' },
        { text: 'FitX', strong: true },
        { text: ' và ' },
        { text: 'Nắng Wellness', strong: true },
        { text: '.' },
      ],
    },
    {
      id: 'wellness',
      leadStrong: 'Inspire Wellness',
      text: ' — Tôi chia sẻ kiến thức dinh dưỡng và tư vấn 1:1 cho những ai muốn chủ động chăm sóc sức khỏe.',
    },
    {
      id: 'wealth',
      leadStrong: 'Inspire Wealth',
      text: ' — Tôi cố vấn và đào tạo cho những người muốn bắt đầu hoặc phát triển mô hình kinh doanh trong lĩnh vực sức khỏe.',
    },
    {
      id: 'fitx',
      leadStrong: 'FitX',
      text: ' – Xây dựng một môi trường rèn luyện toàn diện, nơi bạn được chăm sóc thể chất – dinh dưỡng – tinh thần một cách khoa học, cá nhân hoá và bền vững.',
    },
  ] as readonly AboutParagraphItem[],
  badges: [
    { id: 'entrepreneur', label: 'Doanh nhân', icon: 'entrepreneur' },
    { id: 'pharmacist', label: 'ThS. Dược sĩ', icon: 'pharmacist' },
    { id: 'advisor', label: 'Cố vấn', icon: 'advisor' },
    { id: 'trainer', label: 'Nhà đào tạo', icon: 'trainer' },
  ] as readonly AboutBadgeItem[],
  ctaLabel: 'Chi tiết về tôi',
  pageHref: ABOUT_BASE_PATH,
  portraitSrc: HERO_PORTRAIT.src,
  portraitAlt: HERO_PORTRAIT.alt,
  portraitWidth: HERO_PORTRAIT.width,
  portraitHeight: HERO_PORTRAIT.height,
  /** Hai ô số liệu hiển thị ngay dưới ảnh chân dung trong cột trái (tự đếm lên khi vào vùng nhìn thấy) */
  portraitStatsLabel: 'Số liệu đồng hành của Nguyễn Khánh Ly',
  portraitStats: [
    {
      id: 'experience',
      icon: 'experience',
      targetValue: 5,
      useThousandsSeparator: false,
      prefixSuffixUnit: '+ năm',
      label: 'kinh nghiệm',
    },
    {
      id: 'community',
      icon: 'community',
      targetValue: 5000,
      useThousandsSeparator: true,
      prefixSuffixUnit: '+',
      label: 'người đã được đồng hành',
    },
    {
      id: 'stories',
      icon: 'stories',
      targetValue: 200,
      useThousandsSeparator: false,
      prefixSuffixUnit: '+',
      label: 'học viên thành công',
      href: SUCCESS_STORIES_BASE_PATH,
    },
  ] as readonly AboutPortraitStatItem[],
  /**
   * Dải ảnh thành tựu của FitX & Nắng Wellness dưới khối giới thiệu:
   * Liên đoàn Thể dục Việt Nam vinh danh → Sinh nhật FitX 2 tuổi → Workshop FitX → Đào tạo HLV → Chuỗi Nắng Wellness.
   */
  achievementsHeading: 'Thành tựu nổi bật',
  achievementsAriaLabel: 'Dải ảnh thành tựu và hoạt động của FitX và Nắng Wellness',
  achievements: [
    {
      id: 'fitx-federation-award',
      title: 'Liên đoàn Thể dục Việt Nam vinh danh',
      description:
        'FitX được Liên đoàn Thể dục Việt Nam vinh danh tại sự kiện kỷ niệm 2 năm của FitX.',
      imageSrc: '/fitx/liendoan.png',
      imageAlt: 'Nguyễn Khánh Ly nhận hoa chúc mừng từ Liên đoàn Thể dục Việt Nam nhân dịp sinh nhật FitX 2 tuổi',
      imageWidth: 1368,
      imageHeight: 912,
      imageObjectPosition: '50% 42%',
    },
    {
      id: 'fitx-2nd-birthday',
      title: 'Sinh nhật FitX 2 tuổi',
      description:
        'Dịp để đội ngũ hướng dẫn viên và học viên cùng nhìn lại hai năm xây dựng cộng đồng FitX.',
      imageSrc: '/fitx/sinhnhat2y.png',
      imageAlt: 'Tập thể huấn luyện viên và học viên chụp ảnh kỷ niệm sinh nhật FitX 2 tuổi',
      imageWidth: 1320,
      imageHeight: 876,
      imageObjectPosition: '50% 54%',
    },
    {
      id: 'fitx-workshop',
      title: 'Workshop FitX',
      description:
        'Khánh Ly cùng đội ngũ FitX hướng dẫn người tham gia trải nghiệm các bài tập kháng lực kết hợp với âm nhạc.',
      imageSrc: talksWorkshopFitx,
      imageAlt:
        'Đông đảo học viên và đội ngũ huấn luyện viên FitX tại buổi workshop tập luyện nhóm',
      imageWidth: 1024,
      imageHeight: 683,
      imageObjectPosition: '50% 48%',
    },
    {
      id: 'fitx-coach-training',
      title: 'Đào tạo HLV',
      description:
        'FitX Academy tổ chức các khóa đào tạo hướng dẫn viên GroupX và kháng lực. Chứng nhận đào tạo do FitX cấp.',
      imageSrc: '/fitx/hlv.png',
      imageAlt: 'Nguyễn Khánh Ly trực tiếp đứng lớp đào tạo đội ngũ huấn luyện viên FitX',
      imageWidth: 1366,
      imageHeight: 2048,
      imageObjectPosition: '50% 32%',
    },
    {
      id: 'nang-wellness-space',
      title: 'Chuỗi Nắng Wellness',
      description:
        'Mô hình không gian dưỡng sinh do Khánh Ly sáng lập, dành cho những ai muốn dành thời gian thư giãn và chăm sóc bản thân.',
      imageSrc: '/nangwellness/space.png',
      imageAlt:
        'Không gian chuỗi Nắng Wellness với logo Nắng Wellness bên trái và khu cabin dưỡng sinh',
      imageWidth: 590,
      imageHeight: 332,
      imageObjectPosition: '8% 45%',
    },
  ] as readonly AboutAchievementPhotoItem[],
} as const

export interface AboutHighlightItem {
  id: string
  icon: AboutHighlightIcon
  value: string
  label: string
}

export const ABOUT_PAGE_CONTENT = {
  backHomeLabel: 'Quay lại Trang chủ',
  backHomeHref: '/',
  eyebrow: 'VỀ KHÁNH LY',
  fullName: 'Nguyễn Khánh Ly',
  roleLine: 'Nhà sáng lập FitX và Nắng Wellness',
  badgeLine: 'Doanh nhân · ThS. Dược sĩ · Cố vấn · Nhà đào tạo',
  homeBioLead:
    'Qua công việc dược sĩ và những buổi đứng lớp, tôi nhận ra nhiều người muốn chăm sóc sức khỏe nhưng khó duy trì giữa nhịp sống bận rộn. Từ đó, tôi xây dựng các mô hình và chương trình:',
  bioLead:
    'Qua công việc dược sĩ và những buổi đứng lớp, tôi nhận ra nhiều người muốn chăm sóc sức khỏe nhưng khó duy trì giữa lịch sống bận rộn.',
  introHighlights: [
    {
      id: 'fitx-nang',
      homeTitle: 'Xây dựng FitX & Nắng Wellness',
      title: 'FitX & Nắng Wellness',
      homeDescription: 'Phát triển mô hình tập kháng lực theo nhạc và không gian dưỡng sinh.',
      description:
        'Tôi xây dựng FitX để mọi người có nơi tập luyện cùng nhau và Nắng Wellness để người bận rộn có chỗ thư giãn, chăm sóc bản thân.',
    },
    {
      id: 'inspire-wellness',
      homeTitle: 'Inspire Wellness',
      title: 'Inspire Wellness',
      homeDescription: 'Chia sẻ kiến thức dinh dưỡng và tư vấn sức khỏe 1:1.',
      description:
        'Tôi chia sẻ kiến thức dinh dưỡng và tư vấn 1:1 để mỗi người tìm được cách ăn uống phù hợp với sinh hoạt hằng ngày.',
    },
    {
      id: 'inspire-wealth',
      homeTitle: 'Inspire Wealth',
      title: 'Inspire Wealth',
      homeDescription: 'Đào tạo và cố vấn khởi nghiệp trong lĩnh vực sức khỏe.',
      description:
        'Tôi dùng kinh nghiệm xây dựng FitX và Nắng Wellness để cố vấn cho người muốn khởi nghiệp trong lĩnh vực sức khỏe.',
    },
  ],
  portraitAlt: ABOUT_SECTION.portraitAlt,
  highlightsLabel: 'Số liệu đồng hành của Nguyễn Khánh Ly',
  highlights: [
    {
      id: 'experience',
      icon: 'experience',
      value: '5+ năm',
      label: 'kinh nghiệm',
    },
    {
      id: 'community',
      icon: 'community',
      value: '5.000+',
      label: 'người đã được đồng hành',
    },
  ] as readonly AboutHighlightItem[],
  brandsHeading: 'Hai mô hình tôi xây dựng',
  brands: [
    {
      id: 'fitx',
      title: 'Từ một lớp tập đến hệ thống FitX',
      highlight: '50+ cơ sở',
      description:
        'Ở FitX, chúng tôi kết hợp bài tập kháng lực với âm nhạc trong các lớp tập nhóm. Khi mở rộng từ lớp tập đến hệ thống 50+ cơ sở, công việc còn là xây dựng giáo án, đào tạo hướng dẫn viên và tổ chức để học viên được hỗ trợ trong suốt quá trình tập. FitX Academy là nơi đội ngũ hướng dẫn viên được đào tạo cho công việc đó.',
      ctaLabel: 'Khám phá FitX',
      href: INSPIRE_WEALTH_FITX_PATH,
      imageSrc: talksWorkshopFitx,
      imageAlt: 'Lớp tập nhóm và đội ngũ huấn luyện viên FitX',
      imageWidth: 1024,
      imageHeight: 683,
      imageObjectPosition: '50% 48%',
    },
    {
      id: 'nang-wellness',
      title: 'Nắng Wellness, một không gian để chăm sóc bản thân',
      highlight: null as string | null,
      description:
        'Với Nắng Wellness, tôi muốn tạo một nơi mà người bận rộn có thể dành thời gian cho mình. Cách tiếp cận bắt đầu từ những việc khách sẽ trực tiếp trải nghiệm: tìm hiểu không gian, chọn giờ ghé và được hướng dẫn tại cơ sở. Đây là cách tôi đưa việc chăm sóc sức khỏe chủ động đến gần hơn với lịch sinh hoạt của mỗi người.',
      ctaLabel: 'Khám phá Nắng Wellness',
      href: NANG_WELLNESS_BASE_PATH,
      imageSrc: '/nangwellness/space.png',
      imageAlt: 'Không gian chuỗi Nắng Wellness với logo bên trái và khu cabin dưỡng sinh',
      imageWidth: 590,
      imageHeight: 332,
      imageObjectPosition: '8% 45%',
    },
  ],
  milestonesHeading: 'Đào tạo, workshop và những dấu mốc FitX',
  milestonesIntro:
    'Tôi chia sẻ kiến thức và kinh nghiệm vận hành qua các buổi đào tạo hướng dẫn viên, workshop và những chương trình tập luyện cùng cộng đồng FitX.',
  milestones: [
    {
      id: 'fitx-coach-training',
      title: 'Đào tạo hướng dẫn viên tại FitX Academy',
      caption:
        'Các khóa K1–K11 đào tạo hướng dẫn viên GroupX và kháng lực, chứng nhận đào tạo do FitX cấp.',
      imageSrc: '/fitx/hlv.png',
      imageAlt: 'Nguyễn Khánh Ly trực tiếp đứng lớp đào tạo đội ngũ huấn luyện viên tại FitX Academy',
      imageWidth: 1366,
      imageHeight: 2048,
      imageObjectPosition: '50% 32%',
    },
    {
      id: 'fitx-workshop',
      title: 'Workshop FitX',
      caption:
        'Các buổi tập nhóm và workshop kết nối học viên, lan tỏa thói quen vận động đều đặn.',
      imageSrc: talksWorkshopFitx,
      imageAlt: 'Đông đảo học viên và đội ngũ huấn luyện viên FitX tại buổi workshop tập luyện nhóm',
      imageWidth: 1024,
      imageHeight: 683,
      imageObjectPosition: '50% 48%',
    },
    {
      id: 'fitx-2nd-birthday',
      title: 'Sinh nhật FitX 2 tuổi',
      caption:
        'Cột mốc nhìn lại hành trình gắn kết đội ngũ huấn luyện viên và cộng đồng học viên tại các cơ sở FitX.',
      imageSrc: '/fitx/sinhnhat2y.png',
      imageAlt: 'Tập thể huấn luyện viên và học viên chụp ảnh kỷ niệm sinh nhật FitX 2 tuổi',
      imageWidth: 1320,
      imageHeight: 876,
      imageObjectPosition: '50% 54%',
    },
    {
      id: 'fitx-federation-honor',
      title: 'FitX được Liên đoàn Thể dục Việt Nam vinh danh',
      caption:
        'FitX được Liên đoàn Thể dục Việt Nam ghi nhận và vinh danh vì những đóng góp cho phong trào rèn luyện sức khỏe cộng đồng.',
      imageSrc: '/fitx/liendoan.png',
      imageAlt: 'Nguyễn Khánh Ly nhận hoa chúc mừng từ Liên đoàn Thể dục Việt Nam',
      imageWidth: 1368,
      imageHeight: 912,
      imageObjectPosition: '50% 42%',
    },
  ],
  directionsHeading: 'Bạn muốn Khánh Ly đồng hành về điều gì?',
  directions: [
    {
      id: 'wellness',
      title: 'Chăm sóc sức khỏe',
      description: 'Kiến thức dinh dưỡng, tư vấn 1:1 và các gói chăm sóc.',
      targetLabel: 'Inspire Wellness',
      href: INSPIRE_WELLNESS_BASE_PATH,
    },
    {
      id: 'wealth',
      title: 'Cố vấn và học kinh doanh',
      description: 'Dành cho người muốn bắt đầu hoặc phát triển dịch vụ trong lĩnh vực sức khỏe.',
      targetLabel: 'Inspire Wealth',
      href: INSPIRE_WEALTH_BASE_PATH,
    },
  ],
  contactAction: {
    label: 'Liên hệ với Khánh Ly',
    href: buildContactHref(),
  },
} as const

export type ActionPromptCardIcon = 'health' | 'wealth'

export interface ActionPromptCardItem {
  id: 'health' | 'wealth'
  icon: ActionPromptCardIcon
  title: string
  description: string
  ctaLabel: string
  href: string
}

export const ACTION_PROMPT_SECTION = {
  id: 'dong-hanh',
  heading: 'Bạn muốn Khánh Ly đồng hành về điều gì?',
  cards: [
    {
      id: 'health',
      icon: 'health',
      title: 'Chăm sóc sức khỏe',
      description:
        'Bạn khó duy trì thói quen ăn uống hoặc chưa biết bắt đầu từ đâu để kiểm soát cân nặng? Tìm hiểu các gói tư vấn 1:1 cùng Khánh Ly để chọn hướng chăm sóc phù hợp với mục tiêu và lịch sinh hoạt của bạn.',
      ctaLabel: 'Khám phá Inspire Wellness',
      href: INSPIRE_WELLNESS_BASE_PATH,
    },
    {
      id: 'wealth',
      icon: 'wealth',
      title: 'Cố vấn khởi nghiệp',
      description:
        'Bạn có ý tưởng kinh doanh trong lĩnh vực sức khỏe nhưng chưa rõ nên phục vụ ai, thử dịch vụ nào trước hoặc vận hành ra sao? Tìm hiểu cách Khánh Ly cố vấn và đào tạo qua Inspire Wealth.',
      ctaLabel: 'Khám phá Inspire Wealth',
      href: INSPIRE_WEALTH_BASE_PATH,
    },
  ] as readonly ActionPromptCardItem[],
  contactAction: {
    label: 'Liên hệ với Khánh Ly',
    href: buildContactHref(),
  },
} as const

export const ON_STAGE_SECTION = {
  id: 'on-stage',
  heading: 'Sức khỏe và Khởi nghiệp',
  subtitle:
    'Khánh Ly chia sẻ về chăm sóc sức khỏe chủ động và đồng hành cùng những người muốn khởi nghiệp trong lĩnh vực sức khỏe.',
  moreLabel: 'Xem thêm trên Facebook',
  moreFacebookUrl: null as string | null,
  placeholderBadge: 'Ảnh minh họa',
  openModalLabel: 'Mở xem video chia sẻ',
  closeModalLabel: 'Đóng hộp thoại video',
  videoPendingMessage: 'Video sẽ được cập nhật',
} as const

/**
 * Danh sách 4 thẻ trong mục “Dinh dưỡng và Khởi nghiệp”.
 * Cách gắn file MP4 cho từng thẻ:
 * - Cách 1 (khuyên dùng với Vite / GitHub Pages): đặt file vào `src/assets/videos/chia-se-01.mp4`,
 *   thêm `import stageVideo01 from '../assets/videos/chia-se-01.mp4'` ở đầu file và gán `videoSrc: stageVideo01`.
 * - Cách 2: đặt file vào `public/videos/chia-se-01.mp4` và gán `videoSrc: './videos/chia-se-01.mp4'`.
 */
export const ON_STAGE_CLIPS: StageClipItem[] = [
  {
    id: 'stage-01',
    title: 'Xây dựng bữa ăn cân bằng',
    eventName: null,
    coverSrc: stagePlaceholder01,
    coverAlt: 'Ảnh minh họa chia sẻ trên sân khấu',
    coverWidth: 768,
    coverHeight: 1376,
    coverObjectPosition: '50% 18%',
    isPlaceholder: true,
    videoSrc: null,
    targetHref: INSPIRE_WELLNESS_BASE_PATH,
    targetLabel: 'Inspire Wellness',
    reelUrl: null,
  },
  {
    id: 'stage-02',
    title: 'Ăn uống lành mạnh khi bận rộn',
    eventName: null,
    coverSrc: stagePlaceholder02,
    coverAlt: 'Ảnh minh họa thảo luận tại buổi workshop',
    coverWidth: 768,
    coverHeight: 1376,
    coverObjectPosition: '50% 22%',
    isPlaceholder: true,
    videoSrc: null,
    targetHref: INSPIRE_WELLNESS_BASE_PATH,
    targetLabel: 'Inspire Wellness',
    reelUrl: null,
  },
  {
    id: 'stage-03',
    title: 'Tìm khách hàng đầu tiên cho mô hình chăm sóc sức khỏe',
    eventName: null,
    coverSrc: stagePlaceholder03,
    coverAlt: 'Ảnh minh họa trò chuyện chuyên đề',
    coverWidth: 768,
    coverHeight: 1376,
    coverObjectPosition: '50% 20%',
    isPlaceholder: true,
    videoSrc: null,
    targetHref: INSPIRE_WEALTH_BASE_PATH,
    targetLabel: 'Inspire Wealth',
    reelUrl: null,
  },
  {
    id: 'stage-04',
    title: 'Vận hành dịch vụ chăm sóc sức khỏe khi mới khởi nghiệp',
    eventName: null,
    coverSrc: stagePlaceholder04,
    coverAlt: 'Ảnh minh họa chia sẻ tại lớp học',
    coverWidth: 768,
    coverHeight: 1376,
    coverObjectPosition: '50% 18%',
    isPlaceholder: true,
    videoSrc: null,
    targetHref: INSPIRE_WEALTH_BASE_PATH,
    targetLabel: 'Inspire Wealth',
    reelUrl: null,
  },
]

export const TALKS_SECTION = {
  id: 'talks',
  heading: 'Talks & Workshop',
  subtitle: '',
  takeawaysHeading: 'Nội dung chia sẻ',
  ctaLabel: 'Trao đổi về chủ đề này',
  placeholderBadge: 'Ảnh minh họa',
  placeholderFrameTag: 'Khung ảnh tạm',
  placeholderFrameDefaultNote: 'Ảnh chia sẻ thực tế sẽ được cập nhật',
  pendingHint: 'Chờ kết nối với phần Liên hệ',
} as const

/**
 * Danh sách 2 thẻ hiển thị trong mục “Talks & Workshop” trên Trang chủ:
 * 1. Dinh dưỡng & chăm sóc sức khỏe (ảnh dọc chị Ly đeo micro chia sẻ tại buổi đào tạo)
 * 2. Cố vấn khởi nghiệp trong lĩnh vực sức khỏe chủ động (ảnh dọc chị Ly cầm micro chia sẻ trước phông hoa)
 */
export const TALKS_TOPICS: TalkTopicItem[] = [
  {
    id: 'nutrition-health',
    contactTopic: 'cham-soc-tu-van-suc-khoe',
    title: 'Dinh dưỡng & chăm sóc sức khỏe',
    description:
      'Khánh Ly chia sẻ cách xây dựng thói quen ăn uống phù hợp với lịch sinh hoạt và mục tiêu chăm sóc sức khỏe.',
    takeawaysHeading: 'Nội dung chia sẻ',
    takeaways: [
      'Lên thực đơn cân bằng cho những ngày bận rộn.',
      'Chọn thực phẩm và chuẩn bị bữa ăn dễ áp dụng.',
      'Xây dựng thói quen ăn uống có thể duy trì lâu dài.',
    ],
    ctaLabel: 'Trao đổi về dinh dưỡng',
    mediaLayout: 'portrait',
    imageSrc: talksDinhDuongSucKhoe,
    imageAlt:
      'Nguyễn Khánh Ly đeo micro chia sẻ kiến thức dinh dưỡng và chăm sóc sức khỏe tại buổi đào tạo',
    imageWidth: 609,
    imageHeight: 913,
    imageObjectPosition: '48% 36%',
    isPlaceholderImage: false,
    programName: null,
    duration: null,
    fee: null,
    confirmedOutcome: null,
    contactHref: buildContactHref('cham-soc-tu-van-suc-khoe'),
  },
  {
    id: 'startup-mentoring',
    contactTopic: 'co-van-khoi-nghiep',
    title: 'Cố vấn khởi nghiệp trong lĩnh vực sức khỏe chủ động',
    description:
      'Khánh Ly đồng hành cùng người sáng lập đang xây dựng mô hình kinh doanh trong lĩnh vực sức khỏe chủ động, từ xác định khách hàng đến thử nghiệm dịch vụ và tổ chức vận hành.',
    takeawaysHeading: 'Nội dung cố vấn',
    takeaways: [
      'Xác định nhóm khách hàng và nhu cầu cần giải quyết.',
      'Rà soát mô hình kinh doanh và chọn dịch vụ đầu tiên để thử nghiệm.',
      'Xác định ưu tiên vận hành khi đội ngũ và nguồn lực còn nhỏ.',
    ],
    ctaLabel: 'Trao đổi về cố vấn',
    mediaLayout: 'portrait',
    imageSrc: talksCoVanKhoiNghiep,
    imageAlt: 'Nguyễn Khánh Ly cầm micro chia sẻ trước phông hoa tại sự kiện',
    imageWidth: 683,
    imageHeight: 1024,
    imageObjectPosition: '56% 24%',
    isPlaceholderImage: false,
    programName: null,
    duration: null,
    fee: null,
    confirmedOutcome: null,
    contactHref: buildContactHref('co-van-khoi-nghiep'),
  },
]

/**
 * Dữ liệu & tư liệu ảnh tập luyện / Workshop FitX được bảo lưu để sử dụng cho tab FitX sau.
 */
export const FITX_RESERVED_TOPICS: TalkTopicItem[] = [
  {
    id: 'fitx-workshop',
    contactTopic: 'moi-chia-se-workshop',
    title: 'Workshop tập luyện FitX',
    description:
      'Các buổi thực hành cùng Khánh Ly và đội ngũ FitX, như workshop kháng lực kết hợp nhạc.',
    takeawaysHeading: 'Nội dung thực hành',
    takeaways: [
      'Làm quen với kháng lực cơ bản',
      'Tập động tác theo nhịp nhạc',
      'Chọn nhạc phù hợp với động tác',
    ],
    ctaLabel: 'Trao đổi về workshop',
    mediaLayout: 'wide',
    imageSrc: talksWorkshopFitx,
    imageAlt: 'Đông đảo học viên và đội ngũ huấn luyện chụp ảnh tập thể tại buổi Workshop tập luyện FitX',
    imageWidth: 1024,
    imageHeight: 683,
    isPlaceholderImage: false,
    programName: null,
    duration: null,
    fee: null,
    confirmedOutcome: null,
    contactHref: buildContactHref('moi-chia-se-workshop'),
  },
  {
    id: 'fitx-training-session',
    contactTopic: 'moi-chia-se-workshop',
    title: 'Hướng dẫn tập luyện tại FitX',
    description:
      'Trong các buổi chia sẻ và workshop, Khánh Ly mang kinh nghiệm huấn luyện tại FitX vào việc giúp người tham dự xây dựng thói quen vận động, ăn uống và nghỉ ngơi phù hợp với lịch sinh hoạt.',
    takeawaysHeading: 'Người tham dự nhận được gì',
    takeaways: [
      'Chọn hình thức vận động phù hợp',
      'Sắp xếp tập luyện và nghỉ ngơi trong tuần bận rộn',
      'Lập kế hoạch đơn giản để duy trì thói quen',
    ],
    ctaLabel: 'Mời chia sẻ về sức khỏe',
    mediaLayout: 'portrait',
    imageSrc: talksChamSocSucKhoe,
    imageAlt: 'Nguyễn Khánh Ly cầm đôi tạ hồng hướng dẫn học viên tập luyện tại phòng tập',
    imageWidth: 683,
    imageHeight: 1024,
    imageObjectPosition: '50% 42%',
    isPlaceholderImage: false,
    programName: null,
    duration: null,
    fee: null,
    confirmedOutcome: null,
    contactHref: buildContactHref('moi-chia-se-workshop'),
  },
]

export const FEATURED_EVENTS_SECTION = {
  id: 'su-kien',
  heading: 'Sự kiện nổi bật',
  pauseLabel: 'Tạm dừng',
  resumeLabel: 'Tiếp tục chạy',
  placeholderBadge: 'Minh họa',
} as const

/**
 * Danh sách Sự kiện nổi bật.
 * - Khi thay tư liệu thật: đặt ảnh vào `src/assets/images/`, cập nhật `import` ở đầu file,
 *   đổi `isPlaceholder: false`, cập nhật `title`, `imageAlt` và điền `detailUrl` (nếu có link bài viết/album).
 * - Nếu tổng số sự kiện ít đến mức nằm gọn trong khung nhìn, dải sẽ tự chuyển sang hàng tĩnh không chạy vòng lặp.
 */
export const FEATURED_EVENTS: FeaturedEventItem[] = [
  {
    id: 'event-01',
    title: 'Phiên đối thoại cùng người sáng lập trẻ',
    imageSrc: eventPlaceholder01,
    imageAlt: 'Ảnh minh họa phiên đối thoại cùng người sáng lập',
    imageWidth: 1024,
    imageHeight: 1024,
    imageObjectPosition: '50% 25%',
    isPlaceholder: true,
    detailUrl: null,
  },
  {
    id: 'event-02',
    title: 'Workshop chăm sóc sức khỏe chủ động nơi làm việc',
    imageSrc: eventPlaceholder02,
    imageAlt: 'Ảnh minh họa buổi workshop sức khỏe chủ động',
    imageWidth: 1024,
    imageHeight: 1024,
    imageObjectPosition: '50% 22%',
    isPlaceholder: true,
    detailUrl: null,
  },
  {
    id: 'event-03',
    title: 'Buổi gặp gỡ kết nối cố vấn và đội ngũ khởi nghiệp',
    imageSrc: eventPlaceholder03,
    imageAlt: 'Ảnh minh họa buổi gặp gỡ kết nối khởi nghiệp',
    imageWidth: 1024,
    imageHeight: 1024,
    imageObjectPosition: '50% 25%',
    isPlaceholder: true,
    detailUrl: null,
  },
  {
    id: 'event-04',
    title: 'Chia sẻ chuyên đề giữ nhịp năng lượng bền vững',
    imageSrc: eventPlaceholder04,
    imageAlt: 'Ảnh minh họa buổi chia sẻ chuyên đề',
    imageWidth: 1024,
    imageHeight: 1024,
    imageObjectPosition: '50% 20%',
    isPlaceholder: true,
    detailUrl: null,
  },
]

export const MEDIA_NETWORK_SECTION = {
  id: 'mang-luoi',
  heading: 'Mạng lưới truyền thông',
  previewNote: 'Bản minh họa tĩnh · mở trang chính thức khi cập nhật liên kết',
  followersUnitLabel: 'Người theo dõi',
  ctaLabel: 'Liên hệ hợp tác',
  ctaHref: buildContactHref() as string | null,
  contactTopic: undefined as ContactTopicId | undefined,
  pendingHint: 'Chờ kết nối tới mục Liên hệ (#lien-he)',
  pendingStatusMessage:
    '“Liên hệ hợp tác” đang ở trạng thái chờ kết nối · sẽ dẫn tới #lien-he khi hoàn thiện phần Liên hệ.',
} as const

/**
 * Danh sách kênh truyền thông của Nguyễn Khánh Ly.
 * - Khi có URL thật: điền chuỗi URL vào `url` (ví dụ `'https://www.facebook.com/...'`).
 * - Khi có số liệu thật: điền chuỗi vào `followers` (ví dụ `'25k+'`); để `null` sẽ không hiển thị con số.
 */
export const MEDIA_CHANNELS: MediaChannelItem[] = [
  {
    id: 'facebook',
    platform: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61596513240061',
    followers: null,
  },
  {
    id: 'tiktok',
    platform: 'tiktok',
    name: 'TikTok',
    url: null,
    followers: null,
  },
  {
    id: 'fitx',
    platform: 'fitx',
    name: 'FitX',
    url: 'https://fitx.vn/',
    followers: null,
    logoSrc: fitxLogo,
    logoWidth: 436,
    logoHeight: 436,
  },
  {
    id: 'instagram',
    platform: 'instagram',
    name: 'Instagram',
    url: null,
    followers: null,
  },
  {
    id: 'youtube',
    platform: 'youtube',
    name: 'YouTube',
    url: null,
    followers: null,
  },
]

export const FOOTER_CONTENT = {
  brand: 'Nguyễn Khánh Ly',
  summary:
    'Chia sẻ về dinh dưỡng, chăm sóc sức khỏe chủ động và cố vấn khởi nghiệp trong lĩnh vực sức khỏe.',
  navigationHeading: 'Điều hướng',
  contactHeading: 'Liên hệ',
  zaloButtonLabel: 'Nhắn Zalo',
  phoneAriaPrefix: 'Gọi số điện thoại',
  backToTopLabel: 'Về đầu trang',
  backToTopHref: '#hero',
} as const
