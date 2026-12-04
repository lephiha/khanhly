export const VIDEO_SERIES_BASE_PATH = '/video-series/'
export const INSPIRE_WELLNESS_BASE_PATH = '/inspire-wellness/'

export type InspireWellnessCategory = 'health' | 'startup'

export interface RelatedCarePackage {
  /** Tên gói chăm sóc sức khỏe từ Nắng Wellness */
  name: string
  /** Mô tả ngắn đã duyệt của gói chăm sóc (tùy chọn) */
  description?: string | null
  /** URL thật dẫn tới gói chăm sóc Nắng Wellness (chỉ hiện nút “Xem gói chăm sóc” khi có URL thật hợp lệ) */
  url: string | null
}

export interface InspireWellnessBatchEntry {
  /** URL Facebook Reel hoặc mã Reel ID (dùng để rút trích `reelId` chuẩn và khử trùng lặp) */
  reelUrl: string
  /** Mã Reel ID tường minh (tùy chọn — tự động kiểm tra khớp với `reelUrl`) */
  reelId?: string
  /** Đường dẫn định danh của tập (ví dụ: `'that-bai-chua-phai-la-thu-te-nhat'`) */
  slug: string
  /** Nhóm nội dung của tập: `'health'` (sức khỏe & dinh dưỡng, mặc định) hoặc `'startup'` (khởi nghiệp) */
  category?: InspireWellnessCategory
  /** Tiêu đề video dùng chung trên Trang chủ, trang thư viện và trang chi tiết */
  title: string
  /** Alt text mô tả ảnh bìa dọc 9:16 */
  coverAlt: string
  coverWidth: number
  coverHeight: number
  coverObjectPosition?: string
  /** Tóm tắt nội dung chính đã được duyệt (`null` khi chưa có nội dung duyệt) */
  approvedSummary?: string | readonly string[] | null
  /** Gói chăm sóc Nắng Wellness phù hợp (`null` khi chưa xác nhận gói liên quan & URL thật) */
  relatedPackage?: RelatedCarePackage | null
}

export interface InspireWellnessRouteMeta {
  reelId: string
  slug: string
  category: InspireWellnessCategory
  detailPath: string
  title: string
  reelUrl: string
  coverAlt: string
  coverWidth: number
  coverHeight: number
  coverObjectPosition?: string
  approvedSummary: string | readonly string[] | null
  relatedPackage: RelatedCarePackage | null
}

export function buildInspireWellnessDetailPath(slug: string): string {
  return `${INSPIRE_WELLNESS_BASE_PATH}${slug}/`
}

/**
 * Rút trích mã Reel ID duy nhất từ link Facebook Reel (hoặc chuỗi ID thuần)
 * để chuẩn hóa URL và chống trùng lặp khi thêm lại cùng một link ở các đợt sau.
 */
export function extractFacebookReelId(urlOrId: string): string {
  const raw = urlOrId.trim()
  const reelPathMatch = raw.match(/\/reel\/(\d+)/i)
  if (reelPathMatch?.[1]) {
    return reelPathMatch[1]
  }
  const videosPathMatch = raw.match(/\/videos\/(?:[^/]+\/)?(\d+)/i)
  if (videosPathMatch?.[1]) {
    return videosPathMatch[1]
  }
  const digitsOnly = raw.match(/^(\d+)$/)
  if (digitsOnly?.[1]) {
    return digitsOnly[1]
  }
  return raw
}

export function normalizeFacebookReelUrl(reelId: string): string {
  return `https://www.facebook.com/reel/${reelId}/`
}

/**
 * Gộp các đợt Reel theo quy tắc:
 * 1. Đợt mới đặt ở đầu mảng `batches` sẽ hiển thị trước các đợt cũ.
 * 2. Trong cùng một đợt, giữ nguyên thứ tự các link được gửi (1 → 2 → ...).
 * 3. Khử trùng theo `reelId`: nếu cùng một Reel ID xuất hiện lại, chỉ giữ bản ghi đầu tiên.
 */
