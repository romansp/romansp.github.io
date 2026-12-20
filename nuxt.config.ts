import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  imports: {
    autoImport: false,
  },

  components: {
    global: true,
    dirs: ["~/components"],
  },

  modules: [
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
    "@nuxt/content",
    "@nuxtjs/mdc",
    "nuxt-og-image",
    "nuxt-seo-utils",
  ],

  css: ["~/style.css"],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  typescript: {
    typeCheck: true,
    tsConfig: {
      include: ["../content.config.ts"],
    },
  },

  site: {
    url: "https://paulau.dev",
    name: "Raman Paulau",
    trailingSlash: true,
  },

  nitro: {
    prerender: {
      // Both spellings write to blog/index.html. Only render the canonical one.
      routes: ["/blog/"],
      ignore: [/^\/blog$/],
    },
  },
  routeRules: {
    "/rss.xml": { prerender: true },
  },

  seo: {
    automaticTwitterTags: false,
  },

  sitemap: {
    zeroRuntime: true,
  },

  ogImage: {
    zeroRuntime: true,
    compatibility: {
      runtime: {
        browser: false,
        resvg: "node",
        satori: "node",
        takumi: "node",
      },
    },
  },

  content: {
    experimental: {
      sqliteConnector: "native",
    },
    build: {
      markdown: {
        highlight: {
          theme: {
            default: "github-dark-dimmed",
            dark: "github-dark-dimmed",
            light: "github-light-high-contrast",
          },
        },
      },
    },
  },

  compatibilityDate: "2025-05-27",

  experimental: {
    defaults: {
      nuxtLink: {
        trailingSlash: "append",
      },
    },
  },
});
