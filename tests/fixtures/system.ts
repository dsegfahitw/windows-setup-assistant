import type { HardwareSnapshot, WindowsStatusSnapshot } from "@/types/system";

export const hardwareSnapshotFixture: HardwareSnapshot = {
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
    temperatureCelsius: 63,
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
        driverVersion: "551.86",
      },
      {
        id: "gpu-1",
        name: "AMD Radeon",
        vendor: "AMD",
        usagePercent: 12,
      },
    ],
  },
  memory: { totalBytes: 32_000_000_000, usedBytes: 12_000_000_000 },
  storage: [{ name: "System", mount: "C:", totalBytes: 1_000_000_000_000, freeBytes: 400_000_000_000 }],
  motherboard: { manufacturer: "ASUS", model: "Prime" },
  bios: { vendor: "American Megatrends", version: "1.2.3" },
  os: { distro: "Microsoft Windows 11 Pro", release: "10.0.26100", arch: "x64" },
  uptimeSeconds: 3600,
  battery: null,
};

export const windowsStatusFixture: WindowsStatusSnapshot = {
  generatedAt: "2026-05-19T10:00:00.000Z",
  checks: [{ id: "internet", label: "Internet", status: "good", detail: "Connected" }],
};
