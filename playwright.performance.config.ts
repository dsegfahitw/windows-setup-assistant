import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/performance",
  timeout: 60_000,
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: "list",
});
