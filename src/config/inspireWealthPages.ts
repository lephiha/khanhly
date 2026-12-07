import fitxWorkshopPhoto from '../assets/images/talks-workshop-fitx.jpg'
import talksChamSocPhoto from '../assets/images/talks-cham-soc-suc-khoe.jpg'
import talksCoVanPhoto from '../assets/images/talks-co-van-khoi-nghiep.jpg'
import event01 from '../assets/images/event-placeholder-01.jpg'
import event02 from '../assets/images/event-placeholder-02.jpg'
import event03 from '../assets/images/event-placeholder-03.jpg'
import { HERO_PORTRAIT } from './heroPortrait'
import type { ContactTopicId } from './contactForm'
import { INSPIRE_WEALTH_BASE_PATH } from './inspireWealth'
import { NANG_WELLNESS_BASE_PATH } from './nangWellness'

export interface FitxProgramItem {
  id: string
  name: string
  description: string
  status: 'Đang mở lớp' | 'Đang cập nhật lịch mở lớp'
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageObjectPosition?: string
}

export interface FitxTrainingItem {
  id: string
  batchLabel: string
  title: string
  status: 'Đã tổ chức' | 'Đang diễn ra'
  summary: string
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageObjectPosition?: string
}

export interface FitxCoachStory {
  id: string
  name: string
  role: string
  disciplines: string
  milestone: string
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageObjectPosition?: string
}

export interface FitxGymBranch {
  id: string
  name: string
  address: string
  directionsUrl: string
}

