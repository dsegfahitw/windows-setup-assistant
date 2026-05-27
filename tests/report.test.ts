import { describe, expect, it } from "vitest";
import { buildJsonReport, buildTextReport } from "@/services/reportService";
import type { HardwareSnapshot, WindowsStatusSnapshot } from "@/types/system";

const hardware: HardwareSnapshot = {
  generatedAt: "2026-05-19T10:00:00.000Z",
  cpu: {
    name: "AMD Ryzen 7",
    cores: 8,
    threads: 16,
    baseClockMHz: 3200,
    boostClockMHz: 4600,
    currentFrequencyMHz: 4100,
    virtualization: true,
    socket: "AM4",
    usagePercent: 24,
    temperatureCelsius: 63
  },
  gpu: {
    selectedId: "gpu-0",
    all: [
      {
        id: "gpu-0",
        name: "NVIDIA RTX",
        vendor: "NVIDIA",
        vramBytes: 8_000_000_000,
        vramUsedBytes: 2_000_000_000,
        usagePercent: 41,
        driverVersion: "551.86"
      }
    ]
  },
  memory: { totalBytes: 32_000_000_000, usedBytes: 12_000_000_000 },
  storage: [{ name: "System", mount: "C:", totalBytes: 1_000_000_000_000, freeBytes: 400_000_000_000 }],
  motherboard: { manufacturer: "ASUS", model: "Prime" },
  bios: { vendor: "American Megatrends", version: "1.2.3" },
  os: { distro: "Microsoft Windows 11 Pro", release: "10.0.26100", arch: "x64" },
  uptimeSeconds: 3600,
  battery: null
};

const windows: WindowsStatusSnapshot = {
  generatedAt: "2026-05-19T10:00:00.000Z",
  checks: [{ id: "internet", label: "Internet", status: "good", detail: "Connected" }]
};

describe("reportService", () => {
  it("builds a readable text report with the important system fields", () => {
    const report = buildTextReport({ hardware, windows });

    expect(report).toContain("Windows Setup Assistant - System Report");
    expect(report).toContain("AMD Ryzen 7");
    expect(report).toContain("Cores: 8 / Threads: 16");
    expect(report).toContain("Current Clock: 4100 MHz");
    expect(report).toContain("Driver: 551.86");
    expect(report).toContain("Microsoft Windows 11 Pro");
    expect(report).toContain("Internet: Good");
  });

  it("builds valid JSON report output with metadata", () => {
    const report = JSON.parse(buildJsonReport({ hardware, windows }));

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
