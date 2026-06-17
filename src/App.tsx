import { ErrorBoundary } from "@/components/ErrorBoundary";
import { DashboardPage } from "@/pages/DashboardPage";
import type { AssistantApi } from "@/types/preload";

const unavailableApi: AssistantApi = {
  getHardwareSnapshot: () => Promise.reject(new Error("Electron preload API is unavailable.")),
  getWindowsStatus: () => Promise.reject(new Error("Electron preload API is unavailable.")),
  getSetupChecklist: () => Promise.resolve([]),
  runQuickAction: () => Promise.resolve({ success: false, message: "Electron preload API is unavailable." }),
  copySystemSummary: () => Promise.resolve({ success: false, message: "Electron preload API is unavailable." }),
  exportReport: () => Promise.resolve({ success: false, message: "Electron preload API is unavailable." }),
};

export function App() {
  return (
    <ErrorBoundary>
      <DashboardPage api={window.windowsAssistant ?? unavailableApi} />
    </ErrorBoundary>
  );
}
