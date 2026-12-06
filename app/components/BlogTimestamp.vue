<script setup lang="ts">
defineProps<{
  date: string;
  updatedAt?: string;
}>();
</script>

<template>
  <NuxtTime
    class="text-xs opacity-70"
    :datetime="date"
    year="numeric"
    month="long"
    day="numeric"
  />
  <span v-if="updatedAt" class="text-xs opacity-70">
    (updated <NuxtTime
      :datetime="updatedAt"
      year="numeric"
      month="long"
      day="numeric"
    />)
  </span>
</template>
