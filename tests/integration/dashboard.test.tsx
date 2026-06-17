import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DashboardPage } from "@/pages/DashboardPage";
import { useUiStore } from "@/stores/uiStore";
import { hardwareSnapshotFixture, windowsStatusFixture } from "../fixtures/system";
import type { AssistantApi } from "@/types/preload";

const api: AssistantApi = {
  getHardwareSnapshot: vi.fn().mockResolvedValue(hardwareSnapshotFixture),
  getWindowsStatus: vi.fn().mockResolvedValue(windowsStatusFixture),
  getSetupChecklist: vi
    .fn()
    .mockResolvedValue([
      { id: "windows-updated", label: "Windows updated", status: "complete", description: "Updates are current." },
    ]),
  runQuickAction: vi.fn(),
  copySystemSummary: vi.fn(),
  exportReport: vi.fn(),
};

describe("DashboardPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useUiStore.setState({
      compactMode: false,
      isMonitoringEnabled: true,
      selectedGpuId: null,
      pollingIntervalMs: 10000,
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
