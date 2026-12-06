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
  <template v-if="updatedAt">
    (updated <NuxtTime
      class="text-xs opacity-70"
      :datetime="updatedAt"
      year="numeric"
      month="long"
      day="numeric"
    />)
  </template>
</template>
