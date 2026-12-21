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
  expect(await response.text()).toContain("<urlset");
});

test("robots.txt is available", async ({ request }) => {
  const response = await request.get("/robots.txt");

  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain("Sitemap:");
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