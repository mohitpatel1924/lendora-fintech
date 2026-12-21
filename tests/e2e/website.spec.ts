import { test, expect } from "@playwright/test";

const publicPages = [
  "/",
  "/loans",
  "/eligibility",
  "/about",
  "/faq",
  "/contact",
  "/apply",
  "/privacy",
  "/terms",
];

for (const route of publicPages) {
  test(`${route} loads successfully`, async ({ page }) => {
    const response = await page.goto(route);

    expect(response?.status()).toBe(200);

    await expect(page.locator("main")).toBeVisible();
    await expect(page).toHaveTitle(/Lendora/i);
    await expect(page.locator('link[rel="canonical"]')).toHaveJSProperty(
      "href", new URL(route, page.url()).href
    );
    expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("homepage displays primary heading", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("h1")).toBeVisible();
});

test("booking form displays first step", async ({ page }) => {
  await page.goto("/apply");

  await expect(
    page.getByRole("button", { name: "Continue", exact: true })
  ).toBeVisible();
});

test("empty booking form prevents navigation", async ({ page }) => {
  await page.goto("/apply");

  await page
    .getByRole("button", { name: "Continue", exact: true })
    .click();

  await expect(
    page.locator('[aria-invalid="true"]').first()
  ).toBeVisible();
});

test("sitemap is available", async ({ request }) => {
  const response = await request.get("/sitemap.xml");

  expect(response.ok()).toBe(true);
  const sitemap = await response.text();
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => new URL(url).href);
  expect(urls.sort()).toEqual(publicPages.slice(0, 7).map(
    (route) => new URL(route, response.url()).href
  ).sort());
});

test("robots.txt is available", async ({ request }) => {
  const response = await request.get("/robots.txt");

  expect(response.ok()).toBe(true);
  const robots = await response.text();
  expect(robots).toContain("Disallow: /api/");
  expect(robots).toContain("Sitemap: " + new URL("/sitemap.xml", response.url()).href);
});

test("invalid booking request is rejected", async ({ request }) => {
  const response = await request.post("/api/bookings", {
    data: {},
  });

  expect(response.status()).toBe(400);

  const body = await response.json();

  expect(body.success).toBe(false);
});

test("unsupported content type is rejected", async ({ request }) => {
  const response = await request.post("/api/bookings", {
    headers: {
      "Content-Type": "text/plain",
    },
    data: "invalid request",
  });

  expect(response.status()).toBe(415);
});

test("malformed JSON is rejected", async ({ request }) => {
  const response = await request.post("/api/bookings", {
    headers: {
      "Content-Type": "application/json",
    },
    data: '{"fullName":',
  });

  expect(response.status()).toBe(400);
});

test("homepage has no horizontal overflow", async ({ page }) => {
  await page.goto("/");

  const hasOverflow = await page.evaluate(() => {
    return (
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth
    );
  });

  expect(hasOverflow).toBe(false);
});

test("booking page has no horizontal overflow", async ({ page }) => {
  await page.goto("/apply");

  const hasOverflow = await page.evaluate(() => {
    return (
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth
    );
  });

  expect(hasOverflow).toBe(false);
});

test("theme toggle switches appearance", async ({ page }) => {
  await page.goto("/");

  const html = page.locator("html");

  await expect(html).toHaveClass(/dark|light/);

  const initiallyDark = await html.evaluate((element) =>
    element.classList.contains("dark")
  );

  await page
    .getByRole("button", { name: "Toggle light and dark mode" })
    .click();

  if (initiallyDark) {
    await expect(html).not.toHaveClass(/\bdark\b/);
  } else {
    await expect(html).toHaveClass(/\bdark\b/);
  }
});

test("keyboard users can skip navigation", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("API errors are uncached and do not echo submitted fields", async ({ request }) => {
  const response = await request.post("/api/bookings", {
    data: { fullName: "Fictional Example", unexpected: true },
  });
  expect(response.status()).toBe(400);
  expect(response.headers()["cache-control"]).toContain("no-store");
  expect(await response.text()).not.toContain("Fictional Example");
});

test("calculator renders the chart and responds to keyboard input", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".recharts-sector").first()).toBeVisible();
  const output = page.locator('output[for="loan-amount"]');
  const previous = await output.innerText();
  await page.locator("#loan-amount").press("ArrowRight");
  await expect(output).not.toHaveText(previous);
});