export function dedupeInspireWellnessBatches(
  batches: readonly (readonly InspireWellnessBatchEntry[])[]
): InspireWellnessRouteMeta[] {
  // Quét từ đợt cũ đến mới để ghi nhớ slug chi tiết gốc của mỗi reelId (giữ nguyên URL cũ nếu reelId được đưa lên đợt mới)
  const canonicalSlugByReelId = new Map<string, string>()
  for (let b = batches.length - 1; b >= 0; b--) {
    for (const entry of batches[b]!) {
      const resolvedId = extractFacebookReelId(entry.reelId ?? entry.reelUrl)
      if (!resolvedId) continue
      const existingSlug = entry.slug.trim().toLowerCase()
      if (existingSlug && !canonicalSlugByReelId.has(resolvedId)) {
        canonicalSlugByReelId.set(resolvedId, existingSlug)
      }
    }
  }

  const seenReelIds = new Set<string>()
  const seenSlugs = new Set<string>()
  const result: InspireWellnessRouteMeta[] = []

  for (const batch of batches) {
    for (const entry of batch) {
      const resolvedId = extractFacebookReelId(entry.reelId ?? entry.reelUrl)
      if (!resolvedId || seenReelIds.has(resolvedId)) {
        continue
      }
      seenReelIds.add(resolvedId)

      const normalizedSlug =
        canonicalSlugByReelId.get(resolvedId) ?? entry.slug.trim().toLowerCase()
      const finalSlug = seenSlugs.has(normalizedSlug)
        ? `${normalizedSlug}-${resolvedId}`
        : normalizedSlug
      seenSlugs.add(finalSlug)

      result.push({
        reelId: resolvedId,
        slug: finalSlug,
        category: entry.category ?? 'health',
        detailPath: buildInspireWellnessDetailPath(finalSlug),
        title: entry.title.trim(),
        reelUrl: normalizeFacebookReelUrl(resolvedId),
        coverAlt: entry.coverAlt,
        coverWidth: entry.coverWidth,
        coverHeight: entry.coverHeight,
        coverObjectPosition: entry.coverObjectPosition,
        approvedSummary: entry.approvedSummary ?? null,
        relatedPackage: entry.relatedPackage ?? null,
      })
    }
  }

  return result
}

/**
 * Danh sách các đợt video dùng chung cho trang Video Series và carousel “Series video Inspire” trên Home
 * (đợt mới nhất đặt lên đầu mảng ngoài; trong mỗi đợt giữ nguyên thứ tự từ mới đến cũ).
 * File này không import ảnh tĩnh để cả trình duyệt lẫn plugin build trong `vite.config.ts` dùng chung một nguồn.
 */
