<script setup lang="ts">
import { useTimeoutFn } from "@vueuse/core";
import { ref, useTemplateRef } from "vue";

const props = defineProps<{
  code?: string;
  language?: string | null;
  filename?: string | null;
  highlights?: number[];
  meta?: string | null;
  class?: string | null;
}>();

const block = useTemplateRef<HTMLDivElement>("block");
const copied = ref(false);
const { start: resetCopied } = useTimeoutFn(() => {
  copied.value = false;
}, 1500, { immediate: false });

async function copy() {
  const code = props.code ?? block.value?.querySelector("pre code")?.textContent;
  if (!code?.trim() || typeof navigator.clipboard?.writeText !== "function") {
    return;
  }
  try {
    await navigator.clipboard.writeText(code);
    copied.value = true;
    resetCopied();
  }
  catch {
    copied.value = false;
  }
}
</script>

<template>
  <div ref="block" class="my-7 overflow-hidden rounded-xl border border-gray-900/15 bg-white dark:border-white/15 dark:bg-gray-950 [&_pre]:m-0! [&_pre]:p-0 [&_pre>code]:block [&_pre>code]:px-4 [&_pre>code]:py-3">
    <div
      class="flex min-h-9 items-center justify-between gap-4 border-b border-gray-900/10 px-3.5 font-mono text-[0.6875rem] leading-none tracking-[0.02em] text-gray-600 dark:border-white/10 dark:text-white/60"
    >
      <span class="truncate">{{ filename || "snippet" }}</span>
      <div class="flex shrink-0 items-center gap-3">
        <button
          type="button"
          class="inline-grid min-h-11 min-w-11 place-items-center rounded-sm text-gray-600 transition-colors hover:text-gray-950 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-50 dark:text-white/60 dark:hover:text-white dark:focus-visible:outline-sky-300"
          :aria-label="copied ? 'Code copied' : 'Copy code'"
          @click="copy()"
        >
          {{ copied ? "Copied" : "Copy" }}
        </button>
        <span v-if="language && language !== 'text'" class="text-gray-500 uppercase dark:text-white/40">
          {{ language }}
        </span>
      </div>
    </div>
    <slot />
  </div>
</template>
