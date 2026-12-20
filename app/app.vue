<script setup lang="ts">
import { computed } from "vue";
import { NuxtLink, NuxtPage } from "#components";
import { defineOgImage, useHead, useRoute, useSeoMeta } from "#imports";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./constants";

const route = useRoute();
const headerLinkClass = "underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:focus-visible:outline-sky-300";

useHead({
  titleTemplate: titleChunk => {
    if (titleChunk === SITE_NAME) {
      return titleChunk;
    }
    return titleChunk
      ? `${titleChunk} - ${SITE_NAME}`
      : SITE_NAME;
  },
  htmlAttrs: {
    lang: "en",
    class: "dark dark:bg-gray-900",
  },
  link: [
    { rel: "icon", type: "image/png", href: "/favicon.png" },
    {
      rel: "canonical",
      href: computed(() => `${SITE_URL}${route.path.endsWith("/")
        ? route.path
        : `${route.path}/`}`),
    },
  ],
  meta: [
    { name: "description", content: SITE_DESCRIPTION },
  ],
});

useSeoMeta({
  ogTitle: SITE_NAME,
  ogDescription: SITE_DESCRIPTION,
  twitterCard: "summary_large_image",
});

defineOgImage("SimpleBlog.takumi", {
  title: SITE_NAME,
});
</script>

<template>
  <div class="mx-auto min-h-screen max-w-2xl text-gray-900 antialiased sm:px-6 dark:bg-gray-900 dark:text-slate-300">
    <header class="mx-auto flex justify-center p-4">
      <nav class="flex flex-1 justify-between gap-4">
        <ul class="flex gap-2">
          <li>
            <NuxtLink :class="headerLinkClass" to="/">
              Home
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :class="headerLinkClass" to="/blog">
              Blog
            </NuxtLink>
          </li>
        </ul>
        <ul class="ml-auto flex flex-wrap justify-end gap-2">
          <li>
            <NuxtLink
              :class="headerLinkClass"
              to="https://github.com/romansp"
              no-rel
            >
              GitHub
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :class="headerLinkClass"
              to="https://bsky.app/profile/paulau.dev"
              no-rel
            >
              Bluesky
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :class="headerLinkClass"
              to="https://x.com/raman_paulau"
              no-rel
            >
              X
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :class="headerLinkClass"
              to="/rss.xml"
              trailing-slash="remove"
              type="application/rss+xml"
              aria-label="Subscribe via RSS"
              external
            >
              RSS
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>
    <div class="mx-auto flex justify-center p-4 lg:py-10">
      <NuxtPage class="min-w-0" />
    </div>
  </div>
</template>
