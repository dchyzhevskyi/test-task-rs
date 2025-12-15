<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import heroImage1 from '../assets/hero-1.jpg'
import heroImage2 from '../assets/hero-2.jpg'
import heroImage3 from '../assets/hero-3.jpg'
import heroImage4 from '../assets/hero-4.jpg'

const images = [heroImage1, heroImage2, heroImage3, heroImage4]
const currentIndex = ref(0)
let slideshowInterval = null

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % images.length
}

const startSlideshow = () => {
  if (slideshowInterval) {
    clearInterval(slideshowInterval)
  }
  slideshowInterval = setInterval(nextImage, 1000)
}

const stopSlideshow = () => {
  if (slideshowInterval) {
    clearInterval(slideshowInterval)
    slideshowInterval = null
  }
}

onMounted(() => {
  startSlideshow()
})

onBeforeUnmount(() => {
  stopSlideshow()
})
</script>

<template>
  <section class="relative h-full w-full overflow-hidden bg-ocean text-white">
    <div class="pointer-events-none absolute right-12 top-6 z-10 text-sm text-muted">
      Digital Marketing Agency
    </div>

    <div class="absolute inset-0">
      <img
        v-for="(image, index) in images"
        :key="index"
        :src="image"
        :alt="`Hero image ${index + 1}`"
        v-show="index === currentIndex"
        class="absolute inset-0 h-full w-full object-cover object-center grayscale"
      />
    </div>
  </section>
</template>
