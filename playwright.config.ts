import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: process.env.TEST_URL ?? "http://localhost:5178",
    channel:
      process.env.CHROME_CHANNEL ??
      (existsSync("/Applications/Google Chrome.app") ? "chrome" : undefined),
  },
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: "npm run dev -- --port 5178 --strictPort",
        url: "http://localhost:5178",
        reuseExistingServer: true,
      },
});
