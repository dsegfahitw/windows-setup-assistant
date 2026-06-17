import { describe, expect, it } from "vitest";
import { buildJsonReport, buildTextReport } from "@/services/reportService";
import { hardwareSnapshotFixture, windowsStatusFixture } from "../fixtures/system";

describe("reportService", () => {
  it("builds a readable text report with the important system fields", () => {
    const report = buildTextReport({ hardware: hardwareSnapshotFixture, windows: windowsStatusFixture });

    expect(report).toContain("Windows Setup Assistant - System Report");
    expect(report).toContain("AMD Ryzen 7");
    expect(report).toContain("Cores: 8 / Threads: 16");
    expect(report).toContain("Current Clock: 4100 MHz");
    expect(report).toContain("Driver: 551.86");
    expect(report).toContain("Microsoft Windows 11 Pro");
    expect(report).toContain("Internet: Good");
  });

  it("builds valid JSON report output with metadata", () => {
    const report = JSON.parse(buildJsonReport({ hardware: hardwareSnapshotFixture, windows: windowsStatusFixture }));

    expect(report.reportMetadata).toBeDefined();
    expect(report.reportMetadata.applicationVersion).toBe("0.1.0");
    expect(report.hardware.cpu.name).toBe("AMD Ryzen 7");
    expect(report.windows.checks[0].status).toBe("good");
  });

  it("builds partial reports when system data is unavailable", () => {
    const report = buildTextReport({ hardware: null, windows: null });
    const json = JSON.parse(buildJsonReport({ hardware: null, windows: null }));

    expect(report).toContain("CPU: Unavailable");
    expect(report).toContain("WINDOWS STATUS CHECKS");
    expect(json.hardware.cpu.name).toBe("Unavailable");
    expect(json.windows.checks).toEqual([]);
  });
});
