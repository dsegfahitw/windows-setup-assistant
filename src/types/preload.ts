import type {
  ExportResult,
  HardwareSnapshot,
  QuickActionId,
  ReportFormat,
  SetupChecklistItem,
  WindowsStatusSnapshot,
} from "./system.js";

export interface AssistantApi {
  getHardwareSnapshot: () => Promise<HardwareSnapshot>;
  getWindowsStatus: () => Promise<WindowsStatusSnapshot>;
  getSetupChecklist: () => Promise<SetupChecklistItem[]>;
  runQuickAction: (actionId: QuickActionId) => Promise<{ success: boolean; message: string }>;
  copySystemSummary: () => Promise<{ success: boolean; message: string }>;
  exportReport: (format: ReportFormat) => Promise<ExportResult>;
}

declare global {
  interface Window {
    windowsAssistant?: AssistantApi;
  }
}
