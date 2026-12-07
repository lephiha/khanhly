export const SUCCESS_STORIES_BASE_PATH = '/cau-chuyen-thanh-cong/'

export type SuccessStoryStatus = 'published' | 'draft'

export interface SuccessStoryPhotoMeta {
  id: string
  src?: string
  assetKey?: string
  alt: string
  caption?: string
  width: number
  height: number
  objectPosition?: string
}

export type SuccessStoryCategory = 'fitx-coach' | 'community'

export interface SuccessStoryRouteMeta {
  slug: string
  detailPath: string
  name: string
  coachName?: string
  storyTitle?: string
  groupLabel: string
  summary: string
  status: SuccessStoryStatus
  featured?: boolean
  isDemo?: boolean
  category?: SuccessStoryCategory
  coverKey: string
  coverAlt: string
  coverWidth: number
  coverHeight: number
  coverObjectPosition?: string
  origin: string
  activities: string
  milestone: string
  firstPersonStory?: readonly string[]
  albumTitle: string
  photos: readonly SuccessStoryPhotoMeta[]
}

export function buildSuccessStoryPath(slug: string): string {
  return `${SUCCESS_STORIES_BASE_PATH}${slug}/`
}

export function isSuccessStoryPublished(story: Pick<SuccessStoryRouteMeta, 'status'>): boolean {
  return story.status === 'published'
}

export function isFeaturedFitxCoachStory(story: SuccessStoryRouteMeta): boolean {
  return (
    isSuccessStoryPublished(story) &&
    story.featured === true &&
    story.category === 'fitx-coach' &&
    Boolean(story.coverKey?.trim()) &&
    Boolean(story.summary?.trim()) &&
    Boolean((story.firstPersonStory && story.firstPersonStory.length > 0) || story.origin?.trim())
  )
}

