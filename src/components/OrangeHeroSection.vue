<script setup>
import { onMounted, onBeforeUnmount, ref, nextTick } from 'vue'
import gsap from 'gsap'

const titleLines = ['Growing', 'businesses by', 'building', 'relationships']
const navItems = [
  { label: 'Services', special: false },
  { label: 'Case Studies', special: false },
  { label: 'Blog', special: false },
  { label: "We're hiring", special: true },
  { label: 'Contacts', special: false }
]

const titleContainer = ref(null)
const titleLineRefs = ref([])
const arrowRef = ref(null)
const buttonRef = ref(null)

const setLineRef = (el) => {
  if (el && !titleLineRefs.value.includes(el)) {
    titleLineRefs.value.push(el)
  }
}

let ctx
let observer
let arrowAnimation = null

const pauseArrowAnimation = () => {
  if (arrowAnimation) arrowAnimation.pause()
}

const resumeArrowAnimation = () => {
  if (arrowAnimation) arrowAnimation.resume()
}

onMounted(() => {
  ctx = gsap.context(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const tl = gsap.timeline({ defaults: { ease: 'none' } })

            titleLineRefs.value.forEach((lineEl, lineIndex) => {
              if (!lineEl) return

              const fullText = titleLines[lineIndex]
              const chars = fullText.split('')

              lineEl.innerHTML = chars
                .map((char) => {
                  if (char === ' ') {
                    return '<span class="char-span" style="opacity: 0">&nbsp;</span>'
                  }
                  return `<span class="char-span" style="opacity: 0">${char}</span>`
                })
                .join('')

              const charSpans = lineEl.querySelectorAll('.char-span')

              charSpans.forEach((span, charIndex) => {
                tl.to(span, {
                  opacity: 1,
                  duration: 0.04,
                  ease: 'none'
                }, lineIndex * 0.4 + charIndex * 0.04)
              })
            })

            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (titleContainer.value) {
      observer.observe(titleContainer.value)
    }

    nextTick(() => {
      if (arrowRef.value && buttonRef.value) {
        const buttonWidth = buttonRef.value.offsetWidth
        const buttonPaddingLeft = 32
        const buttonPaddingRight = 16
        const textWidth = 90
        
        const startX = buttonPaddingLeft
        const endX = buttonWidth - buttonPaddingRight - textWidth - 8
        
        const maxDistance = Math.max(0, endX - startX)

        gsap.set(arrowRef.value, { x: 0 })

        arrowAnimation = gsap.to(arrowRef.value, {
          x: maxDistance,
          duration: 2.5,
          ease: 'power1.inOut',
          repeat: -1,
          yoyo: true
        })
      }
    })
  }, buttonRef.value || titleContainer.value)
})

onBeforeUnmount(() => {
  if (ctx) ctx.revert()
  if (observer) observer.disconnect()
  if (arrowAnimation) arrowAnimation.kill()
})
</script>

<template>
  <section class="flex h-screen w-full flex-col overflow-x-hidden bg-accent text-black">
    <header class="flex h-[80px] items-center justify-between border-t border-black/10 px-4" style="box-shadow: inset 0 4px 8px -2px rgba(0, 0, 0, 0.15);">
      <div class="flex items-center gap-8">
        <div class="flex items-center gap-1 font-medium tracking-[-4px] leading-normal">
          <span
            class="text-3xl -mb-2.5 text-black -rotate-90"
          >
            R
          </span>
          <span class="text-3xl text-black">.</span>
          <span class="text-3xl -mt-3 text-black">S</span>
        </div>
        <nav class="flex items-center gap-8">
          <span
            v-for="item in navItems"
            :key="item.label"
            :class="[
              'cursor-pointer text-[14px] leading-[1.5] text-black transition-opacity hover:opacity-70',
              item.special ? 'font-semibold' : 'font-normal'
            ]"
          >
            {{ item.label }}
          </span>
        </nav>
      </div>
      <button 
        ref="buttonRef"
        class="group relative flex items-center justify-between overflow-hidden rounded-sm bg-black pl-8 pr-4 py-2.5 text-[14px] font-semibold leading-[1.2] tracking-[-0.01em] text-accent transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg"
        @mouseenter="pauseArrowAnimation"
        @mouseleave="resumeArrowAnimation"
        style="width: 330px;"
      >
        <span 
          ref="arrowRef"
          class="absolute text-lg leading-none will-change-transform"
          style="left: 2rem; top: 50%; transform: translateY(-50%);"
        >
          →
        </span>
        <span class="relative z-10 whitespace-nowrap ml-auto">Book a call</span>
        <span class="absolute inset-0 bg-accent opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-5"></span>
      </button>
    </header>

    <div ref="titleContainer" class="flex flex-1 items-center justify-end px-24">
      <h2 class="text-right text-[135px] font-normal leading-[0.96] tracking-[-0.02em]">
        <span v-for="(line, index) in titleLines" :key="line" :ref="setLineRef" class="block">
          {{ line }}
        </span>
      </h2>
    </div>

    <p class="px-24 pb-10 text-left text-[12px] font-normal uppercase leading-[1.4] tracking-[0.18em]">
      B2B Marketing &amp; LinkedIn Lead<br />
      Generation agency
    </p>
  </section>
</template>