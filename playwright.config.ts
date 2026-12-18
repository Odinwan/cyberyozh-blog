import { defineConfig, devices } from "@playwright/test";
import { API_ORIGIN, API_PORT, APP_ORIGIN, APP_PORT } from "./e2e/servers";

const reuseExistingServer = !process.env.CI;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: APP_ORIGIN, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // In this order: the build prerenders pages from the mock API.
  // Variables go through `env`: `PORT=… cmd` fails on Windows.
  webServer: [
    {
      command: "node e2e/mockApi.mjs",
      env: { MOCK_API_PORT: String(API_PORT) },
      url: `${API_ORIGIN}/posts/1`,
      reuseExistingServer,
    },
    {
      // Overwrites .next: run `npm run build` afterwards for live data.
      command: "npm run build && npm start -- -H 127.0.0.1",
      env: { PORT: String(APP_PORT), NEXT_PUBLIC_API_URL: API_ORIGIN },
      url: APP_ORIGIN,
      reuseExistingServer,
      timeout: 240_000,
    },
  ],
});
