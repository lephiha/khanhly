import fitxWorkshopPhoto from '../assets/images/talks-workshop-fitx.jpg'
import type { ContactTopicId } from './contactForm'

export const INSPIRE_WEALTH_BASE_PATH = '/inspire-wealth/'

export interface InspireWealthSubCard {
  id: string
  title: string
  paragraphs: readonly string[]
}

export interface InspireWealthModelItem {
  id: 'fitx' | 'nang-wellness'
  name: string
  description?: string
  subCards?: readonly InspireWealthSubCard[]
  imageSrc: string | null
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  imageObjectPosition?: string
  ctaLabel?: string
  ctaUrl?: string
}

export const INSPIRE_WEALTH_PAGE_CONTENT = {
  eyebrow: 'Inspire Wealth',
  heading: 'Cơ hội khởi nghiệp trong lĩnh vực sức khỏe',
  introParagraphs: [
    'Khi nghĩ về việc khởi nghiệp trong lĩnh vực sức khỏe, tôi thường bắt đầu bằng một câu hỏi: Mọi người đang gặp khó khăn gì khi chăm sóc bản thân mỗi ngày?',
    'Có người muốn tập luyện đều đặn nhưng khó tìm được một lịch tập phù hợp. Có người muốn ăn uống cân bằng hơn nhưng chưa biết sắp xếp bữa ăn trong một tuần bận rộn. Đó là hai nhu cầu khác nhau, và cũng là hai góc nhìn để tôi giới thiệu FitX và Nắng Wellness.',
  ],
  models: [
    {
      id: 'fitx',
      name: 'FitX',
      description: 'Từ nhu cầu tập luyện đến mô hình tổ chức lớp và đồng hành cùng học viên.',
      imageSrc: fitxWorkshopPhoto,
      imageAlt:
        'Đội ngũ huấn luyện viên và học viên FitX chụp ảnh tập thể tại buổi workshop tập luyện',
      imageWidth: 1024,
      imageHeight: 683,
      imageObjectPosition: '50% 48%',
      ctaLabel: 'Tìm hiểu FitX',
      ctaUrl: 'https://fitx.vn/',
    },
    {
      id: 'nang-wellness',
      name: 'Nắng Wellness',
      subCards: [
        {
          id: 'hom-nay-an-gi',
          title: 'Mọi chuyện bắt đầu từ câu hỏi “Hôm nay ăn gì?”',
          paragraphs: [
            'Hãy hình dung một buổi chiều bạn vừa xong việc, mở điện thoại để đặt đồ ăn rồi lại chọn món quen vì chẳng còn thời gian nghĩ thêm. Sáng mai, bạn có thể vẫn muốn ăn uống chỉn chu hơn, nhưng đến giờ ăn, mọi thứ lại phụ thuộc vào lịch họp và những gì có sẵn gần chỗ làm.',
            'Đó là câu hỏi tôi muốn bắt đầu với Nắng Wellness. Nếu một người đã muốn chăm sóc sức khỏe của mình, điều gì sẽ giúp họ biến mong muốn đó thành một lựa chọn vừa sức ngay trong ngày bình thường của họ?',
          ],
        },
        {
          id: 'tu-mot-bua-an',
          title: 'Từ một bữa ăn đến ý tưởng về một dịch vụ',
          paragraphs: [
            'Với Nắng Wellness, tôi muốn phát triển một mô hình dinh dưỡng và chăm sóc sức khỏe chủ động bắt đầu từ thói quen ăn uống hằng ngày. Hãy lấy ví dụ một người thường xuyên ăn trưa ngoài văn phòng. Trước khi nghĩ đến việc thay đổi cả tuần ăn uống, tôi muốn hiểu họ có bao nhiêu thời gian nghỉ trưa, thường chọn món ở đâu và điều gì khiến họ khó duy trì một lựa chọn mới. Những chi tiết đó giúp tôi hình dung dịch vụ cần hỗ trợ họ ở bước nào.',
          ],
        },
        {
          id: 'khoi-nghiep-suc-khoe',
          title: 'Nếu bạn cũng muốn khởi nghiệp trong lĩnh vực sức khỏe',
          paragraphs: [
            'Khi có một ý tưởng, tôi nghĩ đáng dành thời gian để hỏi ba điều. Bạn muốn phục vụ ai trước? Trong một ngày bình thường, họ đang vướng việc gì? Và bạn có thể thử một dịch vụ nhỏ nào để xem họ có muốn dùng tiếp? Đó cũng là cách tôi muốn trao đổi với những bạn đang tìm hướng đi trong lĩnh vực này, từ lúc còn là ý tưởng đến khi đã có những khách hàng đầu tiên.',
          ],
        },
      ],
      imageSrc: null,
    },
  ] as readonly InspireWealthModelItem[],
  closingParagraph:
    'Nếu bạn quan tâm đến Nắng Wellness hoặc đang có một ý tưởng trong lĩnh vực sức khỏe chủ động, hãy kể tôi nghe bạn đang ở bước nào. Chúng ta có thể bắt đầu từ câu hỏi bạn đang vướng nhất.',
  primaryCtaLabel: 'Trao đổi về cơ hội hợp tác',
  contactTopic: 'co-van-khoi-nghiep' as ContactTopicId,
} as const