export const SUCCESS_STORY_ROUTE_META: readonly SuccessStoryRouteMeta[] = [
  {
    slug: 'doi-ngu-huong-dan-vien-fitx-academy',
    detailPath: buildSuccessStoryPath('doi-ngu-huong-dan-vien-fitx-academy'),
    name: 'Đội ngũ hướng dẫn viên FitX Academy',
    groupLabel: 'Đào tạo hướng dẫn viên',
    summary:
      'Hành trình từ các khóa đào tạo K1–K11 đến khi trực tiếp dẫn lớp GroupX và kháng lực tại hệ thống cơ sở FitX.',
    status: 'published',
    coverKey: 'fitx-hlv',
    coverAlt: 'Buổi đào tạo chuyên môn hướng dẫn viên tại FitX Academy',
    coverWidth: 1366,
    coverHeight: 2048,
    coverObjectPosition: '50% 28%',
    origin:
      'Nhiều học viên đến với khóa đào tạo từ nền tảng người yêu thích vận động hoặc giáo viên thể chất, mong muốn nắm vững kỹ thuật và cách dẫn lớp bài bản.',
    activities:
      'Tham gia các khóa đào tạo K1–K11 tại FitX Academy về kỹ thuật kháng lực, dẫn lớp theo nhạc, xây dựng giáo án và thực hành đứng lớp cùng Khánh Ly.',
    milestone:
      'Hoàn thành chương trình đào tạo với chứng nhận do FitX cấp và trực tiếp đồng hành cùng học viên tại mạng lưới phòng tập FitX.',
    albumTitle: 'Hình ảnh đào tạo & thực hành lớp tập',
    photos: [
      {
        id: 'hlv-class',
        src: '/fitx/hlv.png',
        alt: 'Nguyễn Khánh Ly trực tiếp đứng lớp đào tạo hướng dẫn viên FitX Academy',
        caption: 'Buổi đào tạo chuyên môn hướng dẫn viên tại FitX Academy.',
        width: 1366,
        height: 2048,
        objectPosition: '50% 30%',
      },
      {
        id: 'hlv-workshop',
        assetKey: 'talks-workshop-fitx',
        alt: 'Đội ngũ hướng dẫn viên và học viên FitX tại workshop tập luyện nhóm',
        caption: 'Workshop thực hành dẫn lớp tập nhóm cùng cộng đồng FitX.',
        width: 1024,
        height: 683,
        objectPosition: '50% 48%',
      },
      {
        id: 'hlv-birthday',
        src: '/fitx/sinhnhat2y.png',
        alt: 'Tập thể hướng dẫn viên và học viên chụp ảnh kỷ niệm sinh nhật FitX 2 tuổi',
        caption: 'Đội ngũ hướng dẫn viên và học viên tại sự kiện Sinh nhật FitX 2 tuổi.',
        width: 1320,
        height: 876,
        objectPosition: '50% 54%',
      },
    ],
  },
  {
    slug: 'cong-dong-hoc-vien-workshop-fitx',
    detailPath: buildSuccessStoryPath('cong-dong-hoc-vien-workshop-fitx'),
    name: 'Cộng đồng học viên Workshop FitX',
    groupLabel: 'Lớp tập & Sự kiện cộng đồng',
    summary:
      'Từ những buổi tập thử đầu tiên đến thói quen vận động đều đặn cùng cộng đồng kháng lực theo nhạc.',
    status: 'published',
    coverKey: 'talks-workshop-fitx',
    coverAlt: 'Đông đảo học viên và đội ngũ huấn luyện viên FitX tại workshop tập luyện nhóm',
    coverWidth: 1024,
    coverHeight: 683,
    coverObjectPosition: '50% 48%',
    origin:
      'Nhiều thành viên bắt đầu từ nhu cầu tìm một lớp tập có không khí gắn kết, có người hướng dẫn sát sao để duy trì vận động giữa lịch làm việc bận rộn.',
    activities:
      'Tham gia các lớp tập kháng lực kết hợp âm nhạc và những buổi workshop cộng đồng do Khánh Ly cùng đội ngũ hướng dẫn viên FitX dẫn dắt.',
    milestone:
      'Duy trì nhịp tập luyện đều đặn hằng tuần và cùng nhau ghi dấu hành trình tại sự kiện Sinh nhật FitX 2 tuổi.',
    albumTitle: 'Hoạt động lớp tập & sự kiện cộng đồng FitX',
    photos: [
      {
        id: 'community-workshop',
        assetKey: 'talks-workshop-fitx',
        alt: 'Học viên tham gia workshop tập kháng lực theo nhạc cùng FitX',
        caption: 'Workshop tập kháng lực theo nhạc cùng cộng đồng FitX.',
        width: 1024,
        height: 683,
        objectPosition: '50% 48%',
      },
      {
        id: 'community-birthday',
        src: '/fitx/sinhnhat2y.png',
        alt: 'Tập thể học viên và huấn luyện viên tại sự kiện Sinh nhật FitX 2 tuổi',
        caption: 'Tập thể học viên và huấn luyện viên tại sự kiện Sinh nhật FitX 2 tuổi.',
        width: 1320,
        height: 876,
        objectPosition: '50% 54%',
      },
      {
        id: 'community-honor',
        src: '/fitx/liendoan.png',
        alt: 'FitX được Liên đoàn Thể dục Việt Nam vinh danh tại sự kiện kỷ niệm 2 năm',
        caption: 'FitX được Liên đoàn Thể dục Việt Nam vinh danh tại sự kiện kỷ niệm 2 năm.',
        width: 1368,
        height: 912,
        objectPosition: '50% 42%',
      },
    ],
  },
  {
    slug: 'thanh-vien-trai-nghiem-nang-wellness',
    detailPath: buildSuccessStoryPath('thanh-vien-trai-nghiem-nang-wellness'),
    name: 'Thành viên trải nghiệm Nắng Wellness',
    groupLabel: 'Không gian dưỡng sinh',
    summary:
      'Không gian dưỡng sinh chủ động giúp người bận rộn tìm lại nhịp thư giãn và chăm sóc sức khỏe hằng tuần.',
    status: 'published',
    coverKey: 'nang-space',
    coverAlt: 'Không gian chuỗi Nắng Wellness với logo bên trái và khu cabin dưỡng sinh',
    coverWidth: 590,
    coverHeight: 332,
    coverObjectPosition: '10% 45%',
    origin:
      'Nhiều thành viên là người đi làm bận rộn, thường gặp căng mỏi sau ngày làm việc dài và cần một không gian yên tĩnh, dễ ghé theo lịch cá nhân.',
    activities:
      'Đặt lịch ghé cơ sở, trao đổi nhu cầu ban đầu và trải nghiệm các buổi thư giãn trong khoang cabin dưỡng sinh riêng tư tại Nắng Wellness.',
    milestone:
      'Hình thành thói quen dành thời gian nghỉ ngơi và chăm sóc bản thân đều đặn ngay trong nhịp sinh hoạt hằng ngày.',
    albumTitle: 'Không gian trải nghiệm tại Nắng Wellness',
    photos: [
      {
        id: 'nang-cabin',
        src: '/nangwellness/space.png',
        alt: 'Khu cabin dưỡng sinh riêng tư và bàn tư vấn tại Nắng Wellness',
        caption: 'Khu cabin dưỡng sinh riêng tư tại Nắng Wellness.',
        width: 590,
        height: 332,
        objectPosition: '10% 45%',
      },
      {
        id: 'nang-reception',
        src: '/nangwellness/space1.png',
        alt: 'Quầy đón tiếp và khu phòng cabin tại Nắng Wellness',
        caption: 'Khu đón tiếp và phòng trải nghiệm Nắng Wellness.',
        width: 590,
        height: 393,
        objectPosition: '50% 42%',
      },
      {
        id: 'nang-lounge',
        src: '/nangwellness/space2.png',
        alt: 'Sảnh thư giãn tràn sáng tự nhiên tại Nắng Wellness',
        caption: 'Sảnh thư giãn tràn sáng tự nhiên tại cơ sở.',
        width: 590,
        height: 369,
        objectPosition: '50% 40%',
      },
    ],
  },
  {
    slug: 'tu-hang-cuoi-den-buoi-dung-lop-dau-tien',
    detailPath: buildSuccessStoryPath('tu-hang-cuoi-den-buoi-dung-lop-dau-tien'),
    name: 'Từ hàng cuối đến buổi đứng lớp đầu tiên',
    storyTitle: 'Từ hàng cuối đến buổi đứng lớp đầu tiên',
    groupLabel: 'Câu chuyện minh họa',
    summary:
      'Một học viên quen đứng cuối lớp bắt đầu học cách đếm nhịp và hướng dẫn người mới.',
    status: 'published',
    featured: true,
    isDemo: true,
    category: 'fitx-coach',
    coverKey: 'fitx-hlv',
    coverAlt: 'Lớp đào tạo và thực hành hướng dẫn viên tại FitX Academy',
    coverWidth: 1366,
    coverHeight: 2048,
    coverObjectPosition: '50% 28%',
    origin:
      'Buổi đầu tập theo nhạc, học viên này thường đứng cuối lớp vì sợ sai động tác.',
    activities:
      'Khi theo học khóa hướng dẫn viên, học viên rèn cách đếm đúng nhịp và diễn giải động tác sao cho người mới làm theo được.',
    milestone:
      'Trong buổi đứng lớp đầu tiên, người dẫn lớp dành thêm vài phút tập chậm từng bước trước khi bật nhạc.',
    firstPersonStory: [
      'Buổi đầu tập theo nhạc, tôi đứng cuối lớp vì sợ sai động tác. Khi theo học khóa hướng dẫn viên, tôi mới hiểu đếm đúng nhịp chỉ là một phần. Tôi còn phải nói sao cho người mới làm theo được. Trong buổi đứng lớp đầu tiên, tôi dành thêm vài phút tập chậm từng bước trước khi bật nhạc.',
    ],
    albumTitle: 'Hình ảnh minh họa lớp tập FitX',
    photos: [
      {
        id: 'demo-1-class',
        src: '/fitx/hlv.png',
        alt: 'Lớp đào tạo và thực hành hướng dẫn viên tại FitX Academy',
        caption: 'Ảnh minh họa lớp tập và thực hành đứng lớp tại FitX Academy.',
        width: 1366,
        height: 2048,
        objectPosition: '50% 28%',
      },
    ],
  },
  {
    slug: 'khi-nguoi-moi-theo-kip-bai-tap',
    detailPath: buildSuccessStoryPath('khi-nguoi-moi-theo-kip-bai-tap'),
    name: 'Khi người mới theo kịp bài tập',
    storyTitle: 'Khi người mới theo kịp bài tập',
    groupLabel: 'Câu chuyện minh họa',
    summary:
      'Một hướng dẫn viên đổi cách dẫn lớp sau khi thấy người mới thường hụt nhịp ở cùng một đoạn.',
    status: 'published',
    featured: true,
    isDemo: true,
    category: 'fitx-coach',
    coverKey: 'talks-workshop-fitx',
    coverAlt: 'Buổi workshop tập luyện nhóm cùng cộng đồng và hướng dẫn viên FitX',
    coverWidth: 1024,
    coverHeight: 683,
    coverObjectPosition: '50% 48%',
    origin:
      'Hướng dẫn viên nhận thấy đến đoạn đổi hướng, vài bạn mới vẫn dừng lại để nhìn dù đã tập mẫu rõ.',
    activities:
      'Buổi sau, đoạn đó được tách thành hai bước, cho cả lớp tập chậm rồi mới ghép vào nhạc.',
    milestone:
      'Cuối buổi, một học viên mới chia sẻ đây là lần đầu tiên bạn theo được cả bài.',
    firstPersonStory: [
      'Tôi từng nghĩ cứ tập mẫu rõ là cả lớp sẽ theo được. Nhưng đến đoạn đổi hướng, vài bạn mới vẫn dừng lại để nhìn. Buổi sau, tôi tách đoạn đó thành hai bước, cho cả lớp tập chậm rồi mới ghép vào nhạc. Cuối buổi, một bạn nói đây là lần đầu bạn theo được cả bài.',
    ],
    albumTitle: 'Hình ảnh minh họa buổi tập nhóm FitX',
    photos: [
      {
        id: 'demo-2-workshop',
        assetKey: 'talks-workshop-fitx',
        alt: 'Buổi workshop tập luyện nhóm cùng cộng đồng và hướng dẫn viên FitX',
        caption: 'Ảnh minh họa buổi tập luyện nhóm và workshop tại FitX.',
        width: 1024,
        height: 683,
        objectPosition: '50% 48%',
      },
    ],
  },
] as const

export function findSuccessStoryMetaBySlug(slug: string): SuccessStoryRouteMeta | undefined {
  const normalized = slug.trim().toLowerCase()
  return SUCCESS_STORY_ROUTE_META.find((item) => item.slug === normalized)
}

