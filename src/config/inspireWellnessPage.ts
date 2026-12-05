import inspireWellnessBanner from '../assets/images/inspire-wellness-banner.jpg'
import type { ContactTopicId } from './contactForm'
import {
  findInspireWellnessEpisodeBySlug,
  type InspireWellnessEpisode,
} from './inspireWellness'
import { VIDEO_SERIES_BASE_PATH } from './inspireWellnessRoutes'
import { NANG_WELLNESS_BOOKING_HREF } from './nangWellness'

export type WellnessFatigueIcon = 'neck' | 'back' | 'relax'
export type WellnessChallengeIcon = 'schedule' | 'cycle' | 'compass'
export type WellnessDirectionIcon = 'fatloss' | 'endocrine' | 'metabolism' | 'detox'

export interface WellnessFatigueCard {
  id: string
  icon: WellnessFatigueIcon
  title: string
  description: string
}

export interface WellnessChallengeCard {
  id: string
  icon: WellnessChallengeIcon
  title: string
  description: string
}

export interface WellnessDirectionItem {
  id: string
  icon: WellnessDirectionIcon
  title: string
  description: string
  /**
   * Danh sách slug video từ Video Series (`INSPIRE_WELLNESS_BATCHES`) gắn riêng cho chủ đề này.
   * - Hiển thị tối đa 2 video đầu tiên khớp slug; để mảng rỗng `[]` sẽ chỉ hiện phần mô tả.
   * - 8 Reel mới nhất (mới -> cũ):
   *   'vi-sao-mot-duoc-si-chon-lam-dinh-duong'
   *   'vong-bung-bao-nhieu-la-bao-dong-suc-khoe'
   *   'can-thi-giam-nhung-vong-bung-thi-khong'
   *   '6-dieu-khong-nen-lam-neu-muon-vong-eo-thon-gon'
   *   'an-ca-the-gioi-ma-khong-lo-tang-can'
   *   'muon-giam-can-chi-can-cat-giam-calo'
   *   '2-cach-de-xep-v2-hieu-qua'
   *   '10-thuc-pham-quen-thuoc-it-duong-va-tinh-bot'
   * - 10 Reel trước đó:
   *   'top-3-loai-thuc-pham-tuong-healthy-nhung-lai-tang-can-vu-vu'
   *   'that-bai-chua-phai-la-thu-te-nhat'
   *   'khong-beo-co-nghia-la-khoe'
   *   'dot-quy-co-phai-la-bat-ngo'
   *   '4-dau-hieu-nguy-co-dot-quy'
   *   'an-uong-vo-toi-va-va-ton-thuong-mach-mau'
   *   'mi-goi-va-dot-quy-co-lien-quan-khong'
   *   '3-su-that-ve-mach-mau-ma-rat-it-ai-biet'
   *   'ca-phe-tot-hay-khong-tot'
   *   'top-5-nguy-co-suc-khoe-den-tu-mo-noi-tang'
   */
  relatedVideoSlugs: readonly string[]
  /**
   * Nhãn nhóm video của riêng thẻ này (mặc định dùng `'Video liên quan'`).
   * Với thẻ mới chỉ có clip liên quan gián tiếp, đặt nhãn rõ ràng như `'Xem thêm về dinh dưỡng'` hoặc `'Xem thêm về ăn uống'`.
   */
  relatedVideosHeading?: string
}

export const MAX_RELATED_VIDEOS_PER_TOPIC = 2

export function resolveTopicRelatedVideos(
  slugs: readonly string[],
  limit = MAX_RELATED_VIDEOS_PER_TOPIC
): InspireWellnessEpisode[] {
  const episodes: InspireWellnessEpisode[] = []
  const seen = new Set<string>()
  for (const rawSlug of slugs) {
    if (episodes.length >= limit) break
    const slug = rawSlug.trim().toLowerCase()
    if (!slug || seen.has(slug)) continue
    const found = findInspireWellnessEpisodeBySlug(slug)
    if (found) {
      seen.add(slug)
      episodes.push(found)
    }
  }
  return episodes
}

/**
 * Cấu trúc dữ liệu cho từng gói chăm sóc sức khỏe 1:1.
 *
 * Quy tắc hiển thị:
 * - Chỉ hiển thị các trường đã được chị Khánh Ly duyệt (giá trị khác `null` và không rỗng).
 * - Ghi chú nội bộ (KHÔNG hiển thị ra giao diện khi chưa chốt):
 *   1) Quà tặng “21 chủ đề dinh dưỡng”: điền vào trường `approvedGift` của đúng gói áp dụng sau khi xác nhận.
 *   2) Cam kết đồng hành: điền vào trường `approvedCommitment` sau khi chốt phạm vi và nội dung cụ thể.
 *   3) Đối tượng phù hợp, số buổi, hình thức theo dõi và tài liệu đi kèm: bổ sung lần lượt vào
 *      `suitableFor`, `sessionCount`, `trackingFormat`, `materials` và `approvedBenefits`.
 */
