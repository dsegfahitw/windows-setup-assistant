import path from "node:path";
import { fileURLToPath } from "node:url";
import { app, BrowserWindow, ipcMain, shell } from "electron";
import { createSetupChecklist } from "../../src/services/diagnosticsService.js";
import { isQuickActionId, isReportFormat } from "../../src/utils/ipcValidation.js";
import { IPC_CHANNELS } from "../preload/api.js";
import { getHardwareSnapshot } from "../services/hardwareService.js";
import { runQuickAction } from "../services/quickActionsService.js";
import { copySystemSummary, exportReport } from "../services/reportExportService.js";
import { getWindowsStatus } from "../services/windowsService.js";
import type { HardwareSnapshot, WindowsStatusSnapshot } from "../../src/types/system.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow: BrowserWindow | null = null;
let lastHardwareSnapshot: HardwareSnapshot | null = null;
let lastWindowsStatus: WindowsStatusSnapshot | null = null;

async function readHardwareSnapshot() {
  lastHardwareSnapshot = await getHardwareSnapshot();
  return lastHardwareSnapshot;
}

async function readWindowsStatus() {
  lastWindowsStatus = await getWindowsStatus();
  return lastWindowsStatus;
}

async function ensureReportPayload() {
  const [hardwareResult, windowsResult] = await Promise.allSettled([
    lastHardwareSnapshot ? Promise.resolve(lastHardwareSnapshot) : readHardwareSnapshot(),
    lastWindowsStatus ? Promise.resolve(lastWindowsStatus) : readWindowsStatus(),
  ]);

  return {
    hardware: hardwareResult.status === "fulfilled" ? hardwareResult.value : null,
    windows: windowsResult.status === "fulfilled" ? windowsResult.value : null,
  };
}

function registerIpcHandlers() {
  ipcMain.handle(IPC_CHANNELS.getHardwareSnapshot, readHardwareSnapshot);
  ipcMain.handle(IPC_CHANNELS.getWindowsStatus, readWindowsStatus);
  ipcMain.handle(IPC_CHANNELS.getSetupChecklist, async () => {
    const windows =
      lastWindowsStatus ??
      (await readWindowsStatus().catch(() => ({
        generatedAt: new Date().toISOString(),
        checks: [],
      })));
    return createSetupChecklist(windows);
  });
  ipcMain.handle(IPC_CHANNELS.runQuickAction, (_event, actionId: unknown) => {
    if (!isQuickActionId(actionId)) {
      return { success: false, message: "Unsupported quick action." };
    }

    return runQuickAction(actionId);
  });
  ipcMain.handle(IPC_CHANNELS.copySystemSummary, async () => {
    const { hardware, windows } = await ensureReportPayload();
    return copySystemSummary(hardware, windows);
  });
  ipcMain.handle(IPC_CHANNELS.exportReport, async (_event, format: unknown) => {
    if (!isReportFormat(format)) {
      return { success: false, message: "Unsupported report format." };
    }

    const { hardware, windows } = await ensureReportPayload();
    return exportReport(format, hardware, windows);
  });
}

async function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: "#09090b",
    title: "Windows Setup Assistant",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      allowRunningInsecureContent: false,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });

  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl) {
    await mainWindow.loadURL(devServerUrl);
  } else {
    await mainWindow.loadFile(path.join(__dirname, "../../../dist/index.html"));
  }
}

void app
  .whenReady()
  .then(async () => {
    registerIpcHandlers();
    await createMainWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        void createMainWindow();
      }
    });
  })
  .catch((error: unknown) => {
    console.error("Failed to start Windows Setup Assistant.", error);
    app.quit();
  });

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
