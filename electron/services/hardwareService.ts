import si from "systeminformation";
import type { HardwareSnapshot, GpuList } from "../../src/types/system.js";
import type { StorageDrive } from "../../src/types/system.js";

let staticCache: (Pick<HardwareSnapshot, "motherboard" | "bios" | "os"> & { cachedAt: number }) | null = null;
const STATIC_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function safeName(value: string | undefined, fallback: string): string {
  return value && value.trim().length > 0 ? value.trim() : fallback;
}

function isStaticCacheValid(): boolean {
  if (!staticCache) return false;
  return Date.now() - staticCache.cachedAt < STATIC_CACHE_TTL;
}

function toMHz(value: number | null | undefined): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return null;
  }

  return Math.round(value * 1000);
}

function finiteNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function finiteString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function normalizeDriveType(type: string | undefined): Exclude<StorageDrive["type"], undefined> {
  if (type === "SSD" || type === "HDD" || type === "NVMe") {
    return type;
  }

  return "Unknown";
}

function sumCacheBytes(...values: Array<number | null | undefined>): number | null {
  const total = values.reduce<number>((sum, value) => sum + (typeof value === "number" && value > 0 ? value : 0), 0);
  return total > 0 ? total : null;
}

function cacheSizeMB(cache: { l1d?: number; l1i?: number; l2?: number; l3?: number } | undefined): number | null {
  if (!cache) {
    return null;
  }

  const total = sumCacheBytes(cache.l1d, cache.l1i, cache.l2, cache.l3);
  return total ? total / 1024 / 1024 : null;
}

// Helper to estimate battery remaining time in minutes
function estimateBatteryRemainingMinutes(
  percent: number | undefined,
  isCharging: boolean | undefined,
  currentCapacity: number | undefined,
  chargeRate: number | undefined,
): number | null {
  // If charging, remaining time until full; if discharging, remaining time until empty
  // This is rough estimation based on charge rate
  if (!Number.isFinite(percent) || !Number.isFinite(chargeRate) || !chargeRate || chargeRate <= 0) {
    return null;
  }

  if (!currentCapacity || currentCapacity <= 0) {
    return null;
  }

  // Simple estimation: assume linear discharge/charge rate
  // If discharging, estimate time to empty; if charging, estimate time to full
  const remainingCapacity = isCharging ? currentCapacity * (1 - percent! / 100) : currentCapacity * (percent! / 100);
  const minutes = Math.round((remainingCapacity / chargeRate) * 60); // chargeRate is in W, convert seconds to minutes

  return minutes > 0 ? minutes : null;
}

