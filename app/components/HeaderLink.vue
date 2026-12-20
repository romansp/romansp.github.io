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
    class="underline"
  >
    <slot />
  </NuxtLink>
</template>