export const INSPIRE_WELLNESS_BATCHES: readonly (readonly InspireWellnessBatchEntry[])[] = [
  // Đợt 4 (mới nhất): 8 Facebook Reel mới theo đúng thứ tự từ mới nhất đến cũ nhất
  [
    {
      reelId: '1649347879989400',
      reelUrl: 'https://www.facebook.com/reel/1649347879989400/',
      slug: 'vi-sao-mot-duoc-si-chon-lam-dinh-duong',
      category: 'health',
      title: 'Vì sao một dược sĩ chọn làm dinh dưỡng?',
      approvedSummary:
        'Khánh Ly chia sẻ lý do một thạc sĩ dược sĩ chọn tập trung vào dinh dưỡng và chăm sóc sức khỏe chủ động hằng ngày.',
      coverAlt:
        'Bìa Reel Inspire Story – Điều cơ thể chưa nói: ThS.DS Khánh Ly chia sẻ vì sao một dược sĩ chọn làm dinh dưỡng?',
      coverWidth: 526,
      coverHeight: 935,
    },
    {
      reelId: '1608344157637378',
      reelUrl: 'https://www.facebook.com/reel/1608344157637378/',
      slug: 'vong-bung-bao-nhieu-la-bao-dong-suc-khoe',
      category: 'health',
      title: 'Vòng bụng bao nhiêu là báo động sức khỏe?',
      approvedSummary:
        'Khánh Ly chia sẻ góc nhìn về số đo vòng bụng và dấu hiệu cần sớm chú ý để chủ động chăm sóc sức khỏe.',
      coverAlt:
        'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: Vòng bụng bao nhiêu là báo động sức khỏe?',
      coverWidth: 526,
      coverHeight: 935,
    },
    {
      reelId: '1158906777038589',
      reelUrl: 'https://www.facebook.com/reel/1158906777038589/',
      slug: 'can-thi-giam-nhung-vong-bung-thi-khong',
      category: 'health',
      title: 'Cân thì giảm nhưng vòng bụng thì không',
      approvedSummary:
        'Khánh Ly chia sẻ lý do nhiều người giảm được cân nặng nhưng vòng bụng vẫn khó thay đổi và điều cần nhìn lại.',
      coverAlt:
        'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: Cân thì giảm nhưng vòng bụng thì không',
      coverWidth: 526,
      coverHeight: 935,
    },
    {
      reelId: '1155137693918511',
      reelUrl: 'https://www.facebook.com/reel/1155137693918511/',
      slug: '6-dieu-khong-nen-lam-neu-muon-vong-eo-thon-gon',
      category: 'health',
      title: '6 điều không nên làm nếu muốn vòng eo thon gọn',
      approvedSummary:
        'Khánh Ly điểm lại 6 thói quen nên tránh nếu bạn đang đặt mục tiêu cải thiện vòng eo một cách bền vững.',
      coverAlt:
        'Bìa Reel Inspire Tips – Điều cơ thể chưa nói: 6 điều không nên làm nếu muốn vòng eo thon gọn',
      coverWidth: 526,
      coverHeight: 935,
    },
    {
      reelId: '1164948769241002',
      reelUrl: 'https://www.facebook.com/reel/1164948769241002/',
      slug: 'an-ca-the-gioi-ma-khong-lo-tang-can',
      category: 'health',
      title: 'Ăn cả thế giới mà không lo tăng cân',
      approvedSummary:
        'Khánh Ly chia sẻ nguyên tắc lựa chọn món ăn và kiểm soát thói quen ăn uống để vẫn ăn thoải mái mà không lo tăng cân.',
      coverAlt:
        'Bìa Reel Inspire Tips – Điều cơ thể chưa nói: Ăn cả thế giới mà không lo tăng cân',
      coverWidth: 526,
      coverHeight: 935,
    },
    {
      reelId: '1461157402216718',
      reelUrl: 'https://www.facebook.com/reel/1461157402216718/',
      slug: 'muon-giam-can-chi-can-cat-giam-calo',
      category: 'health',
      title: 'Muốn giảm cân chỉ cần cắt giảm calo?',
      approvedSummary:
        'Khánh Ly phân tích câu hỏi quen thuộc về việc cắt giảm calo khi giảm cân và những yếu tố cần chú ý thêm.',
      coverAlt:
        'Bìa Reel Inspire Tips – Điều cơ thể chưa nói: Muốn giảm cân chỉ cần cắt giảm calo?',
      coverWidth: 526,
      coverHeight: 935,
    },
    {
      reelId: '1093415230408255',
      reelUrl: 'https://www.facebook.com/reel/1093415230408255/',
      slug: '2-cach-de-xep-v2-hieu-qua',
      category: 'health',
      title: '2 cách để xẹp V2 hiệu quả',
      approvedSummary:
        'Khánh Ly chia sẻ 2 cách thực tế và dễ áp dụng hằng ngày để hỗ trợ cải thiện vòng hai.',
      coverAlt: 'Bìa Reel Inspire Tips – Điều cơ thể chưa nói: 2 cách để xẹp V2 hiệu quả',
      coverWidth: 526,
      coverHeight: 935,
    },
    {
      reelId: '1139197828847298',
      reelUrl: 'https://www.facebook.com/reel/1139197828847298/',
      slug: '10-thuc-pham-quen-thuoc-it-duong-va-tinh-bot',
      category: 'health',
      title: '10 thực phẩm quen thuộc ít đường & tinh bột',
      approvedSummary:
        'Khánh Ly gợi ý 10 thực phẩm quen thuộc, dễ tìm, ít đường và tinh bột để bạn linh hoạt chọn món mỗi ngày.',
      coverAlt:
        'Bìa Reel Inspire Tips – Điều cơ thể chưa nói: 10 thực phẩm quen thuộc ít đường & tinh bột',
      coverWidth: 526,
      coverHeight: 935,
    },
  ],

  // Đợt 3: giữ nguyên vị trí sau đợt 4
  [
    {
      reelId: '1680406016851672',
      reelUrl: 'https://www.facebook.com/reel/1680406016851672/',
      slug: 'top-3-loai-thuc-pham-tuong-healthy-nhung-lai-tang-can-vu-vu',
      category: 'health',
      title: 'Top 3 loại thực phẩm tưởng healthy nhưng lại tăng cân vù vù',
      approvedSummary:
        'Khánh Ly chỉ ra 3 nhóm thực phẩm thường được nghĩ là lành mạnh nhưng dễ khiến cân nặng tăng nhanh nếu dùng chưa phù hợp.',
      coverAlt:
        'Bìa Reel Inspire Tips – Điều cơ thể chưa nói: Top 3 loại thực phẩm tưởng healthy nhưng lại tăng cân vù vù',
      coverWidth: 720,
      coverHeight: 1280,
    },
  ],

  // Đợt 2: giữ nguyên thứ tự tương đối 1 → 2
  [
    {
      reelId: '2383579015791551',
      reelUrl: 'https://www.facebook.com/reel/2383579015791551/',
      slug: 'that-bai-chua-phai-la-thu-te-nhat',
      category: 'startup',
      title: 'Thất bại chưa phải là thứ tệ nhất',
      approvedSummary:
        'Khánh Ly chia sẻ góc nhìn về thất bại trong kinh doanh và cách nhìn lại một lần thử chưa thành công.',
      coverAlt: 'Bìa Reel Inspire Talk – Mật mã kinh doanh: Thất bại không định nghĩa bạn',
      coverWidth: 1080,
      coverHeight: 1920,
    },
    {
      reelId: '1818842979364024',
      reelUrl: 'https://www.facebook.com/reel/1818842979364024/',
      slug: 'khong-beo-co-nghia-la-khoe',
      category: 'health',
      title: 'Không béo có nghĩa là khỏe?',
      approvedSummary:
        'Khánh Ly chia sẻ góc nhìn về câu hỏi vì sao vóc dáng không béo vẫn cần quan tâm đến dinh dưỡng và sức khỏe bên trong.',
      coverAlt:
        'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: Bạn không béo nhưng bạn có thực sự khỏe?',
      coverWidth: 1080,
      coverHeight: 1920,
    },
  ],

  // Đợt 1 (7 video ban đầu, giữ nguyên thứ tự 1 → 7)
  [
    {
      reelId: '2377447369675924',
      reelUrl: 'https://www.facebook.com/reel/2377447369675924/',
      slug: 'dot-quy-co-phai-la-bat-ngo',
      title: 'Đột quỵ có phải là bất ngờ?',
      approvedSummary:
        'Khánh Ly chia sẻ góc nhìn về câu hỏi đột quỵ có thực sự xảy ra bất ngờ hay bắt nguồn từ những thói quen tích tụ hằng ngày.',
      coverAlt: 'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: Đột quỵ xảy ra khi',
      coverWidth: 720,
      coverHeight: 1280,
    },
    {
      reelId: '1137207755955189',
      reelUrl: 'https://www.facebook.com/reel/1137207755955189/',
      slug: '4-dau-hieu-nguy-co-dot-quy',
      title: '4 dấu hiệu nguy cơ đột quỵ',
      approvedSummary:
        'Khánh Ly chia sẻ 4 dấu hiệu cảnh báo nguy cơ đột quỵ để bạn sớm nhận biết và chủ động quan tâm đến sức khỏe.',
      coverAlt:
        'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: Hãy nghĩ ngay đến nguy cơ đột quỵ',
      coverWidth: 720,
      coverHeight: 1280,
    },
    {
      reelId: '3261278167408762',
      reelUrl: 'https://www.facebook.com/reel/3261278167408762/',
      slug: 'an-uong-vo-toi-va-va-ton-thuong-mach-mau',
      title: 'Ăn uống vô tội vạ và tổn thương mạch máu',
      approvedSummary:
        'Khánh Ly chia sẻ về mối liên hệ giữa thói quen ăn uống thiếu kiểm soát và sức khỏe mạch máu theo thời gian.',
      coverAlt: 'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: 2 Ăn uống vô tội vạ',
      coverWidth: 720,
      coverHeight: 1280,
    },
    {
      reelId: '1636549751555465',
      reelUrl: 'https://www.facebook.com/reel/1636549751555465/',
      slug: 'mi-goi-va-dot-quy-co-lien-quan-khong',
      title: 'Mì gói và đột quỵ có liên quan không?',
      approvedSummary:
        'Khánh Ly chia sẻ góc nhìn về thói quen ăn mì gói thường xuyên và những điểm cần lưu ý cho sức khỏe tim mạch.',
      coverAlt:
        'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: Bạn có thường xuyên ăn mì gói hay không?',
      coverWidth: 720,
      coverHeight: 1280,
    },
    {
      reelId: '1484135439826750',
      reelUrl: 'https://www.facebook.com/reel/1484135439826750/',
      slug: '3-su-that-ve-mach-mau-ma-rat-it-ai-biet',
      title: '3 sự thật về mạch máu mà rất ít ai biết',
      approvedSummary:
        'Khánh Ly chia sẻ 3 điều đáng chú ý về mạch máu giúp bạn hiểu hơn vai trò của dinh dưỡng và lối sống hằng ngày.',
      coverAlt:
        'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: 3 sự thật về mạch máu mà rất ít ai biết',
      coverWidth: 720,
      coverHeight: 1280,
    },
    {
      reelId: '1443435894073407',
      reelUrl: 'https://www.facebook.com/reel/1443435894073407/',
      slug: 'ca-phe-tot-hay-khong-tot',
      title: 'Cà phê tốt hay không tốt?',
      approvedSummary:
        'Khánh Ly chia sẻ góc nhìn về thói quen uống cà phê mỗi ngày và những điểm cần lưu ý để uống phù hợp với cơ thể.',
      coverAlt:
        'Bìa Reel Inspire Talk – Điều cơ thể chưa nói: Hàng triệu người uống cafe mỗi ngày nhưng bỏ qua điều này',
      coverWidth: 720,
      coverHeight: 1280,
    },
    {
      reelId: '1180628557746539',
      reelUrl: 'https://www.facebook.com/reel/1180628557746539/',
      slug: 'top-5-nguy-co-suc-khoe-den-tu-mo-noi-tang',
      title: 'Top 5 nguy cơ sức khỏe đến từ mỡ nội tạng',
      approvedSummary:
        'Khánh Ly chia sẻ 5 nguy cơ sức khỏe liên quan đến mỡ nội tạng và lý do nên sớm điều chỉnh thói quen ăn uống, sinh hoạt.',
      coverAlt:
        'Bìa Reel Inspire Tips – Điều cơ thể chưa nói: Top 5 nguy cơ sức khoẻ đáng sợ đến từ mỡ nội tạng',
      coverWidth: 1080,
      coverHeight: 1920,
    },
  ],
] as const

export const INSPIRE_WELLNESS_ROUTE_META: readonly InspireWellnessRouteMeta[] =
  dedupeInspireWellnessBatches(INSPIRE_WELLNESS_BATCHES)