export async function getHardwareSnapshot(): Promise<HardwareSnapshot> {
  const [cpu, cpuSpeed, cpuLoad, cpuTemperature, graphics, memory, storage, time, batteryResult] = await Promise.all([
    si.cpu(),
    si.cpuCurrentSpeed().catch(() => ({ avg: 0 })),
    si.currentLoad(),
    si.cpuTemperature().catch(() => ({ main: null })),
    si.graphics().catch(() => ({ controllers: [] })),
    si.mem(),
    si.fsSize().catch(() => []),
    Promise.resolve(si.time()),
    si.battery().catch(() => ({ hasBattery: false })),
  ]);

  const battery = batteryResult as {
    hasBattery: boolean;
    percent?: number;
    maxCapacity?: number;
    designedCapacity?: number;
    isCharging?: boolean;
    currentCapacity?: number;
    chargeRate?: number;
  };

  if (!isStaticCacheValid()) {
    const [baseboard, bios, os] = await Promise.all([
      si.baseboard().catch(() => ({ manufacturer: "", model: "" })),
      si.bios().catch(() => ({ vendor: "", version: "" })),
      si.osInfo().catch(() => ({ distro: "Windows", release: "", arch: process.arch })),
    ]);

    staticCache = {
      cachedAt: Date.now(),
      motherboard: {
        manufacturer: safeName(baseboard.manufacturer, "Unknown vendor"),
        model: safeName(baseboard.model, "Unknown board"),
      },
      bios: {
        vendor: safeName(bios.vendor, "Unknown BIOS"),
        version: safeName(bios.version, "Unknown version"),
      },
      os: {
        distro: safeName(os.distro, "Microsoft Windows"),
        release: safeName(os.release, "Unknown release"),
        arch: safeName(os.arch, process.arch),
      },
    };
  }

  const staticInfo = staticCache ?? {
    motherboard: {
      manufacturer: "Unknown vendor",
      model: "Unknown board",
    },
    bios: {
      vendor: "Unknown BIOS",
      version: "Unknown version",
    },
    os: {
      distro: "Microsoft Windows",
      release: "Unknown release",
      arch: process.arch,
    },
    cachedAt: Date.now(),
  };

  // Build GPU list with all controllers
  const gpuList: GpuList | null =
    graphics.controllers.length > 0
      ? {
          all: graphics.controllers.map((gpu, idx) => ({
            id: `gpu-${idx}`,
            name: safeName(gpu.model, "Unknown GPU"),
            vendor: finiteString(gpu.vendor),
            vramBytes: gpu.vram ? gpu.vram * 1024 * 1024 : null, // Convert MB to bytes
            vramUsedBytes: typeof gpu.memoryUsed === "number" ? gpu.memoryUsed * 1024 * 1024 : null,
            memoryType: null,
            busWidthBits: null,
            usagePercent: typeof gpu.utilizationGpu === "number" ? gpu.utilizationGpu : null,
            temperatureCelsius: typeof gpu.temperatureGpu === "number" ? gpu.temperatureGpu : null,
            coreClockMHz: finiteNumber(gpu.clockCore),
            memoryClockMHz: finiteNumber(gpu.clockMemory),
            clockSpeedMHz: finiteNumber(gpu.clockCore),
            driverVersion: finiteString(gpu.driverVersion),
            directXVersion: null,
            cudaSupport: null,
            openClSupport: null,
            pcieGeneration: finiteString(gpu.bus),
          })),
          selectedId: "gpu-0",
        }
      : null;

  return {
    generatedAt: new Date().toISOString(),
    cpu: {
      name: safeName(cpu.brand, "Unknown CPU"),
      codename: null,
      cores: cpu.physicalCores ?? null,
      threads: cpu.cores ?? null,
      baseClockMHz: toMHz(cpu.speed),
      boostClockMHz: toMHz(cpu.speedMax),
      cacheSizeMB: cacheSizeMB(cpu.cache),
      cache: {
        l1Bytes: sumCacheBytes(cpu.cache?.l1d, cpu.cache?.l1i),
        l2Bytes: finiteNumber(cpu.cache?.l2),
        l3Bytes: finiteNumber(cpu.cache?.l3),
      },
      architecture: process.arch,
      processNode: null,
      tdpWatts: null,
      virtualization: typeof cpu.virtualization === "boolean" ? cpu.virtualization : null,
      socket: finiteString(cpu.socket),
      currentFrequencyMHz: toMHz(cpuSpeed.avg),
      usagePercent: Math.round(cpuLoad.currentLoad),
      temperatureCelsius: typeof cpuTemperature.main === "number" ? cpuTemperature.main : null,
    },
    gpu: gpuList,
    memory: {
      totalBytes: memory.total,
      usedBytes: memory.active,
    },
    storage: storage.map((drive) => ({
      name: safeName(drive.fs, "Local disk"),
      mount: safeName(drive.mount, "Disk"),
      totalBytes: drive.size,
      freeBytes: drive.available,
      type: normalizeDriveType(drive.type),
      filesystemType: drive.fs ?? null,
    })),
    motherboard: staticInfo.motherboard,
    bios: staticInfo.bios,
    os: staticInfo.os,
    uptimeSeconds: time.uptime,
    battery: battery.hasBattery
      ? {
          hasBattery: true,
          percent: typeof battery.percent === "number" ? battery.percent : null,
          isCharging: typeof battery.isCharging === "boolean" ? battery.isCharging : null,
          healthPercent:
            typeof battery.maxCapacity === "number" &&
            typeof battery.designedCapacity === "number" &&
            battery.designedCapacity > 0
              ? Math.round((battery.maxCapacity / battery.designedCapacity) * 100)
              : typeof battery.percent === "number"
                ? battery.percent
                : null,
          remainingMinutes: estimateBatteryRemainingMinutes(
            battery.percent,
            battery.isCharging,
            battery.currentCapacity,
            battery.chargeRate,
          ),
          chargeRate: battery.chargeRate ?? null,
        }
      : null,
  };
}
