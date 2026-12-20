import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";

const [out, base, head, before, after, ...routes] = process.argv.slice(2);
if (!out || !base || !head || !before || !after) {
  throw new Error("Expected an output directory, two revisions, and two server origins");
}

const viewports = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 800 },
};
const ready = process.env.PROOF_READY_SELECTOR || "h1";
const contextOptions = {
  colorScheme: "dark",
  deviceScaleFactor: 1,
  locale: "en-US",
  reducedMotion: "reduce",
  timezoneId: "UTC",
} as const;
const browser = await chromium.launch({
  executablePath: process.env.PROOF_CHROMIUM || undefined,
});
const screenshots = [];

try {
  for (const [device, viewport] of Object.entries(viewports)) {
    for (const [side, origin] of Object.entries({ before, after })) {
      const context = await browser.newContext({ ...contextOptions, viewport });
      try {
        for (const [index, route] of routes.entries()) {
          const url = new URL(route, origin);
          if (!route.startsWith("/") || url.origin !== origin) {
            throw new Error(`Expected a local route, got ${route}`);
          }
          const page = await context.newPage();
          try {
            const response = await page.goto(url.href, { waitUntil: "load" });
            if (!response?.ok() || new URL(page.url()).origin !== origin) {
              throw new Error(`${side} ${route}: unexpected status or redirect (${response?.status()})`);
            }
            await page.locator(ready).first().waitFor({ state: "visible" });
            await page.evaluate(() => document.fonts.ready);
            const file = `${String(index + 1).padStart(2, "0")}-${device}-${side}.png`;
            await page.screenshot({ path: join(out, file), animations: "disabled" });
            screenshots.push({ route, device, side, file });
          }
          finally {
            await page.close();
          }
        }
      }
      finally {
        await context.close();
      }
    }
  }
  await writeFile(join(out, "manifest.json"), `${JSON.stringify({
    base,
    head,
    browser: `Chromium ${browser.version()}`,
    viewports,
    settings: contextOptions,
    screenshots,
  }, null, 2)}\n`);
  console.log(`Saved ${screenshots.length} screenshots and manifest: ${out}`);
}
finally {
  await browser.close();
}
