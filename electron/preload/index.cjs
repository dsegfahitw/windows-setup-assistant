const { contextBridge, ipcRenderer } = require("electron");

const IPC_CHANNELS = {
  getHardwareSnapshot: "assistant:hardware:get-snapshot",
  getWindowsStatus: "assistant:windows:get-status",
  getSetupChecklist: "assistant:setup:get-checklist",
  runQuickAction: "assistant:quick-actions:run",
  copySystemSummary: "assistant:report:copy-summary",
  exportReport: "assistant:report:export",
};

contextBridge.exposeInMainWorld("windowsAssistant", {
  getHardwareSnapshot: () => ipcRenderer.invoke(IPC_CHANNELS.getHardwareSnapshot),
  getWindowsStatus: () => ipcRenderer.invoke(IPC_CHANNELS.getWindowsStatus),
  getSetupChecklist: () => ipcRenderer.invoke(IPC_CHANNELS.getSetupChecklist),
  runQuickAction: (actionId) => ipcRenderer.invoke(IPC_CHANNELS.runQuickAction, actionId),
  copySystemSummary: () => ipcRenderer.invoke(IPC_CHANNELS.copySystemSummary),
  exportReport: (format) => ipcRenderer.invoke(IPC_CHANNELS.exportReport, format),
});
