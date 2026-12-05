import {
  CONTACT_DIRECT_INFO,
  NANG_BOOKING_MODAL_COPY,
  buildGoogleMapsDirectionsUrl,
} from './contactForm'

export const NANG_WELLNESS_BASE_PATH = '/nang-wellness/'
export const NANG_WELLNESS_DAT_LICH_PATH = '/nang-wellness/dat-lich/'
export const NANG_WELLNESS_BOOKING_SECTION_ID = 'dat-lich'
export const NANG_WELLNESS_BOOKING_HREF = `${NANG_WELLNESS_BASE_PATH}#${NANG_WELLNESS_BOOKING_SECTION_ID}`

export interface NangSpacePhoto {
  id: 'space1' | 'space2'
  title: string
  caption: string
  src: string
  alt: string
  width: number
  height: number
  objectPosition: string
}

export interface NangProcessStep {
  id: string
  stepNumber: string
  title: string
  description: string
}

export interface NangFaqItem {
  id: string
  question: string
  answer: string
}

export const NANG_WELLNESS_PAGE_CONTENT = {
  hero: {
    eyebrow: 'KHÔNG GIAN DƯỠNG SINH CHỦ ĐỘNG',
    title: 'Nắng Wellness',
    tagline: 'Gieo nắng lành, chạm yêu thương',
    ctaLabel: 'Đặt lịch trải nghiệm',
    ctaHref: `#${NANG_WELLNESS_BOOKING_SECTION_ID}`,
    coverSrc: '/nangwellness/cover.png',
    coverAlt:
      'Nắng Wellness — Gieo nắng lành - Chạm yêu thương, không gian cabin cộng hưởng từ công nghệ cao',
    coverWidth: 590,
    coverHeight: 197,
  },

  booking: {
    id: NANG_WELLNESS_BOOKING_SECTION_ID,
    eyebrow: 'ĐẶT LỊCH',
    heading: 'Đặt lịch trải nghiệm',
    statusBadge: 'Yêu cầu đặt lịch · Chờ Nắng xác nhận',
    description:
      'Hiện tại bạn gửi yêu cầu đặt lịch kèm khung giờ mong muốn trực tiếp tại đây. Đội ngũ Nắng Wellness sẽ kiểm tra lịch trống thực tế và liên hệ xác nhận lại qua Zalo hoặc điện thoại trước khi giữ buổi hẹn.',
    ctaLabel: 'Đặt lịch trải nghiệm',
    defaultPrefillMessage: NANG_BOOKING_MODAL_COPY.defaultMessage,
    stepsLabel: 'Quy trình xác nhận lịch hẹn',
    steps: [
      {
        id: 'step-request',
        stepNumber: '01',
        title: 'Gửi yêu cầu đặt lịch',
        description: 'Để lại họ tên, số điện thoại/Zalo và thời gian dự kiến bạn muốn ghé Nắng.',
      },
      {
        id: 'step-confirm',
        stepNumber: '02',
        title: 'Nắng kiểm tra & xác nhận',
        description:
          'Nắng Wellness liên hệ lại để chốt khung giờ phù hợp — yêu cầu chỉ thành lịch chính thức khi được xác nhận.',
      },
      {
        id: 'step-visit',
        stepNumber: '03',
        title: 'Ghé trải nghiệm trực tiếp',
        description: `Đón tiếp và chuẩn bị không gian riêng tư tại ${CONTACT_DIRECT_INFO.addressDisplay}.`,
      },
    ] as readonly NangProcessStep[],
    visitCardTitle: 'Thông tin điểm hẹn',
    visitHoursNote:
      'Chưa mở lịch trống tự động trực tuyến — nhân sự Nắng xác nhận khung giờ trực tiếp 1:1.',
  },

  spaces: {
    id: 'khong-gian',
    eyebrow: 'KHÔNG GIAN',
    heading: 'Không gian tại Nắng Wellness',
    intro:
      'Hai góc nhìn thực tế tại Nắng Wellness: từ khu đón tiếp ấm áp tràn sáng tự nhiên đến phòng trải nghiệm cabin có rèm che riêng tư.',
    items: [
      {
        id: 'space1',
        title: 'Khu đón tiếp & phòng cabin riêng tư',
        caption:
          'Bàn trao đổi nhu cầu ban đầu ngay cạnh khu vực rèm che và cabin trải nghiệm riêng tư.',
        src: '/nangwellness/space1.png',
        alt: 'Không gian bên trong Nắng Wellness với bàn đón tiếp, khu tập thư giãn và cabin trải nghiệm',
        width: 590,
        height: 393,
        objectPosition: '50% 42%',
      },
      {
        id: 'space2',
        title: 'Sảnh thư giãn & khu tập nhẹ nhàng',
        caption:
          'Không gian đón sáng tự nhiên kết hợp ghế nghỉ, thảm thư giãn và quầy tư vấn thân thiện.',
        src: '/nangwellness/space2.png',
        alt: 'Toàn cảnh sảnh đón tiếp, ghế sofa thư giãn và khu thảm tập tại Nắng Wellness',
        width: 590,
        height: 369,
        objectPosition: '50% 40%',
      },
    ] as readonly NangSpacePhoto[],
  },

  experience: {
    id: 'trai-nghiem',
    eyebrow: 'TRẢI NGHIỆM DƯỠNG SINH',
    heading: 'Trải nghiệm dưỡng sinh tại Nắng',
    intro:
      'Tìm hiểu khu vực thiết bị tại Nắng, nhịp diễn ra một buổi ghé thăm và những câu hỏi thường gặp trước khi đặt hẹn.',
    equipment: {
      eyebrow: 'THIẾT BỊ TẠI NẮNG',
      title: 'Khu vực cabin cộng hưởng từ trong không gian riêng tư',
      description:
        'Hệ thống cabin được bố trí thành từng khoang riêng với rèm ngăn nhẹ, đi cùng khu ghế nghỉ và bàn trao đổi ban đầu để bạn thư giãn, thả lỏng cơ thể và phục hồi năng lượng trong bầu không khí yên tĩnh.',
      highlights: [
        'Không gian khoang cabin có rèm riêng tư',
        'Hỗ trợ thư giãn, phục hồi và tái tạo năng lượng',
        'Kết hợp trao đổi thói quen chăm sóc sức khỏe chủ động',
      ],
      pendingSpecNote:
        'Thông số chi tiết về chế độ buổi trải nghiệm và thời lượng từng liệu trình được Nắng Wellness trao đổi cụ thể khi xác nhận lịch hẹn của bạn.',
      imageSrc: '/nangwellness/space.png',
      imageAlt:
        'Hệ thống hai cabin dưỡng sinh đặt tại khu vực rèm riêng tư bên trong không gian Nắng Wellness',
      imageWidth: 590,
      imageHeight: 332,
      imageObjectPosition: '50% 48%',
    },
    process: {
      heading: 'Quy trình một buổi ghé Nắng',
      note: 'Nhịp buổi trải nghiệm giữ sự nhẹ nhàng, không vội vã; thời lượng cụ thể được thống nhất theo nhu cầu khi Nắng xác nhận yêu cầu đặt lịch.',
      steps: [
        {
          id: 'session-welcome',
          stepNumber: '01',
          title: 'Đón tiếp & trao đổi nhu cầu',
          description:
            'Bạn được lắng nghe về tình trạng nghỉ ngơi, nhịp sinh hoạt gần đây và mục tiêu thư giãn hoặc chăm sóc bản thân.',
        },
        {
          id: 'session-cabin',
          stepNumber: '02',
          title: 'Trải nghiệm tại khu dưỡng sinh',
          description:
            'Nhân sự hướng dẫn vào khu vực cabin riêng tư, điều chỉnh không gian thoải mái để bạn yên tâm thư giãn trong suốt buổi.',
        },
        {
          id: 'session-wrap',
          stepNumber: '03',
          title: 'Thả lỏng & gợi ý chăm sóc tiếp theo',
          description:
            'Dành ít phút nghỉ nhẹ sau buổi và trao đổi thêm gợi ý ăn uống, nghỉ ngơi phù hợp với nhịp sống hằng ngày.',
        },
      ] as readonly NangProcessStep[],
    },
    faq: {
      heading: 'Hỏi đáp nhanh trước khi đặt lịch',
      ctaLabel: 'Hỏi thêm hoặc gửi yêu cầu đặt lịch',
      items: [
        {
          id: 'faq-device',
          question: 'Nắng Wellness sử dụng thiết bị gì trong buổi trải nghiệm?',
          answer:
            'Khu trải nghiệm của Nắng Wellness bố trí hệ thống cabin cộng hưởng từ đặt trong từng khoang riêng có rèm ngăn yên tĩnh. Khi gửi yêu cầu đặt lịch, bạn có thể ghi chú nhu cầu để được tư vấn chi tiết hơn về trải nghiệm phù hợp.',
        },
        {
          id: 'faq-duration',
          question: 'Một buổi trải nghiệm kéo dài trong bao lâu?',
          answer:
            'Thời lượng cụ thể của một buổi ghé Nắng (bao gồm thời gian đón tiếp, trải nghiệm cabin và nghỉ ngơi) sẽ được đội ngũ Nắng Wellness thông tin chính xác khi liên hệ xác nhận khung giờ với bạn.',
        },
        {
          id: 'faq-pricing',
          question: 'Chi phí buổi trải nghiệm và gói chăm sóc được tính như thế nào?',
          answer:
            'Mức phí buổi trải nghiệm và các lựa chọn gói đồng hành hiện được tư vấn và báo rõ trực tiếp qua Zalo hoặc khi xác nhận yêu cầu đặt lịch tại Nắng Wellness.',
        },
        {
          id: 'faq-reschedule',
          question: 'Nếu có việc đột xuất, tôi đổi hoặc dời lịch hẹn bằng cách nào?',
          answer: `Mọi đặt hẹn ban đầu đều là yêu cầu đặt lịch chờ xác nhận 1:1. Khi cần dời giờ, bạn chỉ cần nhắn qua Zalo hoặc gọi trực tiếp Hotline ${CONTACT_DIRECT_INFO.hotlineDisplay} để Nắng Wellness sắp xếp lại khung giờ khác cho bạn.`,
        },
      ] as readonly NangFaqItem[],
    },
  },
} as const

