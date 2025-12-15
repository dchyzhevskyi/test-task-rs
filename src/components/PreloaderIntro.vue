<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'

const root = ref(null)
const counterLayer = ref(null)
const counterText = ref('00')
const blueOverlay = ref(null)
const logoLetters = ref([])

const createCounterTimeline = (timeline) => {
  const steps = [4, 19, 23, 74, 88, 94]
  steps.forEach((target, index) => {
    timeline.call(() => {
      counterText.value = target.toString().padStart(2, '0')
    })
    timeline.to({}, { duration: index === steps.length - 1 ? 0.3 : 0.4, ease: 'none' })
  })

  timeline.to(counterLayer.value, { autoAlpha: 0, duration: 0.2, ease: 'power1.out' })
}

const setLogoLetter = (el) => {
  if (el) logoLetters.value.push(el)
}

let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

    createCounterTimeline(tl)

    tl.from(logoLetters.value, { autoAlpha: 0, y: -16, stagger: 0.06, duration: 0.35 }, '-=0.05')
      .to(blueOverlay.value, { yPercent: -100, duration: 0.55, ease: 'power2.inOut' }, '-=0.25')
      .call(() => {
        if (root.value) {
          root.value.style.zIndex = '5'
        }
      })
  }, root.value)
})

onBeforeUnmount(() => {
  if (ctx) ctx.revert()
})
</script>

<template>
  <section
    ref="root"
    class="pointer-events-none fixed inset-0 z-20 overflow-hidden bg-transparent text-white"
  >
    <div class="absolute inset-0 z-10">
      <div
        class="absolute left-4 top-4 text-accent font-normal leading-[0.9]"
        style="letter-spacing: -0.02em"
      >
        <span class="block text-[64px]">
          <span :ref="setLogoLetter">R</span>
          <span :ref="setLogoLetter">e</span>
          <span :ref="setLogoLetter">s</span>
          <span :ref="setLogoLetter">p</span>
          <span :ref="setLogoLetter">e</span>
          <span :ref="setLogoLetter">c</span>
          <span :ref="setLogoLetter">t</span>
        </span>
        <div
          class="mt-1 text-[64px]"
          style="writing-mode: vertical-rl"
        >
          <span :ref="setLogoLetter">.</span>
          <span :ref="setLogoLetter">S</span>
          <span :ref="setLogoLetter">t</span>
          <span :ref="setLogoLetter">u</span>
          <span :ref="setLogoLetter">d</span>
          <span :ref="setLogoLetter">i</span>
          <span :ref="setLogoLetter">o</span>
        </div>
      </div>

      <div
        ref="counterLayer"
        class="absolute inset-0 flex items-end justify-end px-4 pb-4 text-[230px] font-normal text-accent drop-shadow-counter"
        style="letter-spacing: 0; font-family: 'SuisseIntl', system-ui, sans-serif"
      >
        {{ counterText }}
      </div>
    </div>

    <div
      ref="blueOverlay"
      class="absolute inset-0 z-0 bg-ocean"
    />
  </section>
</template>

<style scoped>
.drop-shadow-counter {
  text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}
</style>