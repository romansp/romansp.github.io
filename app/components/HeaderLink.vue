<script setup lang="ts">
import { NuxtLink } from "#components";

defineProps<{
  to: string;
}>();
</script>

<template>
  <NuxtLink
    :to="to"
    class="underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:focus-visible:outline-sky-300"
  >
    <slot />
  </NuxtLink>
</template>
