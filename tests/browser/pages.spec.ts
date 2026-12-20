import { expect, test } from "@playwright/test";

test("read a blog post from the built Pages artifact", async ({ baseURL, page }) => {
  if (!baseURL) {
    throw new Error("A local Pages base URL is required");
  }
  const assetTypes = new Set(["script", "stylesheet"]);
  const loadedAssets = new Set<string>();
  const errors: string[] = [];
  const origin = new URL(baseURL).origin;

  function isLocalAsset(url: string, type: string) {
    return new URL(url).origin === origin && assetTypes.has(type);
  }

  page.on("pageerror", error => errors.push(error.message));
  page.on("requestfailed", request => {
    if (isLocalAsset(request.url(), request.resourceType())) {
      errors.push(`${request.failure()?.errorText}: ${request.url()}`);
    }
  });
  page.on("response", response => {
    const type = response.request().resourceType();
    if (!isLocalAsset(response.url(), type)) {
      return;
    }
    if (response.status() >= 400) {
      errors.push(`HTTP ${response.status()}: ${response.url()}`);
    }
    else if (response.ok()) {
      loadedAssets.add(type);
    }
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Raman Paulau", exact: true })).toBeVisible();
  await page.getByRole("navigation").getByRole("link", { name: "Blog", exact: true }).click();
  await expect(page).toHaveURL(/\/blog\/$/);

  const title = "Handle version skew after new deployment with Vite and Vue Router";
  await page.getByRole("main").getByRole("link", {
    name: new RegExp(title),
  }).click();
  await expect(page).toHaveURL(/\/blog\/handle-version-skew-after-new-deployment-with-vite-and-vue-router\/$/);
  const article = page.getByRole("article");
  await expect(article.getByRole("heading", { name: title, level: 1, exact: true })).toBeVisible();
  await expect(article.getByRole("heading", { name: "Frontend version skew from Vue Router code split" })).toBeVisible();

  expect(errors, "Browser exceptions or failed first-party JS/CSS requests").toEqual([]);
  expect([...loadedAssets], "First-party JS and CSS were loaded").toEqual(expect.arrayContaining([...assetTypes]));
});

test("the document surface follows a color scheme override without reloading", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  const root = page.locator("html");
  const body = page.locator("body");
  const background = async () => root.evaluate(element => getComputedStyle(element).backgroundColor);

  await expect(root).toHaveCSS("color-scheme", /^(?:light only|only light)$/);
  const light = await background();
  expect(light).not.toBe("rgb(255, 255, 255)");
  await expect(body).toHaveCSS("background-color", light);

  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveCSS("color-scheme", /^(?:dark only|only dark)$/);
  const dark = await background();
  expect(dark).not.toBe(light);
  await expect(body).toHaveCSS("background-color", dark);

  await page.emulateMedia({ colorScheme: "light" });
  await expect(root).toHaveCSS("color-scheme", /^(?:light only|only light)$/);
  await expect(root).toHaveCSS("background-color", light);
  await expect(body).toHaveCSS("background-color", light);
});