export interface WellnessCarePackage {
  id: string
  durationBadge: string
  title: string
  approvedSummary: string | null
  suitableFor: string | null
  sessionCount: string | null
  trackingFormat: string | null
  materials: readonly string[] | null
  approvedBenefits: readonly string[] | null
  /** Ghi chú nội bộ: bổ sung quà tặng “21 chủ đề dinh dưỡng” khi xác nhận gói áp dụng */
  approvedGift: string | null
  /** Ghi chú nội bộ: bổ sung cam kết sau khi xác nhận nội dung cụ thể */
  approvedCommitment: string | null
  ctaLabel: string
}

export const WELLNESS_PACKAGES_SECTION_ID = 'goi-cham-soc'
export const WELLNESS_CONTACT_TOPIC: ContactTopicId = 'cham-soc-tu-van-suc-khoe'

export const INSPIRE_WELLNESS_LANDING_CONTENT = {
  hero: {
    bannerSrc: inspireWellnessBanner,
    bannerAlt:
      'Dược sĩ Khánh Ly – Inspire Wellness: Truyền cảm hứng sống khỏe, chia sẻ kiến thức dinh dưỡng khoa học',
    bannerWidth: 960,
    bannerHeight: 541,
    leadLine: 'Tư vấn dinh dưỡng và chăm sóc sức khỏe 1:1 cùng Dược sĩ Khánh Ly',
    ctaLabel: 'Xem các gói chăm sóc',
    ctaHref: `#${WELLNESS_PACKAGES_SECTION_ID}`,
  },

  fatigue: {
    id: 'cang-moi-co-the',
    heading: 'Bạn thường thấy cơ thể căng mỏi ở đâu?',
    items: [
      {
        id: 'neck-shoulder-tension',
        icon: 'neck',
        title: 'Căng mỏi cổ, vai, gáy',
        description:
          'Cuối ngày làm việc, bạn hay thấy vai nặng, cổ căng và muốn dành chút thời gian để thư giãn.',
      },
      {
        id: 'back-body-fatigue',
        icon: 'back',
        title: 'Lưng và cơ thể nhức mỏi',
        description:
          'Sau một ngày ngồi lâu, đứng nhiều hoặc di chuyển liên tục, cơ thể bạn thường thấy mỏi và khó thả lỏng.',
      },
      {
        id: 'hard-to-unwind',
        icon: 'relax',
        title: 'Khó thư giãn sau một ngày bận rộn',
        description:
          'Bạn muốn có một khoảng thời gian yên tĩnh để nghỉ ngơi và chăm sóc bản thân.',
      },
    ] as readonly WellnessFatigueCard[],
  },

  nangSpace: {
    id: 'den-voi-nang-wellness',
    eyebrow: 'KHÔNG GIAN DƯỠNG SINH & THƯ GIÃN',
    heading: 'Đến với Nắng Wellness',
    description:
      'Nắng Wellness là không gian dưỡng sinh và thư giãn dành cho những ai muốn dành thời gian nghỉ ngơi và chăm sóc bản thân. Bạn có thể xem trước không gian, tìm hiểu trải nghiệm và hẹn một buổi ghé Nắng.',
    ctaLabel: 'Đặt lịch tại Nắng Wellness',
    ctaHref: NANG_WELLNESS_BOOKING_HREF,
    imageSrc: '/nangwellness/space2.png',
    imageAlt: 'Không gian đón tiếp và thư giãn sáng tự nhiên tại Nắng Wellness',
    imageWidth: 590,
    imageHeight: 369,
  },

  challenges: {
    heading: 'Vì sao bạn khó duy trì thay đổi?',
    items: [
      {
        id: 'busy-schedule',
        icon: 'schedule',
        title: 'Lịch bận khiến bữa ăn thất thường',
        description:
          'Khi công việc kéo dài, bạn dễ dời bữa hoặc chọn món theo những gì có sẵn.',
      },
      {
        id: 'diet-relapse',
        icon: 'cycle',
        title: 'Ăn kiêng một thời gian rồi quay lại nếp cũ',
        description:
          'Bạn từng theo một chế độ ăn, nhưng thấy khó duy trì khi đi làm, ăn ngoài hoặc ăn cùng gia đình.',
      },
      {
        id: 'too-much-advice',
        icon: 'compass',
        title: 'Có nhiều lời khuyên, khó chọn việc cần làm trước',
        description:
          'Bạn muốn thay đổi nhưng chưa rõ nên bắt đầu từ bữa ăn nào hay thói quen nào.',
      },
    ] as readonly WellnessChallengeCard[],
  },

  approach: {
    heading: 'Khánh Ly đồng hành với bạn thế nào?',
    intro:
      'Tư vấn cá nhân 1:1 bắt đầu bằng việc trao đổi trực tiếp về mục tiêu, thói quen ăn uống và lịch sinh hoạt hiện tại để xác định việc cần ưu tiên trước.',
    relatedVideosHeading: 'Video liên quan',
    /**
     * Bốn chủ đề đồng hành chính (bố cục 2 × 2 trên desktop, xếp dọc trên mobile).
     * Thay đổi mảng `relatedVideoSlugs` (tối đa 2 slug) để chọn video liên quan riêng cho từng chủ đề;
     * chủ đề để `[]` sẽ chỉ hiển thị phần mô tả.
     */
    directions: [
      {
        id: 'giam-mo-chuyen-sau',
        icon: 'fatloss',
        title: 'Giảm mỡ chuyên sâu',
        description:
          'Cùng Khánh Ly nhìn lại cách ăn uống, vận động và những lần bạn từng thử giảm cân để xác định việc nên ưu tiên trước.',
        relatedVideosHeading: 'Video liên quan',
        relatedVideoSlugs: [
          'vong-bung-bao-nhieu-la-bao-dong-suc-khoe',
          'can-thi-giam-nhung-vong-bung-thi-khong',
        ],
      },
      {
        id: 'dinh-duong-noi-tiet',
        icon: 'endocrine',
        title: 'Dinh dưỡng và sức khỏe nội tiết',
        description:
          'Trao đổi về những băn khoăn của bạn quanh dinh dưỡng và sức khỏe nội tiết, bắt đầu từ mục tiêu và thói quen sinh hoạt hiện tại.',
        relatedVideosHeading: 'Xem thêm về dinh dưỡng',
        relatedVideoSlugs: [
          'vi-sao-mot-duoc-si-chon-lam-dinh-duong',
          'khong-beo-co-nghia-la-khoe',
        ],
      },
      {
        id: 'dinh-duong-chuyen-hoa',
        icon: 'metabolism',
        title: 'Dinh dưỡng và chuyển hóa',
        description:
          'Nhìn lại khẩu phần và cách chọn món trong một ngày bình thường để tìm những thay đổi phù hợp với lịch sinh hoạt của bạn.',
        relatedVideosHeading: 'Video liên quan',
        relatedVideoSlugs: [
          '10-thuc-pham-quen-thuoc-it-duong-va-tinh-bot',
          'top-5-nguy-co-suc-khoe-den-tu-mo-noi-tang',
        ],
      },
      {
        id: 'cau-hoi-ve-thai-doc',
        icon: 'detox',
        title: 'Ăn uống và những câu hỏi về “thải độc”',
        description:
          'Nếu bạn đang phân vân trước các chế độ ăn hoặc đồ uống được giới thiệu là “thải độc”, đây là nơi tìm hiểu thêm trước khi quyết định thử.',
        relatedVideosHeading: 'Xem thêm về ăn uống',
        relatedVideoSlugs: [
          'top-3-loai-thuc-pham-tuong-healthy-nhung-lai-tang-can-vu-vu',
          'ca-phe-tot-hay-khong-tot',
        ],
      },
    ] as readonly WellnessDirectionItem[],
  },

  packages: {
    id: WELLNESS_PACKAGES_SECTION_ID,
    heading: 'Bạn nhận được gì khi đăng ký?',
    pendingDetailsNote:
      'Trao đổi trực tiếp cùng Khánh Ly để nhận thông tin chi tiết về lộ trình và hình thức đồng hành phù hợp với mục tiêu của bạn.',
    fieldLabels: {
      suitableFor: 'Đối tượng phù hợp',
      sessionCount: 'Số buổi',
      trackingFormat: 'Hình thức theo dõi',
      materials: 'Tài liệu',
      benefits: 'Quyền lợi',
      gift: 'Quà tặng đi kèm',
      commitment: 'Cam kết đồng hành',
    },
    items: [
      {
        id: 'goi-7-ngay',
        durationBadge: '7 ngày',
        title: 'Gói chăm sóc 7 ngày',
        approvedSummary: null,
        suitableFor: null,
        sessionCount: null,
        trackingFormat: null,
        materials: null,
        approvedBenefits: null,
        approvedGift: null,
        approvedCommitment: null,
        ctaLabel: 'Hỏi về gói này',
      },
      {
        id: 'goi-21-ngay',
        durationBadge: '21 ngày',
        title: 'Gói chăm sóc 21 ngày',
        approvedSummary: null,
        suitableFor: null,
        sessionCount: null,
        trackingFormat: null,
        materials: null,
        approvedBenefits: null,
        approvedGift: null,
        approvedCommitment: null,
        ctaLabel: 'Hỏi về gói này',
      },
      {
        id: 'goi-90-ngay',
        durationBadge: '90 ngày',
        title: 'Gói chăm sóc 90 ngày',
        approvedSummary: null,
        suitableFor: null,
        sessionCount: null,
        trackingFormat: null,
        materials: null,
        approvedBenefits: null,
        approvedGift: null,
        approvedCommitment: null,
        ctaLabel: 'Hỏi về gói này',
      },
    ] as readonly WellnessCarePackage[],
  },

  footerLink: {
    label: 'Xem Video Series',
    href: VIDEO_SERIES_BASE_PATH,
  },
} as const

