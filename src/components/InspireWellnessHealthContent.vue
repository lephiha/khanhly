<script setup lang="ts">
import { ArrowRight, ArrowUpRight, MessageCircle, PlayCircle, Utensils } from 'lucide-vue-next'
import { CONTACT_DIRECT_INFO, type ContactTopicId } from '../config/contactForm'
import { INSPIRE_WELLNESS_BASE_PATH } from '../config/inspireWellness'
import { buildHomeContactHref } from '../composables/useContactNavigation'
import { navigateApp } from '../composables/useAppRouter'
import InspireWellnessArticleCardGroup, {
  type InspireWellnessArticleCardItem,
} from './InspireWellnessArticleCardGroup.vue'

interface HealthActionCard {
  id: 'consult' | 'zalo' | 'library'
  title: string
  subtitle: string
  href: string
  isPrimary?: boolean
  isExternal?: boolean
}

const NUTRITION_CONTACT_TOPIC: ContactTopicId = 'cham-soc-tu-van-suc-khoe'

/**
 * Nội dung bài viết và 3 thẻ hành động dùng chung cho tất cả các trang chi tiết Reel về sức khỏe.
 * Giữ nguyên văn từng câu, tiêu đề phụ và thứ tự đã duyệt; chỉ bọc từng đoạn vào từng thẻ riêng qua component chung.
 */
const HEALTH_ARTICLE = {
  opening: {
    heading: 'Nếu muốn ăn uống tốt hơn, bạn sẽ bắt đầu từ bữa nào?',
    items: [
      {
        id: 'opening-1',
        text: 'Có những hôm bạn đã tính tối về sẽ nấu một bữa tử tế. Rồi công việc kéo dài thêm, về đến nhà đã muộn, mở tủ lạnh ra lại chẳng biết nấu gì. Cuối cùng, bạn đặt một món quen cho nhanh và tự nhủ mai sẽ tính tiếp.',
      },
      {
        id: 'opening-2',
        text: 'Nếu chuyện đó nghe quen, tôi muốn hỏi bạn một câu: Trong một ngày bình thường, bữa nào là bữa bạn khó sắp xếp nhất?',
      },
      {
        id: 'opening-3',
        text: 'Có thể là bữa sáng vì bạn phải ra khỏi nhà sớm. Có thể là bữa trưa vì cả nhóm thường ăn ngoài. Cũng có thể là bữa tối, khi bạn đã dành cả ngày để lo đủ thứ và chỉ muốn ăn gì đó cho xong. Mỗi người có một điểm vướng khác nhau. Biết mình vướng ở đâu thì mình mới dễ chọn được việc có thể làm trước.',
      },
    ] as readonly InspireWellnessArticleCardItem[],
  },
  why: {
    heading: 'Vì sao tôi làm Inspire Wellness?',
    items: [
      {
        id: 'why-1',
        text: 'Một video có thể giúp bạn hiểu thêm về cơ thể hoặc nhìn lại một thói quen ăn uống. Còn khi tắt video đi, câu hỏi thường rất cụ thể: Vậy ngày mai mình làm gì?',
      },
      {
        id: 'why-2',
        text: 'Đó là điều tôi muốn cùng bạn tìm câu trả lời qua Inspire Wellness. Tôi muốn những chủ đề về dinh dưỡng và chăm sóc sức khỏe chủ động có thể đi vào những việc bạn làm hằng ngày: chọn món khi ăn ngoài, chuẩn bị đồ ăn cho ngày bận, hay sắp xếp bữa tối sao cho vừa với giờ về nhà của mình.',
      },
      {
        id: 'why-3',
        text: 'Nếu bạn muốn trao đổi thêm, hãy kể cho tôi nghe một ngày ăn uống của bạn thường diễn ra thế nào. Bạn có thể chỉ kể về một bữa. Từ đó, mình cùng xem điều gì đang làm bạn khó duy trì và bước nào vừa sức để thử trước.',
      },
    ] as readonly InspireWellnessArticleCardItem[],
  },
  choicesHeading: 'Bạn muốn bắt đầu theo cách nào?',
  closingNote: {
    heading: 'Một lời nhắn từ Khánh Ly',
    items: [
      {
        id: 'closing-quote',
        text: '“Nếu nghĩ đến chuyện thay đổi cả tuần khiến bạn thấy khó bắt đầu, hãy nghĩ đến bữa ăn tiếp theo. Bạn sẽ ăn ở đâu, có bao nhiêu thời gian và có thể chuẩn bị trước việc gì? Câu trả lời của bạn là một điểm bắt đầu tốt rồi.”',
        isQuote: true,
      },
    ] as readonly InspireWellnessArticleCardItem[],
  },
} as const

