<script setup>
import PreloaderIntro from './components/PreloaderIntro.vue'
import PhotoHeroSection from './components/PhotoHeroSection.vue'
import OrangeHeroSection from './components/OrangeHeroSection.vue'
</script>

<template>
  <main class="relative min-h-screen w-full max-w-full overflow-x-hidden bg-white">
    <PreloaderIntro />

    <div class="relative w-full overflow-x-hidden">
      <section class="fixed inset-0 z-0">
        <PhotoHeroSection />
      </section>
      <section
        class="relative z-10 min-h-screen"
        style="padding-top: calc(100vh - 5rem);"
      >
        <OrangeHeroSection />
      </section>
    </div>
  </main>
</template>