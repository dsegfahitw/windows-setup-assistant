import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Electron security posture", () => {
  const mainSource = readFileSync("electron/main/index.ts", "utf8");

  it("keeps renderer isolation and disables Node integration", () => {
    expect(mainSource).toContain("contextIsolation: true");
    expect(mainSource).toContain("nodeIntegration: false");
    expect(mainSource).toContain("sandbox: true");
    expect(mainSource).toContain("allowRunningInsecureContent: false");
  });

  it("denies new renderer windows and validates IPC inputs", () => {
    expect(mainSource).toContain('return { action: "deny" }');
    expect(mainSource).toContain("isQuickActionId");
    expect(mainSource).toContain("isReportFormat");
  });
});
