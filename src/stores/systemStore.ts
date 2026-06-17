import { createStore } from "zustand/vanilla";
import type { AssistantApi } from "@/types/preload";
import type { HardwareSnapshot, SetupChecklistItem, WindowsStatusSnapshot } from "@/types/system";

export interface SystemState {
  hardware: HardwareSnapshot | null;
  windowsStatus: WindowsStatusSnapshot | null;
  checklist: SetupChecklistItem[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function createSystemStore(
  api: Pick<AssistantApi, "getHardwareSnapshot" | "getWindowsStatus" | "getSetupChecklist">,
) {
  return createStore<SystemState>((set) => ({
    hardware: null,
    windowsStatus: null,
    checklist: [],
    isLoading: false,
    error: null,
    refresh: async () => {
      set({ isLoading: true, error: null });

      const [hardwareResult, windowsStatusResult, checklistResult] = await Promise.allSettled([
        api.getHardwareSnapshot(),
        api.getWindowsStatus(),
        api.getSetupChecklist(),
      ]);
      const errors = [hardwareResult, windowsStatusResult, checklistResult]
        .filter((result): result is PromiseRejectedResult => result.status === "rejected")
        .map((result) => (result.reason instanceof Error ? result.reason.message : "Unknown refresh error"));

      set((state) => ({
        hardware: hardwareResult.status === "fulfilled" ? hardwareResult.value : state.hardware,
        windowsStatus: windowsStatusResult.status === "fulfilled" ? windowsStatusResult.value : state.windowsStatus,
        checklist: checklistResult.status === "fulfilled" ? checklistResult.value : state.checklist,
        isLoading: false,
        error: errors.length > 0 ? errors.join(" | ") : null,
      }));
    },
  }));
}
