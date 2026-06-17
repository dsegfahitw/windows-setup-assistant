import { create } from "zustand";

interface UiState {
  compactMode: boolean;
  toggleCompactMode: () => void;
  isMonitoringEnabled: boolean;
  setMonitoringEnabled: (enabled: boolean) => void;
  selectedGpuId: string | null;
  setSelectedGpuId: (id: string | null) => void;
  pollingIntervalMs: number;
  setPollingIntervalMs: (ms: number) => void;
}

export const useUiStore = create<UiState>((set) => ({
  compactMode: false,
  toggleCompactMode: () => set((state) => ({ compactMode: !state.compactMode })),
  isMonitoringEnabled: true,
  setMonitoringEnabled: (enabled: boolean) => set({ isMonitoringEnabled: enabled }),
  selectedGpuId: null,
  setSelectedGpuId: (id: string | null) => set({ selectedGpuId: id }),
  pollingIntervalMs: 10000,
  setPollingIntervalMs: (ms: number) => set({ pollingIntervalMs: ms }),
}));
