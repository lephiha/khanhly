import talksCoVanKhoiNghiep from '../assets/images/talks-co-van-khoi-nghiep.jpg'
import fitxWorkshopPhoto from '../assets/images/talks-workshop-fitx.jpg'
import type { ContactTopicId } from './contactForm'

export const INSPIRE_WEALTH_BASE_PATH = '/inspire-wealth/'
export const INSPIRE_WEALTH_BUSINESS_PATH = '/inspire-wealth/hoc-kinh-doanh-online/'
export const INSPIRE_WEALTH_FITX_PATH = '/inspire-wealth/fitx/'
export const INSPIRE_WEALTH_NANG_PATH = '/inspire-wealth/nang-wellness/'

export type InspireWealthPillarIcon = 'business' | 'fitx' | 'nang'

export interface InspireWealthPillarItem {
  id: 'hoc-kinh-doanh-online' | 'fitx' | 'nang-wellness'
  icon: InspireWealthPillarIcon
  title: string
  highlight?: string
  badge?: string
  description: string
  /** Ảnh thật cục bộ trong dự án (`null` khi chưa có ảnh không gian thực tế phù hợp) */
  imageSrc: string | null
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  imageObjectPosition?: string
  /** Đường dẫn trang chi tiết riêng */
  detailHref: string
}

export const INSPIRE_WEALTH_PAGE_CONTENT = {
  eyebrow: 'INSPIRE WEALTH',
  heading: 'Kinh doanh và khởi nghiệp trong lĩnh vực sức khỏe',
  intro:
    'Bạn đang tìm hiểu cách bắt đầu kinh doanh trong lĩnh vực sức khỏe? Inspire Wealth là nơi Khánh Ly chia sẻ kinh nghiệm xây dựng và vận hành dịch vụ. Bạn có thể bắt đầu từ nội dung học kinh doanh online hoặc tìm hiểu hai mô hình FitX và Nắng Wellness.',
  pillarsAriaLabel: 'Ba hướng tìm hiểu tại Inspire Wealth',
  pillars: [
    {
      id: 'hoc-kinh-doanh-online',
      icon: 'business',
      title: 'Học kinh doanh online',
      highlight: 'Từ ý tưởng đến dịch vụ đầu tiên',
      description:
        'Xác định nhóm khách hàng bạn muốn phục vụ, chọn nhu cầu cần giải quyết và xây dựng một dịch vụ đủ rõ để đưa ra thử nghiệm.',
      imageSrc: talksCoVanKhoiNghiep,
      imageAlt: 'Nguyễn Khánh Ly chia sẻ kiến thức kinh doanh và khởi nghiệp tại buổi đào tạo',
      imageWidth: 683,
      imageHeight: 1024,
      imageObjectPosition: '52% 18%',
      detailHref: INSPIRE_WEALTH_BUSINESS_PATH,
    },
    {
      id: 'fitx',
      icon: 'fitx',
      title: 'FitX',
      badge: '50+ cơ sở',
      description:
        'Mô hình tập kháng lực theo nhạc, phát triển từ các lớp tập nhóm đến hệ thống phòng tập và chương trình đào tạo hướng dẫn viên.',
      imageSrc: fitxWorkshopPhoto,
      imageAlt:
        'Đội ngũ huấn luyện viên và học viên FitX chụp ảnh tập thể tại buổi workshop tập luyện',
      imageWidth: 1024,
      imageHeight: 683,
      imageObjectPosition: '50% 48%',
      detailHref: INSPIRE_WEALTH_FITX_PATH,
    },
    {
      id: 'nang-wellness',
      icon: 'nang',
      title: 'Nắng Wellness',
      badge: '10+ cơ sở',
      description:
        'Mô hình không gian dưỡng sinh dành cho người bận rộn. Tìm hiểu cách Nắng xây dựng trải nghiệm tại cơ sở và hướng phát triển chuỗi.',
      imageSrc: '/nangwellness/space.png',
      imageAlt: 'Không gian chuỗi Nắng Wellness với logo bên trái và khu cabin dưỡng sinh',
      imageWidth: 590,
      imageHeight: 332,
      imageObjectPosition: '8% 45%',
      detailHref: INSPIRE_WEALTH_NANG_PATH,
    },
  ] as readonly InspireWealthPillarItem[],
  primaryCtaLabel: 'Trao đổi về kinh doanh',
  contactTopic: 'co-van-khoi-nghiep' as ContactTopicId,
} as const
