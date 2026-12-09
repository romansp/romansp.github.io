<script setup lang="ts">
import { useClipboard } from "@vueuse/core";
import { nextTick, onMounted, ref, watch } from "vue";

const props = defineProps<{
  code?: string;
  language?: string | null;
  filename?: string | null;
  highlights?: number[];
  meta?: string | null;
  class?: string | null;
}>();

const { copy, copied, isSupported } = useClipboard({
  source: () => props.code ?? "",
});

const codeBlock = ref<HTMLElement>();

async function updateHighlightedLines() {
  await nextTick();

  codeBlock.value?.querySelectorAll<HTMLElement>("[line]").forEach(line => {
    line.classList.toggle(
      "code-block-line-highlighted",
      props.highlights?.includes(Number(line.getAttribute("line"))) ?? false,
    );
  });
}

watch(() => props.highlights, updateHighlightedLines, { deep: true });
onMounted(updateHighlightedLines);
</script>

<template>
  <div ref="codeBlock" class="my-7 overflow-hidden rounded-xl border border-gray-900/15 bg-white dark:border-white/15 dark:bg-gray-950 [&_pre]:m-0! [&_pre]:p-0 [&_pre>code]:block [&_pre>code]:px-4 [&_pre>code]:py-3">
    <div
      class="flex min-h-9 items-center justify-between gap-4 border-b border-gray-900/10 px-3.5 py-2 font-mono text-[0.6875rem] leading-none tracking-[0.02em] text-gray-600 dark:border-white/10 dark:text-white/60"
    >
      <span class="truncate">{{ filename || "snippet" }}</span>
      <div class="flex shrink-0 items-center gap-3">
        <button
          type="button"
          class="text-gray-500 transition-colors hover:text-gray-950 disabled:cursor-not-allowed disabled:opacity-50 dark:text-white/40 dark:hover:text-white"
          :disabled="!isSupported"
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
