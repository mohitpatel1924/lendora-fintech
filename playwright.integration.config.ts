import { defineConfig } from "@playwright/test";
import browser from "./playwright.config";

const database = process.env.TEST_DATABASE_URL;
if (!database || new URL(database).hostname !== "127.0.0.1") {
  throw new Error("Set TEST_DATABASE_URL to an isolated PostgreSQL database on 127.0.0.1");
}

const server = browser.webServer;
if (!server || Array.isArray(server)) throw new Error("Expected a single test server");

export default defineConfig({
  testDir: "./tests/integration",
  testMatch: "idempotency.mjs",
  reporter: "list",
  webServer: {
    ...server,
    env: { ...server.env, DATABASE_URL: database },
  },
});
