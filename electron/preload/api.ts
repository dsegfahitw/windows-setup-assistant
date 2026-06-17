import type { AssistantApi } from "../../src/types/preload.js";
import type { IpcRenderer } from "electron";

export const IPC_CHANNELS = {
  getHardwareSnapshot: "assistant:hardware:get-snapshot",
  getWindowsStatus: "assistant:windows:get-status",
  getSetupChecklist: "assistant:setup:get-checklist",
  runQuickAction: "assistant:quick-actions:run",
  copySystemSummary: "assistant:report:copy-summary",
  exportReport: "assistant:report:export",
} as const;

export const PUBLIC_API_KEYS: Array<keyof AssistantApi> = [
  "getHardwareSnapshot",
  "getWindowsStatus",
  "getSetupChecklist",
  "runQuickAction",
  "copySystemSummary",
  "exportReport",
];

type InvokeOnlyIpc = Pick<IpcRenderer, "invoke">;

export function createAssistantApi(ipcRenderer: InvokeOnlyIpc): AssistantApi {
  return {
    getHardwareSnapshot: () => ipcRenderer.invoke(IPC_CHANNELS.getHardwareSnapshot),
    getWindowsStatus: () => ipcRenderer.invoke(IPC_CHANNELS.getWindowsStatus),
    getSetupChecklist: () => ipcRenderer.invoke(IPC_CHANNELS.getSetupChecklist),
    runQuickAction: (actionId) => ipcRenderer.invoke(IPC_CHANNELS.runQuickAction, actionId),
    copySystemSummary: () => ipcRenderer.invoke(IPC_CHANNELS.copySystemSummary),
    exportReport: (format) => ipcRenderer.invoke(IPC_CHANNELS.exportReport, format),
  };
}