const ACTION_CARDS: readonly HealthActionCard[] = [
  {
    id: 'consult',
    title: 'Tôi muốn được tư vấn về dinh dưỡng',
    subtitle: 'Để lại lời nhắn về mục tiêu của bạn và điều bạn đang gặp khó khăn.',
    href: buildHomeContactHref(NUTRITION_CONTACT_TOPIC),
    isPrimary: true,
    isExternal: false,
  },
  {
    id: 'zalo',
    title: 'Tôi muốn hỏi chị Ly trước',
    subtitle: 'Nhắn Zalo cho tôi một câu hỏi bạn đang quan tâm.',
    href: CONTACT_DIRECT_INFO.zaloHref,
    isPrimary: false,
    isExternal: true,
  },
  {
    id: 'library',
    title: 'Tôi muốn xem thêm video trước',
    subtitle: 'Chọn một chủ đề bạn muốn hiểu rõ hơn trong thư viện Inspire Wellness.',
    href: INSPIRE_WELLNESS_BASE_PATH,
    isPrimary: false,
    isExternal: false,
  },
]

function handleCardClick(card: HealthActionCard, event: MouseEvent) {
  if (card.isExternal) return
  navigateApp(card.href, event)
}
</script>

<template>
  <div class="health-article" data-detail-template="health">
    <!-- Phần 1: Tiêu đề nhóm ở ngoài thẻ + 3 đoạn văn nằm trong 3 thẻ riêng xếp dọc -->
    <InspireWellnessArticleCardGroup
      heading-id="health-opening-heading"
      :heading="HEALTH_ARTICLE.opening.heading"
      :items="HEALTH_ARTICLE.opening.items"
    />

    <!-- Phần 2: Tiêu đề nhóm ở ngoài thẻ + 3 đoạn văn nằm trong 3 thẻ riêng xếp dọc -->
    <InspireWellnessArticleCardGroup
      heading-id="health-why-heading"
      :heading="HEALTH_ARTICLE.why.heading"
      :items="HEALTH_ARTICLE.why.items"
    />

    <!-- Phần 3: Ba thẻ hành động xếp dọc (cả thẻ bấm được) -->
    <section class="health-article__section" aria-labelledby="health-choices-heading">
      <h2 id="health-choices-heading" class="health-article__heading">
        <span class="health-article__heading-bar" aria-hidden="true"></span>
        <span>{{ HEALTH_ARTICLE.choicesHeading }}</span>
      </h2>

      <ul class="health-actions" aria-label="Các lựa chọn bắt đầu">
        <li v-for="card in ACTION_CARDS" :key="card.id" class="health-actions__item">
          <a
            class="health-action-card"
            :class="{ 'health-action-card--primary': card.isPrimary }"
            :data-health-action="card.id"
            :href="card.href"
            :target="card.isExternal ? '_blank' : undefined"
            :rel="card.isExternal ? 'noopener noreferrer' : undefined"
            @click="handleCardClick(card, $event)"
          >
            <span class="health-action-card__icon" aria-hidden="true">
              <Utensils v-if="card.id === 'consult'" :size="18" :stroke-width="1.9" />
              <MessageCircle v-else-if="card.id === 'zalo'" :size="18" :stroke-width="1.9" />
              <PlayCircle v-else :size="18" :stroke-width="1.9" />
            </span>

            <span class="health-action-card__body">
              <span class="health-action-card__title">{{ card.title }}</span>
              <span class="health-action-card__subtitle">{{ card.subtitle }}</span>
            </span>

            <span class="health-action-card__arrow" aria-hidden="true">
              <ArrowUpRight v-if="card.isExternal" :size="17" :stroke-width="2" />
              <ArrowRight v-else :size="17" :stroke-width="2" />
            </span>
          </a>
        </li>
      </ul>
    </section>

    <!-- Phần 4: Một lời nhắn từ Khánh Ly (tiêu đề ngoài thẻ + lời nhắn trong thẻ riêng) -->
    <div data-health-closing="true">
      <InspireWellnessArticleCardGroup
        heading-id="health-closing-heading"
        :heading="HEALTH_ARTICLE.closingNote.heading"
        :items="HEALTH_ARTICLE.closingNote.items"
      />
    </div>
  </div>
