<script setup lang="ts">
import { ref } from 'vue'
import HeroSection from './HeroSection.vue'
import VideoSeriesSection from './VideoSeriesSection.vue'
import AboutSection from './AboutSection.vue'
import OnStageSection from './OnStageSection.vue'
import TalksSection from './TalksSection.vue'
import ActionPromptSection from './ActionPromptSection.vue'
import FeaturedEventsSection from './FeaturedEventsSection.vue'
import MediaNetworkSection from './MediaNetworkSection.vue'
import ContactSection from './ContactSection.vue'
import InspireWellnessPromoModal from './InspireWellnessPromoModal.vue'
import { useHeroVideoHandoff } from '../composables/useHeroVideoHandoff'

const mainRef = ref<HTMLElement | null>(null)
useHeroVideoHandoff(mainRef)
</script>

<template>
  <main id="main-content" ref="mainRef">
    <HeroSection />
    <VideoSeriesSection />
    <AboutSection />
    <OnStageSection />
    <TalksSection />
    <ActionPromptSection />
    <FeaturedEventsSection />
    <MediaNetworkSection />
    <ContactSection />
    <InspireWellnessPromoModal />
  </main>
</template>
