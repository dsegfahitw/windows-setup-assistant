import { describe, expect, it } from "vitest";
import { createSetupChecklist, normalizeDiskSpace, summarizeStatus } from "@/services/diagnosticsService";
import type { WindowsStatusSnapshot } from "@/types/system";

describe("diagnosticsService", () => {
  it("marks disks with less than 10 percent free space as critical", () => {
    expect(normalizeDiskSpace({ freeBytes: 8, totalBytes: 100 })).toBe("critical");
  });

  it("marks disks with less than 20 percent free space as warning", () => {
    expect(normalizeDiskSpace({ freeBytes: 19, totalBytes: 100 })).toBe("warning");
  });

  it("summarizes mixed checks by the highest severity", () => {
    const snapshot: WindowsStatusSnapshot = {
      generatedAt: "2026-05-19T10:00:00.000Z",
      checks: [
        { id: "internet", label: "Internet", status: "good", detail: "Connected" },
        { id: "pendingRestart", label: "Pending restart", status: "warning", detail: "Restart recommended" },
        { id: "diskSpace", label: "Disk space", status: "critical", detail: "Low disk space" },
      ],
    };

    expect(summarizeStatus(snapshot)).toBe("critical");
  });

  it("derives setup checklist items from Windows diagnostics", () => {
    const snapshot: WindowsStatusSnapshot = {
      generatedAt: "2026-05-19T10:00:00.000Z",
      checks: [
        { id: "windowsUpdate", label: "Windows Update", status: "good", detail: "Up to date" },
        { id: "defender", label: "Windows Defender", status: "warning", detail: "Attention needed" },
        { id: "drivers", label: "Drivers", status: "good", detail: "No missing devices detected" },
      ],
    };

    const checklist = createSetupChecklist(snapshot);

    expect(checklist).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: "windows-updated", status: "complete" }),
        expect.objectContaining({ id: "antivirus-enabled", status: "needs-attention" }),
        expect.objectContaining({ id: "gpu-drivers", status: "complete" }),
      ]),
    );
  });
});