</template>

<style scoped>
.health-article {
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 3vw, 2.5rem);
  min-width: 0;
}

.health-article__section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
  padding-top: var(--space-lg);
  border-top: var(--rule-hairline);
  min-width: 0;
}

.health-article__heading {
  margin: 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-size: clamp(1.3125rem, 1.1vw + 0.95rem, 1.75rem);
  font-weight: 500;
  font-variation-settings: 'opsz' 60, 'SOFT' 30;
  line-height: 1.26;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  text-wrap: balance;
}

.health-article__heading-bar {
  display: block;
  width: 0.21875rem;
  height: 1.15em;
  margin-top: 0.1em;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  flex-shrink: 0;
}

/* Ba thẻ bấm xếp dọc */
.health-actions {
  list-style: none;
  margin: var(--space-2xs) 0 0;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.health-actions__item {
  width: 100%;
  min-width: 0;
}

.health-action-card {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-sm);
  width: 100%;
  min-height: 4.5rem;
  padding: var(--space-md) var(--space-md);
  border-radius: var(--radius-md);
  background: var(--color-surface-white);
  border: var(--rule-hairline);
  box-shadow: var(--shadow-whisper), var(--edge-highlight);
  color: var(--color-ink);
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    transform var(--dur-micro) var(--ease-out);
}

/* Thẻ đầu nổi bật bằng nền hồng nhạt & viền hồng chủ đạo */
.health-action-card--primary {
  background: var(--color-accent-soft);
  border: 1.5px solid var(--color-accent);
  box-shadow: var(--shadow-card), var(--edge-highlight);
}

.health-action-card__icon {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-sm);
  background: var(--color-paper-blush);
  border: 1px solid var(--color-rule-2);
  color: var(--color-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out);
}

.health-action-card--primary .health-action-card__icon {
  background: var(--color-surface-white);
  border-color: var(--color-accent);
  color: var(--color-brand-given);
}

.health-action-card__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3xs);
  min-width: 0;
}

.health-action-card__title {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  line-height: 1.38;
  color: var(--color-ink);
  overflow-wrap: anywhere;
}

.health-action-card__subtitle {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 400;
  line-height: 1.5;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

.health-action-card__arrow {
  width: 2.125rem;
  height: 2.125rem;
  border-radius: var(--radius-pill);
  background: var(--color-paper-blush);
  border: 1px solid var(--color-rule);
  color: var(--color-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition:
    background-color var(--dur-micro) var(--ease-out),
    border-color var(--dur-micro) var(--ease-out),
    color var(--dur-micro) var(--ease-out),
    transform var(--dur-short) var(--ease-out);
}

.health-action-card--primary .health-action-card__arrow {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-accent-ink);
}

@media (hover: hover) and (pointer: fine) {
  .health-action-card:hover {
    background: var(--color-paper);
    border-color: var(--color-ink-2);
    transform: translateY(-2px);
  }

  .health-action-card:hover .health-action-card__arrow {
    background: var(--color-ink);
    border-color: var(--color-ink);
    color: var(--color-paper);
    transform: translateX(2px);
  }

  .health-action-card--primary:hover {
    background: var(--color-powder-pink);
    border-color: var(--color-accent-hover);
  }

  .health-action-card--primary:hover .health-action-card__arrow {
    background: var(--color-ink);
    border-color: var(--color-ink);
    color: var(--color-paper);
    transform: translateX(2px);
  }
}

.health-action-card:active {
  transform: translateY(0);
}

@media (min-width: 36rem) {
  .health-action-card {
    padding: var(--space-md) var(--space-lg);
    gap: var(--space-md);
  }
}

@media (prefers-reduced-motion: reduce) {
  .health-action-card,
  .health-action-card__icon,
  .health-action-card__arrow {
    transition: none;
  }
}
</style>
