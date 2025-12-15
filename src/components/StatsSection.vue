<script setup>
const bars = [
  { label: '27', height: 32 },
  { label: '53', height: 72 },
  { label: '61', height: 96 },
  { label: '58', height: 84 },
  { label: '31', height: 52 },
  { label: '48', height: 70 },
  { label: '59', height: 92 },
  { label: '63', height: 112 },
  { label: '55', height: 96 },
  { label: '71', height: 132 },
  { label: '76', height: 148 },
  { label: '67', height: 120 },
  { label: '88', height: 172 },
]

const bottomStats = [
  { label: 'Leads generated via targeted', value: 378 },
  { label: 'Conversations opened', value: 1200 },
  { label: 'Calls scheduled for clients', value: 197 },
]
</script>

<template>
  <section class="flex min-h-screen flex-col bg-white px-24 py-20 text-black">
    <header class="max-w-4xl">
      <h2 class="mb-4 text-[40px] leading-[1.1] tracking-tight">
        Consistent leads flow to streamline<br />
        Your business growth.
      </h2>
      <p class="max-w-xl text-sm text-neutral-700">
        We combine disruptive marketing techniques with proven<br />
        tech solutions to provide maximum business value.
      </p>
    </header>

    <div class="mt-16 flex-1 rounded-3xl bg-accent px-10 pb-10 pt-12">
      <div class="flex h-64 items-end gap-2">
        <div
          v-for="(bar, index) in bars"
          :key="index"
          class="flex flex-1 flex-col items-center justify-end gap-1"
        >
          <div class="h-full w-full rounded-t bg-accent/70">
            <div
              class="w-full rounded-t bg-accent"
              :style="{ height: `${bar.height}px` }"
            />
          </div>
          <span class="text-[10px] text-neutral-900">{{ bar.label }}</span>
        </div>
      </div>

      <div class="mt-8 grid grid-cols-[2fr,3fr] gap-4 text-xs text-white">
        <div class="flex items-center justify-between rounded bg-black px-6 py-3">
          <span>B2B Marketing &amp; LinkedIn Lead</span>
          <span>Generation agency</span>
        </div>
        <div class="flex items-center justify-between rounded bg-black px-6 py-3">
          <span>Revenue generated for clients</span>
          <span>1570</span>
        </div>
      </div>

      <div class="mt-4 grid grid-cols-3 gap-4 text-xs text-white">
        <div
          v-for="stat in bottomStats"
          :key="stat.label"
          class="flex items-center justify-between rounded bg-black px-6 py-3"
        >
          <span>{{ stat.label }}</span>
          <span class="text-lg font-normal">{{ stat.value }}</span>
        </div>
      </div>
    </div>
  </section>
</template>