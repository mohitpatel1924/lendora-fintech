import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: [["html", { open: "never" }]],

  use: {
    baseURL: "http://127.0.0.1:3317",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },

  projects: [
    {
      name: "Desktop Chrome",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "Mobile Chrome",
      use: {
        ...devices["Pixel 7"],
      },
    },
  ],

  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3317",
    env: {
      DATABASE_URL: "",
      LENDORA_TEST_SERVER: "1",
      RESEND_API_KEY: "",
      EMAIL_FROM: "",
      UPSTASH_REDIS_REST_TOKEN: "",
      UPSTASH_REDIS_REST_URL: "",
      NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3317",
    },
    url: "http://127.0.0.1:3317",
    reuseExistingServer: false,
    timeout: 120000,
  },
});