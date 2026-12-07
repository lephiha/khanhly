import talksWorkshopFitx from '../assets/images/talks-workshop-fitx.jpg'
import {
  SUCCESS_STORIES_BASE_PATH,
  SUCCESS_STORY_ROUTE_META,
  findSuccessStoryMetaBySlug,
  isFeaturedFitxCoachStory,
  type SuccessStoryPhotoMeta,
  type SuccessStoryRouteMeta,
} from './successStoriesRoutes'

export {
  SUCCESS_STORIES_BASE_PATH,
  SUCCESS_STORY_ROUTE_META,
  findSuccessStoryMetaBySlug,
  isFeaturedFitxCoachStory,
  type SuccessStoryPhotoMeta,
  type SuccessStoryRouteMeta,
}

const COVER_ASSET_MAP: Record<string, string> = {
  'fitx-hlv': '/fitx/hlv.png',
  'talks-workshop-fitx': talksWorkshopFitx,
  'nang-space': '/nangwellness/space.png',
}

export interface ResolvedSuccessStoryPhoto extends SuccessStoryPhotoMeta {
  resolvedSrc: string
}

export interface ResolvedSuccessStory extends SuccessStoryRouteMeta {
  coverSrc: string
  resolvedPhotos: readonly ResolvedSuccessStoryPhoto[]
}

export function resolveSuccessStory(story: SuccessStoryRouteMeta): ResolvedSuccessStory {
  return {
    ...story,
    coverSrc: COVER_ASSET_MAP[story.coverKey] ?? '/fitx/hlv.png',
    resolvedPhotos: story.photos.map((photo) => ({
      ...photo,
      resolvedSrc: photo.src ?? (photo.assetKey ? COVER_ASSET_MAP[photo.assetKey] : '') ?? '',
    })),
  }
}

export function getFeaturedFitxCoachStories(limit = 3): ResolvedSuccessStory[] {
  return SUCCESS_STORY_ROUTE_META.filter(isFeaturedFitxCoachStory)
    .slice(0, limit)
    .map(resolveSuccessStory)
}

export const SUCCESS_STORIES_PAGE_COPY = {
  eyebrow: 'CÂU CHUYỆN THÀNH CÔNG',
  heading: 'Câu chuyện thành công',
  coverSrc: '/success-stories/cover.png',
  coverAlt: 'Ảnh tập thể các thành viên mặc áo đỏ, cầm cờ Việt Nam tại sự kiện',
  intro:
    'Những câu chuyện của học viên và thành viên đã đồng hành cùng Khánh Ly, từ lớp tập và khóa đào tạo đến những sự kiện của cộng đồng.',
  backToListLabel: 'Quay lại Câu chuyện thành công',
  originHeading: 'Điểm xuất phát',
  activitiesHeading: 'Hoạt động đã tham gia',
  milestoneHeading: 'Cột mốc chia sẻ',
} as const