export const FITX_PAGE_CONTENT = {
  backLink: {
    label: 'Quay lại Inspire Wealth',
    href: INSPIRE_WEALTH_BASE_PATH,
  },
  hero: {
    eyebrow: 'MÔ HÌNH TẬP LUYỆN · FITX',
    title: 'Tập kháng lực theo nhạc cùng FitX',
    subtitle:
      'Kết hợp tập kháng lực và âm nhạc trong các lớp tập nhóm cùng hướng dẫn viên được đào tạo bài bản, giúp bạn duy trì nhịp vận động đều đặn và đo lường được kết quả.',
    imageSrc: fitxWorkshopPhoto,
    imageAlt: 'Lớp tập nhóm và workshop FitX với đông đảo học viên và huấn luyện viên',
    imageWidth: 1024,
    imageHeight: 683,
    primaryCta: {
      label: 'Xem các môn tập',
      href: '#mon-tap',
    },
    secondaryCta: {
      label: 'Tìm lớp tập',
      href: '#phong-tap',
    },
  },
  programs: {
    id: 'mon-tap',
    eyebrow: 'CHƯƠNG TRÌNH TẬP LUYỆN',
    heading: 'Các môn tập tại FitX',
    allProgramsLabel: 'Xem toàn bộ chương trình',
    allProgramsUrl: 'https://fitx.vn',
    spotlight: {
      badge: 'Chương trình cốt lõi',
      name: 'Kháng Lực Độ Dáng',
      status: 'Đang mở lớp' as const,
      summary:
        'Lớp tập kháng lực theo nhóm (GroupX) kết hợp âm nhạc trong khoảng 60 phút mỗi buổi, áp dụng nguyên lý tăng tải dần với tạ tay, tạ đòn, dây kháng lực và trọng lượng cơ thể để xây dựng cơ nạc và định hình vóc dáng.',
      highlights: [
        'Thời lượng khoảng 60 phút/buổi, phù hợp cho cả người mới bắt đầu',
        'Giáo án tăng tải dần kết hợp quy trình theo dõi chỉ số và dinh dưỡng',
        'Tập theo nhóm cùng hướng dẫn viên chỉnh kỹ thuật trực tiếp',
      ],
      imageSrc: '/fitx/sinhnhat2y.png',
      imageAlt: 'Đội ngũ huấn luyện viên và học viên tập luyện tại sự kiện FitX',
      imageWidth: 1320,
      imageHeight: 876,
    },
    items: [
      {
        id: 'cardio-groupx',
        name: 'Cardio GroupX',
        description:
          'Các lớp vận động nhịp điệu theo nhạc giúp nâng cao sức bền tim mạch và tiêu hao năng lượng.',
        status: 'Đang mở lớp',
        imageSrc: event01,
        imageAlt: 'Lớp tập Cardio GroupX theo nhạc tại FitX',
        imageWidth: 960,
        imageHeight: 900,
      },
      {
        id: 'pt-1-1-coaching',
        name: 'PT 1:1 & Online Coaching',
        description:
          'Huấn luyện cá nhân hóa kết hợp lộ trình dinh dưỡng và theo dõi chỉ số cơ thể định kỳ.',
        status: 'Đang mở lớp',
        imageSrc: talksChamSocPhoto,
        imageAlt: 'Tư vấn và hướng dẫn tập luyện cá nhân hóa',
        imageWidth: 960,
        imageHeight: 640,
      },
      {
        id: 'hiit-step',
        name: 'HIIT & Cardio với bục',
        description:
          'Tập ngắt quãng cường độ cao và thể dục nhịp điệu trên bục để tăng sức bền tim mạch.',
        status: 'Đang cập nhật lịch mở lớp',
        imageSrc: event02,
        imageAlt: 'Hoạt động tập luyện cường độ cao theo nhóm',
        imageWidth: 960,
        imageHeight: 900,
      },
      {
        id: 'cycling-kickboxing',
        name: 'FitX Cycling & Kickboxing',
        description:
          'Đạp xe trong phòng tập kết hợp âm thanh ánh sáng hoặc tập đối kháng giải tỏa căng thẳng.',
        status: 'Đang cập nhật lịch mở lớp',
        imageSrc: event03,
        imageAlt: 'Lớp tập vận động năng lượng cao',
        imageWidth: 960,
        imageHeight: 900,
      },
      {
        id: 'aerobic',
        name: 'Aerobic',
        description:
          'Tập theo nhạc với các tổ hợp bước chân và động tác toàn thân. Hướng dẫn viên chỉ từng động tác trước khi ghép thành bài.',
        status: 'Đang mở lớp',
        imageSrc: fitxWorkshopPhoto,
        imageAlt:
          'Lớp tập nhóm FitX với học viên và hướng dẫn viên thực hành bài tập theo nhạc',
        imageWidth: 1024,
        imageHeight: 683,
        imageObjectPosition: '50% 48%',
      },
    ] as readonly FitxProgramItem[],
  },
  trainings: {
    id: 'dao-tao',
    eyebrow: 'ĐÀO TẠO HƯỚNG DẪN VIÊN',
    heading: 'Đào tạo & hoạt động FitX',
    intro:
      'Các khóa K1–K11 thuộc chương trình đào tạo hướng dẫn viên GroupX và kháng lực của FitX Academy. Chứng nhận đào tạo do FitX cấp.',
    items: [
      {
        id: 'k1-k11-foundation',
        batchLabel: 'K1 – K11',
        title: 'Các khóa đào tạo Hướng dẫn viên GroupX & Kháng lực',
        status: 'Đã tổ chức',
        summary:
          'Các khóa K1–K11 đào tạo thực chiến về kỹ thuật kháng lực, dẫn lớp theo nhạc và đồng hành học viên tại các cơ sở. Chứng nhận đào tạo do FitX cấp.',
        imageSrc: '/fitx/hlv.png',
        imageAlt: 'Nguyễn Khánh Ly trực tiếp đứng lớp đào tạo đội ngũ huấn luyện viên FitX',
        imageWidth: 1366,
        imageHeight: 2048,
        imageObjectPosition: '50% 28%',
      },
      {
        id: 'fitx-workshop',
        batchLabel: 'Workshop',
        title: 'Workshop FitX',
        status: 'Đã tổ chức',
        summary:
          'Dịp để hướng dẫn viên và học viên cùng thực hành các bài tập kháng lực theo nhạc và trao đổi kinh nghiệm tập luyện.',
        imageSrc: fitxWorkshopPhoto,
        imageAlt:
          'Đông đảo học viên và đội ngũ huấn luyện viên FitX tại buổi workshop tập luyện nhóm',
        imageWidth: 1024,
        imageHeight: 683,
        imageObjectPosition: '50% 48%',
      },
      {
        id: 'federation-honor',
        batchLabel: 'Vinh danh',
        title: 'FitX được Liên đoàn Thể dục Việt Nam vinh danh',
        status: 'Đã tổ chức',
        summary:
          'FitX được Liên đoàn Thể dục Việt Nam ghi nhận và vinh danh vì những đóng góp cho phong trào rèn luyện sức khỏe cộng đồng.',
        imageSrc: '/fitx/liendoan.png',
        imageAlt: 'Liên đoàn Thể dục Việt Nam chúc mừng và vinh danh FitX',
        imageWidth: 1368,
        imageHeight: 912,
        imageObjectPosition: '50% 42%',
      },
    ] as readonly FitxTrainingItem[],
  },
  upcomingK12: {
    id: 'su-kien-sap-toi',
    eyebrow: 'SỰ KIỆN SẮP DIỄN RA',
    heading: 'Khóa đào tạo HLV K12',
    badge: 'Sắp mở đăng ký',
    summary:
      'Lịch khai giảng, địa điểm tổ chức và link đăng ký chính thức cho khóa K12 sẽ được cập nhật ngay khi FitX chốt kế hoạch.',
    /** Chỉ hiển thị nút “Đăng ký K12” khi đã có đủ lịch, địa điểm và registrationUrl thật */
    schedule: null as string | null,
    location: null as string | null,
    registrationUrl: null as string | null,
    inquiryCtaLabel: 'Hỏi về K12',
    registerCtaLabel: 'Đăng ký K12',
    inquiryPrefill: 'Tôi muốn hỏi thông tin và lịch dự kiến của khóa đào tạo HLV K12 tại FitX.',
  },
  coaches: {
    id: 'huan-luyen-vien',
    eyebrow: 'ĐỘI NGŨ HƯỚNG DẪN VIÊN',
    heading: 'Câu chuyện hướng dẫn viên FitX',
    allCoachesLabel: 'Xem toàn bộ hướng dẫn viên',
    items: [
      {
        id: 'nguyen-khanh-ly',
        name: 'Nguyễn Khánh Ly',
        role: 'Nhà sáng lập FitX · ThS. Dược sĩ · Nhà đào tạo',
        disciplines: 'Kháng Lực GroupX · Dinh dưỡng ứng dụng · Đào tạo HLV',
        milestone:
          'Sáng lập FitX, trực tiếp đứng lớp đào tạo đội ngũ HLV và đồng hành cùng hơn 5.000 học viên.',
        imageSrc: HERO_PORTRAIT.src,
        imageAlt: HERO_PORTRAIT.alt,
        imageWidth: HERO_PORTRAIT.width,
        imageHeight: HERO_PORTRAIT.height,
        imageObjectPosition: '50% 15%',
      },
      {
        id: 'fitx-academy-standard',
        name: 'Đội ngũ Hướng dẫn viên FitX Academy',
        role: 'Đội ngũ HLV tốt nghiệp chương trình đào tạo do FitX cấp chứng nhận',
        disciplines: 'Kháng Lực Độ Dáng · Cardio GroupX · PT 1:1',
        milestone:
          'Trực tiếp dẫn lớp tại mạng lưới cơ sở FitX trên toàn quốc và cập nhật giáo án định kỳ.',
        imageSrc: '/fitx/hlv.png',
        imageAlt: 'Buổi đào tạo chuyên môn hướng dẫn viên tại FitX Academy',
        imageWidth: 1366,
        imageHeight: 2048,
        imageObjectPosition: '50% 30%',
      },
    ] as readonly FitxCoachStory[],
  },
  gyms: {
    id: 'phong-tap',
    eyebrow: 'HỆ THỐNG PHÒNG TẬP',
    heading: 'Hệ thống phòng tập FitX',
    scaleHighlight: '50+ cơ sở',
    note: 'Một số cơ sở FitX để bạn tra cứu và chỉ đường',
    branches: [
      {
        id: 'fitx-01',
        name: 'FitX 01 (FITX Victoria Văn Phú)',
        address: 'Tầng 5, Toà V2 – Victoria, KĐT Văn Phú, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/wB7t8YLKHPh4MKk37',
      },
      {
        id: 'fitx-02',
        name: 'FitX 02 (FITX K-Park Văn Phú)',
        address: 'Tầng 27, K1 The K-Park, Văn Phú, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/fbjvmyEnGJqZuiY19',
      },
      {
        id: 'fitx-03',
        name: 'FitX 03 (FITX Terra An Hưng)',
        address: 'V10-A07 Terra An Hưng, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/oZXYKaXptDANocf78',
      },
      {
        id: 'fitx-05',
        name: 'FitX 05 (FITX Thái Bình)',
        address: 'TP Thái Bình',
        directionsUrl: 'https://maps.app.goo.gl/1KTFS5ZgqEUzA4ji7',
      },
      {
        id: 'fitx-06',
        name: 'FitX 06 (FITX K2-K-Park Văn Phú)',
        address: 'K2 K-Park, Văn Phú, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/fbjvmyEnGJqZuiY19',
      },
      {
        id: 'fitx-07',
        name: 'FitX 07 (FITX Trần Cao Vân)',
        address: 'Số 7 Trần Cao Vân, Hai Bà Trưng, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/aTxyBHXwpwmGYwp98',
      },
      {
        id: 'fitx-08',
        name: 'FitX 08 (FITX Rùa Hà – Thanh Oai)',
        address: 'Số 130, sau Ao Rùa Hà, Thanh Thụy, Thanh Oai, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/17CpTJPq635am3bo7',
      },
      {
        id: 'fitx-09',
        name: 'FitX 09 (FITX Văn Phú)',
        address: 'TT17 Văn Phú, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/QBvHxw7Px76w18ZQ8',
      },
      {
        id: 'fitx-10',
        name: 'FitX 10 (FITX Chương Mỹ)',
        address: 'Phụng Châu, Chương Mỹ, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/poWtXURRkkNNj8b56',
      },
      {
        id: 'fitx-12',
        name: 'FitX 12 (FITX Bắc Ninh)',
        address: '37 Minh Khai, TP Bắc Ninh',
        directionsUrl: 'https://maps.app.goo.gl/fo5Q6b1mNWquDsQz9',
      },
      {
        id: 'fitx-13',
        name: 'FitX 13 (FITX Hà Trung – Thanh Hoá)',
        address: 'Hà Trung, Thanh Hoá',
        directionsUrl: 'https://maps.app.goo.gl/yq76vZA46upfQmKH8',
      },
      {
        id: 'fitx-16',
        name: 'FitX 16 (FITX Trần Phú – Thái Bình)',
        address: '43 Trần Phú, TP Thái Bình',
        directionsUrl: 'https://maps.app.goo.gl/z2rofjFtz1fnN3xQ9',
      },
      {
        id: 'fitx-19',
        name: 'FitX 19 (FITX Tổ Hữu – Văn Phúc)',
        address: 'LK DM14-1, Tổ Hữu, Văn Phúc, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/MhpGjGAYud2f5uhV8',
      },
      {
        id: 'fitx-20',
        name: 'FitX 20 (FITX Đốc Đen – Thái Bình)',
        address: 'Đốc Đen, TP Thái Bình',
        directionsUrl: 'https://maps.app.goo.gl/DF5p9KmAxDjWqY4x7',
      },
      {
        id: 'fitx-22',
        name: 'FitX 22 (FITX KĐT Petro – Thái Bình)',
        address: '40 đường số 11, KĐT Petro, TP Thái Bình',
        directionsUrl: 'https://maps.app.goo.gl/dixhXUiTZFw1zrfX6',
      },
      {
        id: 'fitx-23',
        name: 'FitX 23 (FITX Tổ Hiệu – Hà Đông)',
        address: '04 Tổ Hiến Thành, Văn Quán, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/e8o33pEViQGPSDvv6',
      },
      {
        id: 'fitx-25',
        name: 'FitX 25 (FITX Thái Nguyên)',
        address: 'Tầng 6, 654 Bắc Kạn, TP Thái Nguyên',
        directionsUrl: 'https://maps.app.goo.gl/6q7EQ18383R9Denw5',
      },
      {
        id: 'fitx-26',
        name: 'FitX 26 (FITX V2 Victoria Văn Phú)',
        address: 'V2 Victoria Văn Phú, Hà Đông, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/wB7t8YLKHPh4MKk37',
      },
      {
        id: 'fitx-36',
        name: 'FitX 36 (FITX KĐT Việt Hưng)',
        address: 'KĐT Việt Hưng, Long Biên, Hà Nội',
        directionsUrl: 'https://maps.app.goo.gl/wwM55VZ42PawyvVJ8',
      },
    ] as readonly FitxGymBranch[],
  },
  bottomChoices: {
    id: 'chon-hanh-trinh',
    heading: 'Bạn muốn bắt đầu cùng FitX theo hướng nào?',
    findClass: {
      title: 'Tìm lớp tập phù hợp',
      description:
        'Để lại khu vực bạn sinh sống và khung giờ thuận tiện để được gợi ý lớp tập và cơ sở phù hợp.',
      topic: 'cham-soc-tu-van-suc-khoe' as ContactTopicId,
      prefill: 'Tôi muốn tìm lớp tập FitX phù hợp với khu vực và lịch sinh hoạt của mình.',
    },
    trainerTraining: {
      title: 'Tìm hiểu đào tạo HLV',
      description:
        'Trao đổi về lộ trình học chuyên môn, thi chứng nhận và cơ hội đồng hành giảng dạy tại FitX.',
      topic: 'co-van-khoi-nghiep' as ContactTopicId,
      prefill: 'Tôi muốn tìm hiểu về chương trình đào tạo hướng dẫn viên (HLV) của FitX.',
    },
  },
} as const

