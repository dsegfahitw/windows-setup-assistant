import { DashboardPage } from "@/pages/DashboardPage";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import type { AssistantApi } from "@/types/preload";

const unavailableApi: AssistantApi = {
  getHardwareSnapshot: async () => {
    throw new Error("Electron preload API is unavailable.");
  },
  getWindowsStatus: async () => {
    throw new Error("Electron preload API is unavailable.");
  },
  getSetupChecklist: async () => [],
  runQuickAction: async () => ({ success: false, message: "Electron preload API is unavailable." }),
  copySystemSummary: async () => ({ success: false, message: "Electron preload API is unavailable." }),
  exportReport: async () => ({ success: false, message: "Electron preload API is unavailable." })
};

export function App() {
  return (
    <ErrorBoundary>
      <DashboardPage api={window.windowsAssistant ?? unavailableApi} />
    </ErrorBoundary>
  );
}
