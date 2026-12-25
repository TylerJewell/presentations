import { defineConfig, devices } from "@playwright/test";
// Runs the migration mock specs against a dev server already serving on 3011.
export default defineConfig({
  testDir: ".",
  testMatch: /zz.*\.spec\.ts/,
  reporter: "list",
  workers: 1,
  use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:3011", headless: true },
});
