<script setup lang="ts">
defineProps<{
  code?: string;
  language?: string | null;
  filename?: string | null;
  highlights?: number[];
  meta?: string | null;
  class?: string | null;
}>();
</script>

<template>
  <div class="my-7 overflow-hidden rounded-xl border border-gray-900/15 bg-white dark:border-white/15 dark:bg-gray-950 [&>pre]:m-0! [&>pre]:rounded-none [&>pre]:border-0 [&>pre]:p-0 [&>pre>code]:block [&>pre>code]:px-4 [&>pre>code]:py-3">
    <div
      class="flex min-h-9 items-center justify-between gap-4 border-b border-gray-900/10 px-3.5 py-2 font-mono text-[0.6875rem] leading-none tracking-[0.02em] text-gray-600 dark:border-white/10 dark:text-white/60"
      aria-hidden="true"
    >
      <span class="truncate">{{ filename || "snippet" }}</span>
      <span v-if="language && language !== 'text'" class="shrink-0 text-gray-500 uppercase dark:text-white/40">
        {{ language }}
      </span>
    </div>
    <pre :class="$props.class"><slot /></pre>
  </div>
</template>
