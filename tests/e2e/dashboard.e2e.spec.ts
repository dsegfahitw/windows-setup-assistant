import { expect, test } from "@playwright/test";
import { launchWindowsSetupAssistant } from "./helpers/electronApp";

test.describe("Windows Setup Assistant Electron smoke", () => {
  test("launches, exposes preload API, and renders the dashboard", async () => {
    const { app, page } = await launchWindowsSetupAssistant();

    try {
      await expect(page.getByText("First-time Windows setup")).toBeVisible();
      await expect(page.getByRole("button", { name: /live/i })).toBeVisible();
      await expect(page.getByRole("button", { name: /refresh/i })).toHaveCount(0);

      const bridgeType = await page.evaluate(() => typeof window.windowsAssistant);
      expect(bridgeType).toBe("object");

      const hardware = await page.evaluate(() => {
        if (!window.windowsAssistant) {
          throw new Error("Preload API is not available.");
        }

        return window.windowsAssistant.getHardwareSnapshot().then((snapshot) => ({
          cpuName: snapshot.cpu.name,
          storageCount: snapshot.storage.length,
          gpuCount: snapshot.gpu?.all.length ?? 0,
        }));
      });
      expect(hardware.cpuName.length).toBeGreaterThan(0);
      expect(hardware.storageCount).toBeGreaterThan(0);

      await expect(page.getByText(hardware.cpuName, { exact: false })).toBeVisible({ timeout: 30_000 });
      await expect(page.getByRole("heading", { name: "Storage" }).first()).toBeVisible();

      await page.getByRole("button", { name: /live/i }).click();
      await expect(page.getByRole("button", { name: /paused/i })).toBeVisible();
      await expect(page.getByRole("button", { name: /refresh/i })).toBeVisible();

      if (hardware.gpuCount > 1) {
        await expect(page.getByRole("button", { name: "GPU 1" })).toBeVisible();
        await page.getByRole("button", { name: "GPU 1" }).click();
      }

      await expect(page.getByText("System Report")).toBeVisible();
      await expect(page.getByRole("button", { name: /export txt/i })).toBeVisible();
      await expect(page.getByRole("button", { name: /export json/i })).toBeVisible();
    } finally {
      await app.close();
    }
  });
});
