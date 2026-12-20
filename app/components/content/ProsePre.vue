<script setup lang="ts">
import { useClipboard } from "@vueuse/core";

defineOptions({ inheritAttrs: false });

const props = defineProps<{
  code?: string;
  language?: string | null;
  filename?: string | null;
  highlights?: number[];
  meta?: string | null;
  class?: string | null;
}>();

const { copy, copied } = useClipboard({
  source: () => props.code ?? "",
});
</script>

<template>
  <div dir="ltr" class="my-7 overflow-hidden rounded-xl border border-gray-900/15 bg-white dark:border-white/15 dark:bg-gray-950 [&_pre]:m-0! [&_pre]:p-0 [&_pre>code]:block [&_pre>code]:px-4 [&_pre>code]:py-3">
    <div
      class="flex items-center justify-between gap-4 border-be border-gray-900/10 px-3.5 font-mono text-[0.6875rem] leading-none tracking-[0.02em] text-gray-600 min-block-9 dark:border-white/10 dark:text-white/60"
    >
      <span class="truncate">{{ filename || "snippet" }}</span>
      <button
        type="button"
        class="inline-grid shrink-0 place-items-center rounded-sm px-1 leading-none transition-colors min-block-11 hover:text-gray-950 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:text-white dark:focus-visible:outline-sky-300"
        :aria-label="copied ? 'Code copied' : 'Copy code'"
        :disabled="!props.code?.trim()"
        @click="copy()"
      >
        <span
          class="col-start-1 row-start-1"
          :class="{ invisible: copied }"
          aria-hidden="true"
        >Copy</span>
        <span
          class="col-start-1 row-start-1"
          :class="{ invisible: !copied }"
          aria-hidden="true"
        >Copied</span>
      </button>
    </div>
    <pre
      v-bind="$attrs"
      :class="[props.class, $style.pre]"
    ><slot /></pre>
  </div>
</template>

<style module>
.pre code :global(.line) {
  display: block;
}

.pre code :global(.line.highlight) {
  background-color: color-mix(in oklab, var(--color-sky-500) 20%, transparent);
}

@media (prefers-color-scheme: light) {
  .pre {
    background-color: var(--color-slate-50);
    color: var(--color-slate-900);
  }

  .pre code :global(.line.highlight) {
    background-color: color-mix(in oklab, var(--color-sky-400) 16%, transparent);
  }
}
</style>
