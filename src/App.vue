<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import HomeView from './components/HomeView.vue'
import InspireWellnessLibraryView from './components/InspireWellnessLibraryView.vue'
import InspireWellnessView from './components/InspireWellnessView.vue'
import InspireWellnessDetailView from './components/InspireWellnessDetailView.vue'
import InspireWealthView from './components/InspireWealthView.vue'
import InspireWealthFitxView from './components/InspireWealthFitxView.vue'
import InspireWealthNangView from './components/InspireWealthNangView.vue'
import InspireWealthBusinessView from './components/InspireWealthBusinessView.vue'
import NangWellnessView from './components/NangWellnessView.vue'
import AboutDetailView from './components/AboutDetailView.vue'
import BlogListView from './components/BlogListView.vue'
import BlogDetailView from './components/BlogDetailView.vue'
import SuccessStoriesListView from './components/SuccessStoriesListView.vue'
import SuccessStoryDetailView from './components/SuccessStoryDetailView.vue'
import ContactModal from './components/ContactModal.vue'
import FloatingContactDock from './components/FloatingContactDock.vue'
import { useAppRouter } from './composables/useAppRouter'

const { currentRoute } = useAppRouter()
</script>

<template>
  <a class="skip-link" href="#main-content">Chuyển tới nội dung chính</a>
  <SiteHeader />

  <AboutDetailView v-if="currentRoute.name === 'about'" />
  <InspireWellnessLibraryView v-else-if="currentRoute.name === 'video-series'" />
  <InspireWellnessView v-else-if="currentRoute.name === 'inspire-wellness'" />
  <InspireWellnessDetailView
    v-else-if="currentRoute.name === 'inspire-wellness-detail'"
    :slug="currentRoute.slug"
  />
  <InspireWealthView v-else-if="currentRoute.name === 'inspire-wealth'" />
  <InspireWealthFitxView v-else-if="currentRoute.name === 'inspire-wealth-fitx'" />
  <InspireWealthNangView v-else-if="currentRoute.name === 'inspire-wealth-nang'" />
  <InspireWealthBusinessView v-else-if="currentRoute.name === 'inspire-wealth-business'" />
  <NangWellnessView v-else-if="currentRoute.name === 'nang-wellness'" />
  <BlogListView v-else-if="currentRoute.name === 'blog'" />
  <BlogDetailView
    v-else-if="currentRoute.name === 'blog-detail'"
    :slug="currentRoute.slug"
  />
  <SuccessStoriesListView v-else-if="currentRoute.name === 'success-stories'" />
  <SuccessStoryDetailView
    v-else-if="currentRoute.name === 'success-story-detail'"
    :slug="currentRoute.slug"
  />
  <HomeView v-else />

  <SiteFooter />
  <FloatingContactDock />
  <ContactModal />
</template>