export interface NangBookingLocation {
  id: string
  name: string
  address: string
  mapsUrl: string
}

export interface NangBookingSlotOption {
  id: string
  label: string
  minutesFromMidnight: number
}

export interface ComposeNangBookingZaloInput {
  dateSummary: string
  timeSummary: string
  name: string
  contact: string
  notes?: string
}

/** Nội dung văn bản thuần gửi qua Zalo (không gắn dữ liệu khách vào URL) */
export function buildNangBookingZaloMessage(input: ComposeNangBookingZaloInput): string {
  const notes = input.notes?.trim()
  return [
    'Yêu cầu đặt lịch trải nghiệm tại Nắng Wellness',
    `Ngày mong muốn: ${input.dateSummary}`,
    `Giờ mong muốn: ${input.timeSummary}`,
    `Họ và tên: ${input.name.trim()}`,
    `Số điện thoại / Zalo: ${input.contact.trim()}`,
    `Ghi chú: ${notes ? notes : '(không có)'}`,
  ].join('\n')
}

/** Múi giờ dùng để tính “Hôm nay”, “Ngày mai” và giờ đã bắt đầu */
export const NANG_BOOKING_TIMEZONE = 'Asia/Ho_Chi_Minh'

/** Kênh Zalo nhận yêu cầu đặt lịch của Nắng Wellness (đổi tại đây khi Nắng có Zalo OA riêng) */
export const NANG_BOOKING_ZALO_HREF = CONTACT_DIRECT_INFO.zaloHref

