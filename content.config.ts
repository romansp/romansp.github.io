/* eslint-disable ts/no-unsafe-assignment, ts/no-unsafe-call, ts/no-unsafe-member-access */
import { defineCollection, defineContentConfig } from "@nuxt/content";
import { defineSitemapSchema } from "@nuxtjs/sitemap/content/valibot";
import { defineOgImageSchema } from "nuxt-og-image/content/valibot";
import * as v from "valibot";

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      source: "blog/**/*.md",
      type: "page",
      schema: v.object({
        date: v.string(),
        updatedAt: v.optional(v.string()),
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
