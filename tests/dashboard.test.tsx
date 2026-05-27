import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DashboardPage } from "@/pages/DashboardPage";
import { useUiStore } from "@/stores/uiStore";
import type { AssistantApi } from "@/types/preload";

const api: AssistantApi = {
  getHardwareSnapshot: vi.fn().mockResolvedValue({
    generatedAt: "2026-05-19T10:00:00.000Z",
    cpu: { name: "AMD Ryzen 7", usagePercent: 24, temperatureCelsius: 63 },
    gpu: {
      selectedId: "gpu-0",
      all: [
        { id: "gpu-0", name: "NVIDIA RTX", usagePercent: 41 },
        { id: "gpu-1", name: "AMD Radeon", usagePercent: 12 }
      ]
    },
    memory: { totalBytes: 32_000_000_000, usedBytes: 12_000_000_000 },
    storage: [{ name: "System", mount: "C:", totalBytes: 1_000_000_000_000, freeBytes: 400_000_000_000 }],
    motherboard: { manufacturer: "ASUS", model: "Prime" },
    bios: { vendor: "American Megatrends", version: "1.2.3" },
    os: { distro: "Microsoft Windows 11 Pro", release: "10.0.26100", arch: "x64" },
    uptimeSeconds: 3600,
    battery: null
  }),
  getWindowsStatus: vi.fn().mockResolvedValue({
    generatedAt: "2026-05-19T10:00:00.000Z",
    checks: [{ id: "internet", label: "Internet", status: "good", detail: "Connected" }]
  }),
  getSetupChecklist: vi.fn().mockResolvedValue([
    { id: "windows-updated", label: "Windows updated", status: "complete", description: "Updates are current." }
  ]),
  runQuickAction: vi.fn(),
  copySystemSummary: vi.fn(),
  exportReport: vi.fn()
};

describe("DashboardPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useUiStore.setState({
      compactMode: false,
      isMonitoringEnabled: true,
      selectedGpuId: null,
      pollingIntervalMs: 10000
    });
  });

  it("renders the primary setup companion dashboard", async () => {
    render(<DashboardPage api={api} />);

    expect(await screen.findByText("Windows Setup Assistant")).toBeInTheDocument();
    expect(await screen.findByText("AMD Ryzen 7")).toBeInTheDocument();
    expect(await screen.findByText("Windows updated")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /open windows update/i })).toBeInTheDocument();
  });

  it("hides manual refresh while live monitoring is enabled", async () => {
    render(<DashboardPage api={api} />);

    expect(screen.getByRole("button", { name: /live/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /refresh/i })).not.toBeInTheDocument();
    expect(await screen.findByText("NVIDIA RTX")).toBeInTheDocument();
  });

  it("shows manual refresh only when live monitoring is paused", () => {
    useUiStore.setState({ isMonitoringEnabled: false });

    render(<DashboardPage api={api} />);

    expect(screen.getByRole("button", { name: /paused/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /refresh/i })).toBeInTheDocument();
  });
});
