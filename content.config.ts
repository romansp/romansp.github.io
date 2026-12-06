import { defineCollection, defineContentConfig } from "@nuxt/content";
import { defineSitemapSchema } from "@nuxtjs/sitemap/content/valibot";
import { defineOgImageSchema } from "nuxt-og-image/content/valibot";
import { object, optional, string } from "valibot";

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      source: "blog/**/*.md",
      type: "page",
      schema: object({
        date: string(),
        updatedAt: optional(string()),
        ogImage: defineOgImageSchema(),
        sitemap: defineSitemapSchema(),
      }),
    }),
    content: defineCollection({
      source: "**",
      type: "page",
    }),
  },
});
