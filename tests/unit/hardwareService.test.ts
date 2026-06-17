import { afterEach, describe, expect, it, vi } from "vitest";

describe("hardwareService", () => {
  afterEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("maps systeminformation data into a stable hardware snapshot", async () => {
    vi.doMock("systeminformation", () => ({
      default: {
        cpu: vi.fn().mockResolvedValue({
          brand: "Ryzen Test CPU",
          speed: 3.2,
          speedMax: 4.6,
          cores: 12,
          physicalCores: 6,
          socket: "FP6",
          virtualization: true,
          cache: { l1d: 196_608, l1i: 196_608, l2: 3_145_728, l3: 16_777_216 },
        }),
        cpuCurrentSpeed: vi.fn().mockResolvedValue({ avg: 3.8 }),
        currentLoad: vi.fn().mockResolvedValue({ currentLoad: 42.4 }),
        cpuTemperature: vi.fn().mockResolvedValue({ main: 61 }),
        graphics: vi.fn().mockResolvedValue({
          controllers: [
            {
              vendor: "NVIDIA",
              model: "RTX Test",
              vram: 8192,
              memoryUsed: 2048,
              utilizationGpu: 33,
              temperatureGpu: 70,
              clockCore: 1800,
              clockMemory: 7000,
              driverVersion: "551.86",
              bus: "PCIe",
            },
          ],
        }),
        mem: vi.fn().mockResolvedValue({ total: 32_000_000_000, active: 8_000_000_000 }),
        fsSize: vi.fn().mockResolvedValue([{ fs: "C:", mount: "C:", size: 1_000, available: 250, type: "SSD" }]),
        time: vi.fn().mockReturnValue({ uptime: 1234 }),
        battery: vi.fn().mockResolvedValue({
          hasBattery: true,
          percent: 80,
          isCharging: false,
          maxCapacity: 70,
          designedCapacity: 100,
          currentCapacity: 56,
          chargeRate: 28,
        }),
        baseboard: vi.fn().mockResolvedValue({ manufacturer: "ASUS", model: "Prime" }),
        bios: vi.fn().mockResolvedValue({ vendor: "AMI", version: "1.0.0" }),
        osInfo: vi.fn().mockResolvedValue({ distro: "Windows 11", release: "10.0", arch: "x64" }),
      },
    }));

    const { getHardwareSnapshot } = await import("../../electron/services/hardwareService");
    const snapshot = await getHardwareSnapshot();

    expect(snapshot.cpu.name).toBe("Ryzen Test CPU");
    expect(snapshot.cpu.cores).toBe(6);
    expect(snapshot.cpu.threads).toBe(12);
    expect(snapshot.cpu.currentFrequencyMHz).toBe(3800);
    expect(snapshot.gpu?.all[0]?.driverVersion).toBe("551.86");
    expect(snapshot.gpu?.all[0]?.vramUsedBytes).toBe(2048 * 1024 * 1024);
    expect(snapshot.storage[0]).toMatchObject({ mount: "C:", type: "SSD", freeBytes: 250 });
    expect(snapshot.battery).toMatchObject({ hasBattery: true, percent: 80, healthPercent: 70 });
  });
});
