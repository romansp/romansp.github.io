<script setup lang="ts">
import { NuxtTime } from "#components";

defineProps<{
  date: string;
  updatedAt?: string;
}>();
</script>

<template>
  <span class="text-xs opacity-70">
    <NuxtTime
      :datetime="date"
      year="numeric"
      month="long"
      day="numeric"
    />
    <template v-if="updatedAt">
      (updated <NuxtTime
        :datetime="updatedAt"
        year="numeric"
        month="long"
        day="numeric"
      />)
    </template>
  </span>
</template>
