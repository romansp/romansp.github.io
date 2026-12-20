<script setup lang="ts">
import type { NuxtLinkProps } from "nuxt/app";
import { NuxtLink } from "#components";

// Preserve Nuxt's defaults for omitted Boolean props, especially prefetch.
const props = withDefaults(defineProps<NuxtLinkProps>(), {
  noRel: undefined,
  prefetch: undefined,
  noPrefetch: undefined,
  replace: undefined,
  external: undefined,
  custom: undefined,
});
</script>

<template>
  <NuxtLink
    v-bind="props"
    class="underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:focus-visible:outline-sky-300"
  >
    <slot />
  </NuxtLink>
</template>
