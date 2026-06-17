import { execFile } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";
import { launchWindowsSetupAssistant } from "../e2e/helpers/electronApp";

const execFileAsync = promisify(execFile);
const reportPath = path.resolve(".artifacts/performance/startup-report.json");

async function readProcessWorkingSetMb(pid: number | undefined): Promise<number | null> {
  if (!pid || process.platform !== "win32") {
    return null;
  }

  const { stdout } = await execFileAsync("powershell.exe", [
    "-NoProfile",
    "-Command",
    `(Get-Process -Id ${pid}).WorkingSet64`,
  ]);
  const bytes = Number(stdout.trim());

  return Number.isFinite(bytes) ? Math.round(bytes / 1024 / 1024) : null;
}

test("starts quickly and records baseline runtime metrics", async () => {
  const startedAt = performance.now();
  const { app, page } = await launchWindowsSetupAssistant();

  try {
    await page.getByRole("heading", { name: "Windows Setup Assistant" }).waitFor();
    const startupMs = Math.round(performance.now() - startedAt);
    const memoryMb = await readProcessWorkingSetMb(app.process()?.pid);

    await page.getByRole("button", { name: /live/i }).click();
    await expect(page.getByRole("button", { name: /paused/i })).toBeVisible();
    await page.getByRole("button", { name: /refresh/i }).click();
    await page.getByRole("button", { name: /paused/i }).click();
    await expect(page.getByRole("button", { name: /live/i })).toBeVisible();

    const report = {
      generatedAt: new Date().toISOString(),
      startupMs,
      memoryMb,
      thresholds: {
        startupMs: 30_000,
        memoryMb: 500,
      },
    };

    await mkdir(path.dirname(reportPath), { recursive: true });
    await writeFile(reportPath, JSON.stringify(report, null, 2), "utf8");

    expect(startupMs).toBeLessThan(report.thresholds.startupMs);
    if (memoryMb !== null) {
      expect(memoryMb).toBeLessThan(report.thresholds.memoryMb);
    }
  } finally {
    await app.close();
  }
});
