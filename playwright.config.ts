import { defineConfig, devices } from "@playwright/test";

import { TURNSTILE_TEST_SECRET_KEY, TURNSTILE_TEST_SITE_KEY } from "./src/lib/security/turnstile";

const PORT = 3100;
// Set E2E_BASE_URL to test another server, e.g. the Cloudflare preview
// (`npm run preview` → http://localhost:8787). Otherwise `next start` is used.
const externalBaseUrl = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: externalBaseUrl ?? `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // Runs against a production build (`npm run build` first).
  ...(externalBaseUrl
    ? {}
    : {
        webServer: {
          command: `npx next start --port ${PORT}`,
          url: `http://localhost:${PORT}`,
          reuseExistingServer: !process.env.CI,
          timeout: 120_000,
          // Forms run for real but never deliver e-mail. Turnstile uses
          // Cloudflare's public test keys (always pass).
          env: {
            MAIL_TRANSPORT: "log",
            TURNSTILE_SITE_KEY: TURNSTILE_TEST_SITE_KEY,
            TURNSTILE_SECRET_KEY: TURNSTILE_TEST_SECRET_KEY,
          },
        },
      }),
});
