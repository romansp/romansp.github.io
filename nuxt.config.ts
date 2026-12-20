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
      include: [
        "../content.config.ts",
        "../lint-staged.config.ts",
        "../playwright.config.ts",
        "../tests/browser/**/*.ts",
      ],
    },
  },

  site: {
    url: "https://paulau.dev",
    name: "Raman Paulau",
    trailingSlash: true,
  },

  hooks: {
    "pages:extend": pages => {
      const pending = [...pages];
      for (const page of pending) {
        // Match NuxtLink's slash policy for concrete page routes, not router patterns.
        if (page.path && !page.path.includes(":") && !page.path.endsWith("/")) {
          page.path += "/";
        }
        if (page.children) {
          pending.push(...page.children);
        }
      }
    },
  },

  nitro: {
    hooks: {
      "prerender:done": ({ prerenderedRoutes }) => {
        const routesByFile = new Map<string, string>();
        for (const { route, fileName } of prerenderedRoutes) {
          if (!fileName) {
            continue;
          }
          const previous = routesByFile.get(fileName);
          if (previous !== undefined) {
            const routes = [previous, route].sort().join(" and ");
            throw new Error(`Prerender output collision: ${routes} both write to ${fileName}`);
          }
          routesByFile.set(fileName, route);
        }
      },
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
