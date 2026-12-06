<script setup lang="ts">
import { BLOG_DESCRIPTION, SITE_NAME } from "../../constants";

useHead({
  title: "Blog",
});

useSeoMeta({
  ogTitle: `Blog - ${SITE_NAME}`,
  ogDescription: BLOG_DESCRIPTION,
});

useSeoMeta({
  ogTitle: "Blog - Raman Paulau",
  ogDescription: "Articles by Raman Paulau on Vue.js, TypeScript, and web development.",
});

const route = useRoute();
const { data: articles } = await useAsyncData(route.path, () => queryCollection("blog")
  .select("id", "path", "title", "date")
  .order("date", "DESC")
  .all());
</script>

<template>
  <main>
    <h1 class="mb-6 text-3xl">
      Blog
    </h1>
    <ul class="space-y-4">
      <li
        v-for="article in articles"
        :key="article.id"
      >
        <NuxtLink :to="article.path">
          <h2 class="text-xl underline">
            {{ article.title }}
          </h2>
          <NuxtTime
            class="text-xs opacity-70"
            :datetime="article.date" year="numeric"
            month="long"
            day="numeric"
          />
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>