export const WEALTH_NANG_PAGE_CONTENT = {
  backLink: {
    label: 'Quay lại Inspire Wealth',
    href: INSPIRE_WEALTH_BASE_PATH,
  },
  hero: {
    coverSrc: '/nangwellness/cover.png',
    coverAlt: 'Ảnh bìa thương hiệu Nắng Wellness',
    eyebrow: 'MÔ HÌNH KINH DOANH · NẮNG WELLNESS',
    title: 'Tìm hiểu mô hình Nắng Wellness',
    intro:
      'Nắng Wellness là mô hình không gian dưỡng sinh và chăm sóc sức khỏe chủ động, được thiết kế để việc thư giãn, phục hồi năng lượng trở nên gần gũi và vừa vặn trong nhịp sống bận rộn hằng ngày.',
  },
  gallery: {
    heading: 'Không gian & thiết bị tại Nắng Wellness',
    items: [
      {
        id: 'equipment',
        title: 'Khu cabin dưỡng sinh riêng tư',
        caption: 'Bố trí cabin cộng hưởng từ trong từng khoang có rèm ngăn nhẹ, kết hợp bàn tư vấn ban đầu.',
        src: '/nangwellness/space.png',
        alt: 'Hệ thống hai cabin dưỡng sinh và logo Nắng Wellness bên trái',
        width: 590,
        height: 332,
        objectPosition: '12% 45%',
      },
      {
        id: 'reception-cabin',
        title: 'Khu đón tiếp & phòng trải nghiệm',
        caption: 'Phân tách gọn giữa quầy trao đổi nhu cầu ban đầu và khu vực trải nghiệm yên tĩnh.',
        src: '/nangwellness/space1.png',
        alt: 'Quầy đón tiếp và khu phòng cabin tại Nắng Wellness',
        width: 590,
        height: 393,
        objectPosition: '50% 42%',
      },
      {
        id: 'lounge',
        title: 'Sảnh thư giãn tràn sáng tự nhiên',
        caption: 'Không gian đón sáng nhẹ nhàng giúp khách thả lỏng trước và sau mỗi buổi ghé Nắng.',
        src: '/nangwellness/space2.png',
        alt: 'Sảnh đón tiếp và ghế nghỉ tại Nắng Wellness',
        width: 590,
        height: 369,
        objectPosition: '50% 40%',
      },
    ],
  },
  modelFit: {
    heading: 'Mô hình phục vụ ai & cách tổ chức trải nghiệm',
    items: [
      {
        id: 'target-audience',
        title: 'Phục vụ ai?',
        description:
          'Dành cho người đi làm bận rộn, thường gặp căng mỏi cổ vai gáy hoặc khó thả lỏng sau ngày dài và muốn tìm một không gian dưỡng sinh yên tĩnh, dễ ghé thường xuyên.',
      },
      {
        id: 'session-flow',
        title: 'Tổ chức trải nghiệm tại cơ sở',
        description:
          'Mỗi buổi bắt đầu bằng đón tiếp và trao đổi ngắn về tình trạng mệt mỏi, tiếp theo là khoảng thời gian thư giãn trong khoang cabin riêng tư, rồi nghỉ nhẹ và nhận gợi ý chăm sóc tiếp theo.',
      },
    ],
  },
  partnership: {
    heading: 'Cơ hội hợp tác cùng Nắng Wellness',
    plannedTag: 'Kế hoạch dự kiến',
    plannedNote:
      'Nắng Wellness đang có kế hoạch dự kiến mở rộng 10 cơ sở sau Tết nhằm đưa mô hình không gian dưỡng sinh chủ động đến gần hơn với khách hàng tại nhiều khu vực.',
    termsNotice:
      'Các điều khoản hợp tác, mức đầu tư và hình thức nhượng quyền cụ thể chỉ được chia sẻ chính thức sau khi chị Khánh Ly trao đổi và xác nhận trực tiếp theo từng cơ sở.',
    primaryCtaLabel: 'Trao đổi về hợp tác',
    primaryCtaTopic: 'co-van-khoi-nghiep' as ContactTopicId,
    primaryCtaPrefill: 'Tìm hiểu cơ hội hợp tác Nắng Wellness',
    guestLinkLabel: 'Xem không gian và đặt lịch trải nghiệm',
    guestLinkHref: NANG_WELLNESS_BASE_PATH,
  },
} as const

