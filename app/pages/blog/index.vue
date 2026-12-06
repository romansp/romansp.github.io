<script setup lang="ts">
useHead({
  title: "Blog",
});

const route = useRoute();
const { data: articles } = await useAsyncData(route.path, () => queryCollection("blog").order("date", "DESC").all());
</script>

<template>
  <main>
    <ul class="space-y-4">
      <li
        v-for="article in articles"
        :key="article.id"
      >
        <NuxtLink :to="article.path">
          <h2 class="text-xl underline">
            {{ article.title }}
          </h2>
          <BlogTimestamp :date="article.date" />
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>
