import { describe, expect, it, vi } from "vitest";
import { createSystemStore } from "@/stores/systemStore";

describe("systemStore", () => {
  it("loads hardware and Windows status snapshots", async () => {
    const api = {
      getHardwareSnapshot: vi.fn().mockResolvedValue({ generatedAt: "now", cpu: { name: "CPU" } }),
      getWindowsStatus: vi.fn().mockResolvedValue({ generatedAt: "now", checks: [] }),
      getSetupChecklist: vi.fn().mockResolvedValue([]),
    };
    const store = createSystemStore(api);

    await store.getState().refresh();

    expect(api.getHardwareSnapshot).toHaveBeenCalledOnce();
    expect(api.getWindowsStatus).toHaveBeenCalledOnce();
    expect(store.getState().hardware?.cpu.name).toBe("CPU");
    expect(store.getState().isLoading).toBe(false);
  });

  it("keeps successful refresh data when another endpoint fails", async () => {
    const api = {
      getHardwareSnapshot: vi.fn().mockRejectedValue(new Error("Hardware IPC failed")),
      getWindowsStatus: vi.fn().mockResolvedValue({
        generatedAt: "now",
        checks: [{ id: "internet", label: "Internet", status: "good", detail: "Connected" }],
      }),
      getSetupChecklist: vi
        .fn()
        .mockResolvedValue([
          { id: "windows-updated", label: "Windows updated", status: "complete", description: "Done" },
        ]),
    };
    const store = createSystemStore(api);

    await store.getState().refresh();

    expect(store.getState().hardware).toBeNull();
    expect(store.getState().windowsStatus?.checks[0]?.id).toBe("internet");
    expect(store.getState().checklist[0]?.id).toBe("windows-updated");
    expect(store.getState().error).toContain("Hardware IPC failed");
    expect(store.getState().isLoading).toBe(false);
  });
});