export const WEALTH_BUSINESS_PAGE_CONTENT = {
  backLink: {
    label: 'Quay lại Inspire Wealth',
    href: INSPIRE_WEALTH_BASE_PATH,
  },
  hero: {
    eyebrow: 'HỌC KINH DOANH ONLINE',
    title: 'Bắt đầu kinh doanh trong lĩnh vực sức khỏe',
    intro:
      'Bạn có chuyên môn hoặc một ý tưởng nhưng chưa biết bắt đầu từ khách hàng nào, nên làm dịch vụ gì trước? Cùng Khánh Ly nhìn lại điều bạn đang có và xác định bước tiếp theo.',
    ctaLabel: 'Trao đổi với Khánh Ly',
    imageSrc: talksCoVanPhoto,
    imageAlt: 'Nguyễn Khánh Ly chia sẻ và cố vấn khởi nghiệp trong lĩnh vực sức khỏe',
    imageWidth: 683,
    imageHeight: 1024,
  },
  stagesSection: {
    id: 'ban-dang-o-buoc-nao',
    heading: 'Bạn đang ở bước nào?',
    items: [
      {
        id: 'has-idea',
        title: 'Có ý tưởng nhưng chưa biết bắt đầu',
        description:
          'Bạn muốn làm một dịch vụ trong lĩnh vực sức khỏe và đang cân nhắc nên phục vụ ai trước.',
      },
      {
        id: 'has-expertise',
        title: 'Có chuyên môn nhưng chưa biết xây dựng dịch vụ',
        description:
          'Bạn biết mình có thể giúp khách ở việc gì, nhưng chưa biết nên đưa những nội dung nào vào gói đầu tiên.',
      },
      {
        id: 'has-offer',
        title: 'Đã có dịch vụ nhưng chưa tìm được khách đầu tiên',
        description:
          'Bạn đã chuẩn bị dịch vụ và muốn thử cách giới thiệu để biết khách quan tâm đến điều gì.',
      },
    ],
  },
  topicsSection: {
    id: 'noi-dung-trao-doi',
    heading: 'Bạn sẽ học và trao đổi những gì?',
    steps: [
      {
        id: 'customer-clarity',
        step: '01',
        title: 'Xác định khách hàng',
        description: 'Bạn sẽ phục vụ ai trước và họ đang cần giải quyết vấn đề gì?',
      },
      {
        id: 'first-offer',
        step: '02',
        title: 'Xây dựng dịch vụ đầu tiên',
        description:
          'Khách sẽ nhận được gì khi đăng ký và bạn có thể triển khai phần nào ngay?',
      },
      {
        id: 'market-test',
        step: '03',
        title: 'Thử ý tưởng trên thị trường',
        description:
          'Bạn sẽ tiếp cận nhóm khách đầu tiên thế nào và dùng phản hồi ra sao để chỉnh dịch vụ?',
      },
    ],
  },
  processSection: {
    id: 'cach-bat-dau',
    heading: 'Cách bắt đầu trao đổi online',
    steps: [
      'Gửi câu hỏi',
      'Trao đổi về ý tưởng hoặc mô hình hiện tại',
      'Xác định việc cần làm tiếp',
    ],
    pendingDetailsNote:
      'Lịch học, học phí và hình thức cụ thể như 1:1, nhóm, Meet hoặc Zoom sẽ bổ sung khi chị Ly chốt.',
  },
  /** Khi có video kinh doanh đã chọn -> điền tối đa 3 slug từ INSPIRE_WELLNESS_EPISODES; để rỗng [] sẽ tự ẩn cả khu vực */
  selectedBusinessVideoSlugs: [] as readonly string[],
  videosSection: {
    heading: 'Video kinh doanh cùng Khánh Ly',
  },
  ctaSection: {
    heading: 'Bạn đang vướng ở bước nào?',
    intro:
      'Hãy kể Khánh Ly nghe bạn đang có ý tưởng gì, đã thử làm gì và muốn trao đổi thêm về điều gì.',
    ctaLabel: 'Trao đổi về học kinh doanh',
    topic: 'co-van-khoi-nghiep' as ContactTopicId,
    prefill: 'Tôi muốn tìm hiểu về học kinh doanh online',
  },
} as const

