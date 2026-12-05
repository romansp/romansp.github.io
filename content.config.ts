import { defineCollection, defineContentConfig } from "@nuxt/content";
import { defineSitemapSchema } from "@nuxtjs/sitemap/content";
import { defineOgImageSchema } from "nuxt-og-image/content";
import { z } from "zod";

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      source: "blog/**/*.md",
      type: "page",
      schema: z.object({
        date: z.string(),
        updatedAt: z.string().optional(),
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
