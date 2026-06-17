import { formatBytes, formatPercent, formatTemperature, formatUptime, titleCaseStatus } from "../utils/format.js";
import type { HardwareSnapshot, SystemReportPayload, WindowsStatusSnapshot } from "../types/system.js";

function unavailableHardware(): HardwareSnapshot {
  return {
    generatedAt: new Date().toISOString(),
    cpu: { name: "Unavailable", usagePercent: null, temperatureCelsius: null },
    gpu: null,
    memory: { totalBytes: 0, usedBytes: 0 },
    storage: [],
    motherboard: { manufacturer: "Unavailable", model: "Unavailable" },
    bios: { vendor: "Unavailable", version: "Unavailable" },
    os: { distro: "Unavailable", release: "Unavailable", arch: "Unavailable" },
    uptimeSeconds: 0,
    battery: null,
  };
}

function unavailableWindows(): WindowsStatusSnapshot {
  return {
    generatedAt: new Date().toISOString(),
    checks: [],
  };
}

function selectedGpuName(hardware: HardwareSnapshot) {
  const selectedId = hardware.gpu?.selectedId ?? hardware.gpu?.all?.[0]?.id;
  return hardware.gpu?.all?.find((gpu) => gpu.id === selectedId) ?? hardware.gpu?.all?.[0] ?? null;
}

function formatTimestamp(iso: string): string {
  try {
    const date = new Date(iso);
    const tzOffset = new Date().toLocaleString("en-US", { timeZoneName: "short" }).split(" ").pop();
    return date.toLocaleString("en-US") + ` (${tzOffset})`;
  } catch {
    return iso;
  }
}

function optionalLine(label: string, value: string | number | null | undefined): string | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  return `  ${label}: ${value}`;
}

function mhz(value: number | null | undefined): string | null {
  return typeof value === "number" && Number.isFinite(value) ? `${value} MHz` : null;
}

export function buildTextReport(payload: SystemReportPayload): string {
  const hardware = payload.hardware ?? unavailableHardware();
  const windows = payload.windows ?? unavailableWindows();
  const reportTime = new Date();
  const storageLines = hardware.storage
    .map(
      (drive) =>
        `- ${drive.mount} ${drive.name}: ${formatBytes(drive.freeBytes)} free of ${formatBytes(drive.totalBytes)}`,
    )
    .join("\n");
  const checkLines = windows.checks
    .map((check) => `- ${check.label}: ${titleCaseStatus(check.status)} - ${check.detail}`)
    .join("\n");

  const gpu = selectedGpuName(hardware);
  const cpuLines = [
    `CPU: ${hardware.cpu.name}`,
    optionalLine(
      "Cores",
      hardware.cpu.cores && hardware.cpu.threads ? `${hardware.cpu.cores} / Threads: ${hardware.cpu.threads}` : null,
    ),
    optionalLine("Architecture", hardware.cpu.architecture),
    optionalLine("Socket", hardware.cpu.socket),
    optionalLine("Base Clock", mhz(hardware.cpu.baseClockMHz)),
    optionalLine("Boost Clock", mhz(hardware.cpu.boostClockMHz)),
    optionalLine("Current Clock", mhz(hardware.cpu.currentFrequencyMHz)),
    optionalLine(
      "Virtualization",
      typeof hardware.cpu.virtualization === "boolean"
        ? hardware.cpu.virtualization
          ? "Supported"
          : "Unavailable"
        : null,
    ),
    optionalLine("L1 Cache", hardware.cpu.cache?.l1Bytes ? formatBytes(hardware.cpu.cache.l1Bytes) : null),
    optionalLine("L2 Cache", hardware.cpu.cache?.l2Bytes ? formatBytes(hardware.cpu.cache.l2Bytes) : null),
    optionalLine("L3 Cache", hardware.cpu.cache?.l3Bytes ? formatBytes(hardware.cpu.cache.l3Bytes) : null),
    optionalLine("Usage", formatPercent(hardware.cpu.usagePercent)),
    optionalLine("Temperature", formatTemperature(hardware.cpu.temperatureCelsius)),
  ].filter(Boolean);
  const gpuLines = gpu
    ? [
        `GPU: ${gpu.name} (Usage: ${formatPercent(gpu.usagePercent)})`,
        optionalLine("Vendor", gpu.vendor),
        optionalLine("VRAM", gpu.vramBytes ? formatBytes(gpu.vramBytes) : null),
        optionalLine("VRAM Used", gpu.vramUsedBytes ? formatBytes(gpu.vramUsedBytes) : null),
        optionalLine("Core Clock", mhz(gpu.coreClockMHz ?? gpu.clockSpeedMHz)),
        optionalLine("Memory Clock", mhz(gpu.memoryClockMHz)),
        optionalLine("Driver", gpu.driverVersion),
        optionalLine("PCIe / Bus", gpu.pcieGeneration),
      ].filter(Boolean)
    : ["GPU: Not detected"];

  return [
    "Windows Setup Assistant - System Report",
    "=========================================",
    "",
    `Generated: ${formatTimestamp(reportTime.toISOString())}`,
    `Application: Windows Setup Assistant v0.1.0`,
    "",
    "HARDWARE INFORMATION",
    "-------------------",
    ...cpuLines,
    ...gpuLines,
    `Memory: ${formatBytes(hardware.memory.usedBytes)} used of ${formatBytes(hardware.memory.totalBytes)} (${hardware.memory.totalBytes > 0 ? formatPercent((hardware.memory.usedBytes / hardware.memory.totalBytes) * 100) : "Unavailable"})`,
    `Motherboard: ${hardware.motherboard.manufacturer} ${hardware.motherboard.model}`,
    `BIOS: ${hardware.bios.vendor} ${hardware.bios.version}`,
    `OS: ${hardware.os.distro} ${hardware.os.release} (${hardware.os.arch})`,
    `Uptime: ${formatUptime(hardware.uptimeSeconds)}`,
    hardware.battery?.hasBattery
      ? `Battery Health: ${formatPercent(hardware.battery.healthPercent)} ${hardware.battery.isCharging ? "(Charging)" : "(Discharging)"}`
      : "Battery: Not available (Desktop system)",
    "",
    "STORAGE",
    "-------",
    storageLines || "- No storage information available",
    "",
    "WINDOWS STATUS CHECKS",
    "--------------------",
    checkLines || "- No status checks available",
    "",
    "---",
    `Report exported by Windows Setup Assistant`,
  ].join("\n");
}

export function buildJsonReport(payload: SystemReportPayload): string {
  const hardware = payload.hardware ?? unavailableHardware();
  const windows = payload.windows ?? unavailableWindows();

  return JSON.stringify(
    {
      schemaVersion: 1,
      reportMetadata: {
        generatedAt: new Date().toISOString(),
        applicationVersion: "0.1.0",
        platform: "Windows",
      },
      hardware,
      windows,
    },
    null,
    2,
  );
}
