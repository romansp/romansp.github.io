<script setup lang="ts">
defineProps<{
  title?: string;
  description?: string;
}>();

const domain = new URL(useSiteConfig().url).host;
</script>

<template>
  <div
    class="flex size-full flex-col bg-gray-900 p-16 text-slate-300"
    style="border-top: 12px solid #6b7280; border-bottom: 12px solid #6b7280"
  >
    <h1 class="mb-4 block text-5xl font-semibold">
      {{ title }}
    </h1>
    <p class="mb-4 block text-2xl">
      {{ description }}
    </p>
    <p class="mt-auto block text-xl">
      {{ domain }}
    </p>
  </div>
</template>
