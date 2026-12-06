<script setup lang="ts">
import { NuxtLink } from "#components";
import { queryCollection, useAsyncData, useHead, useRoute, useSeoMeta } from "#imports";
import BlogTimestamp from "../../components/BlogTimestamp.vue";
import { BLOG_DESCRIPTION, SITE_NAME } from "../../constants";

useHead({
  title: "Blog",
});

useSeoMeta({
  ogTitle: `Blog - ${SITE_NAME}`,
  ogDescription: BLOG_DESCRIPTION,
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
          <div>
            <BlogTimestamp :date="article.date" />
          </div>
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>
