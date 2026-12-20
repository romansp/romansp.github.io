<script setup lang="ts">
import { computed } from "vue";
import { ContentRenderer, NuxtLink } from "#components";
import { defineOgImage, queryCollection, useAsyncData, useHead, useRoute, useSeoMeta } from "#imports";
import BlogTimestamp from "../../components/BlogTimestamp.vue";

const route = useRoute();
const { data: page } = await useAsyncData(route.path, () => queryCollection("blog").path(route.path).first());

function toDate(date: string | undefined) {
  if (!date) {
    return;
  }
  return new Date(date).toISOString();
}

useHead({
  title: computed(() => page.value?.title),
});

useSeoMeta({
  description: computed(() => page.value?.description),
  ogTitle: computed(() => page.value?.title),
  ogDescription: computed(() => page.value?.description),
  twitterTitle: computed(() => page.value?.title),
  twitterDescription: computed(() => page.value?.description),
  articlePublishedTime: computed(() => toDate(page.value?.date)),
  articleModifiedTime: computed(() => toDate(page.value?.updatedAt ?? page.value?.date)),
});

if (page.value) {
  defineOgImage("SimpleBlog.takumi", {
    title: page.value.title,
    description: page.value.description,
  });
}
</script>

<template>
  <main>
    <article
      v-if="page"
      class="prose dark:prose-invert"
    >
      <h1 class="mb-0 text-balance">
        {{ page.title }}
      </h1>
      <div>
        <BlogTimestamp :date="page.date" :updated-at="page.updatedAt" />
      </div>
      <ContentRenderer v-if="page" :value="page" />
      <a :href="`https://github.com/romansp/romansp.github.io/blob/main/content${page.path}/index.md`">Suggest edit to this page</a>
    </article>
    <div
      v-else
      class="prose dark:prose-invert"
    >
      <h1>404</h1>
      <p>
        Page Not Found
      </p>
      <NuxtLink class="underline" to="/">
        Home
      </NuxtLink>
    </div>
  </main>
</template>
