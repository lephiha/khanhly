import talksCoVanKhoiNghiep from '../assets/images/talks-co-van-khoi-nghiep.jpg'
import fitxWorkshopPhoto from '../assets/images/talks-workshop-fitx.jpg'
import type { ContactTopicId } from './contactForm'

export const INSPIRE_WEALTH_BASE_PATH = '/inspire-wealth/'

export type InspireWealthPillarIcon = 'business' | 'fitx' | 'nang'

export interface InspireWealthPillarItem {
  id: 'hoc-kinh-doanh-online' | 'fitx' | 'nang-wellness'
  icon: InspireWealthPillarIcon
  title: string
  description: string
  /** Ảnh thật cục bộ trong dự án (`null` khi chưa có ảnh không gian thực tế phù hợp) */
  imageSrc: string | null
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  imageObjectPosition?: string
  /** Đường dẫn trang chi tiết riêng (để `null` ở đợt tổng quan; gắn khi có trang chi tiết tương ứng) */
  detailHref: string | null
}

export const INSPIRE_WEALTH_PAGE_CONTENT = {
  eyebrow: 'INSPIRE WEALTH',
  heading: 'Học kinh doanh và khởi nghiệp trong lĩnh vực sức khỏe',
  intro:
    'Bạn có ý tưởng kinh doanh trong lĩnh vực sức khỏe nhưng chưa rõ nên phục vụ ai hay đưa dịch vụ đầu tiên ra thị trường thế nào? Qua Inspire Wealth, tôi chia sẻ kiến thức kinh doanh và đồng hành cùng bạn làm rõ những bước đầu tiên. FitX và Nắng Wellness là hai mô hình để bạn tìm hiểu cách một dịch vụ được xây dựng từ nhu cầu thực tế.',
  pillarsAriaLabel: 'Ba hướng tìm hiểu tại Inspire Wealth',
  pillars: [
    {
      id: 'hoc-kinh-doanh-online',
      icon: 'business',
      title: 'Học kinh doanh online',
      description:
        'Dành cho người mới bắt đầu hoặc đang phát triển một mô hình trong lĩnh vực sức khỏe. Tìm hiểu cách xác định khách hàng, xây dựng dịch vụ đầu tiên và chuẩn bị thử ý tưởng trên thị trường.',
      imageSrc: talksCoVanKhoiNghiep,
      imageAlt: 'Nguyễn Khánh Ly chia sẻ kiến thức kinh doanh và khởi nghiệp tại buổi đào tạo',
      imageWidth: 683,
      imageHeight: 1024,
      imageObjectPosition: '52% 18%',
      detailHref: null,
    },
    {
      id: 'fitx',
      icon: 'fitx',
      title: 'FitX',
      description:
        'FitX kết hợp tập kháng lực với âm nhạc trong các lớp tập nhóm. Đây là một mô hình để tìm hiểu cách thiết kế trải nghiệm tập luyện, tổ chức lớp và đồng hành cùng học viên.',
      imageSrc: fitxWorkshopPhoto,
      imageAlt:
        'Đội ngũ huấn luyện viên và học viên FitX chụp ảnh tập thể tại buổi workshop tập luyện',
      imageWidth: 1024,
      imageHeight: 683,
      imageObjectPosition: '50% 48%',
      detailHref: null,
    },
    {
      id: 'nang-wellness',
      icon: 'nang',
      title: 'Nắng Wellness',
      description:
        'Nắng Wellness là không gian chăm sóc sức khỏe chủ động dành cho người bận rộn. Mô hình bắt đầu từ câu hỏi liệu một buổi chăm sóc sức khỏe có thể vừa vặn thế nào trong lịch sinh hoạt hằng ngày.',
      // Chưa có ảnh thật không gian Nắng Wellness trong dự án — thay ảnh thật tại đây khi sẵn sàng
      imageSrc: null,
      detailHref: null,
    },
  ] as readonly InspireWealthPillarItem[],
  primaryCtaLabel: 'Trao đổi về kinh doanh',
  contactTopic: 'co-van-khoi-nghiep' as ContactTopicId,
} as const