export const NANG_BOOKING_PAGE_CONTENT = {
  /** Khi chưa kết nối hệ thống đặt lịch thời gian thực: ẩn số chỗ còn lại và chỉ gửi yêu cầu chờ xác nhận */
  hasLiveBookingSystem: false as boolean,
  supportsMachineSelection: false as boolean,
  daysCount: 14,
  backLink: {
    label: 'Quay lại Nắng Wellness',
    href: NANG_WELLNESS_BASE_PATH,
  },
  header: {
    title: 'Đặt lịch trải nghiệm tại Nắng Wellness',
    subtitle: 'Chọn ngày và khung giờ bạn muốn ghé Nắng.',
    bannerSrc: '/nangwellness/space.png',
    bannerAlt: 'Không gian dưỡng sinh Nắng Wellness với logo bên trái và khu cabin',
    bannerWidth: 590,
    bannerHeight: 332,
    bannerObjectPosition: '10% 45%',
  },
  locations: [
    {
      id: 'nang-van-phu',
      name: 'Nắng Wellness — Văn Phú, Hà Đông',
      address: CONTACT_DIRECT_INFO.addressDisplay,
      mapsUrl: buildGoogleMapsDirectionsUrl(),
    },
  ] as readonly NangBookingLocation[],
  device: {
    defaultLabel: 'Thiết bị bất kỳ',
    selectorLabel: 'Chọn thiết bị',
  },
  dateSection: {
    heading: 'Chọn ngày và giờ mong muốn',
    requestModeNote:
      'Chọn ngày, rồi bấm vào giờ bạn muốn ghé. Đây là giờ mong muốn để Nắng Wellness sắp xếp và xác nhận lại với bạn.',
    todayLabel: 'Hôm nay',
    tomorrowLabel: 'Ngày mai',
    pastSlotLabel: 'Đã qua giờ',
  },
  timeSlots: [
    { id: '09:00', label: '09:00', minutesFromMidnight: 9 * 60 },
    { id: '10:00', label: '10:00', minutesFromMidnight: 10 * 60 },
    { id: '11:00', label: '11:00', minutesFromMidnight: 11 * 60 },
    { id: '14:00', label: '14:00', minutesFromMidnight: 14 * 60 },
    { id: '15:00', label: '15:00', minutesFromMidnight: 15 * 60 },
    { id: '16:00', label: '16:00', minutesFromMidnight: 16 * 60 },
    { id: '17:00', label: '17:00', minutesFromMidnight: 17 * 60 },
    { id: '18:30', label: '18:30', minutesFromMidnight: 18 * 60 + 30 },
    { id: '19:30', label: '19:30', minutesFromMidnight: 19 * 60 + 30 },
    { id: '20:30', label: '20:30', minutesFromMidnight: 20 * 60 + 30 },
  ] as readonly NangBookingSlotOption[],
  modal: {
    title: 'Đặt lịch trải nghiệm',
    closeLabel: 'Đóng hộp thoại đặt lịch',
    dateLabel: 'Ngày mong muốn',
    timeLabel: 'Giờ mong muốn',
    timePlaceholder: 'Chọn giờ',
    nameLabel: 'Họ và tên',
    namePlaceholder: 'Nhập họ và tên của bạn',
    contactLabel: 'Số điện thoại / Zalo',
    contactPlaceholder: 'Ví dụ: 0907 776 855',
    notesLabel: 'Ghi chú (không bắt buộc)',
    notesPlaceholder: 'Ví dụ: Mình muốn thư giãn cổ vai gáy hoặc đi cùng 1 người bạn',
    confirmNote: 'Nắng Wellness sẽ liên hệ lại để xác nhận giờ hẹn.',
    submitLabel: 'Tiếp tục qua Zalo',
    errors: {
      timeRequired: 'Vui lòng chọn giờ mong muốn.',
      nameRequired: 'Vui lòng nhập họ và tên của bạn.',
      contactRequired: 'Vui lòng nhập số điện thoại hoặc Zalo của bạn.',
      contactInvalid: 'Vui lòng nhập số điện thoại hoặc tài khoản Zalo hợp lệ.',
    },
    copiedMessage:
      'Đã sao chép nội dung đặt lịch. Hãy dán vào cuộc trò chuyện Zalo với Nắng Wellness rồi bấm Gửi.',
    manualMessage:
      'Trình duyệt chưa cho phép sao chép tự động. Bạn vui lòng sao chép nội dung bên dưới rồi mở Zalo để gửi cho Nắng Wellness:',
    previewLabel: 'Nội dung gửi qua Zalo',
    openZaloLabel: 'Mở Zalo Nắng Wellness',
    copyAgainLabel: 'Sao chép nội dung',
  },
} as const


