import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/browser",
  use: {
    baseURL,
    browserName: "chromium",
  },
  webServer: {
    // Serve the exact Pages artifact, not Nuxt's dev server.
    command: "python3 -m http.server 4173 --bind 127.0.0.1 --directory .output/public",
    url: baseURL,
    reuseExistingServer: false,
  },
});
