import { useState } from "react";
import { AppWindow, Bolt, Boxes, HardDrive, Power, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AssistantApi } from "@/types/preload";
import type { QuickActionId } from "@/types/system";

const actions: Array<{ id: QuickActionId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "windows-update", label: "Open Windows Update", icon: RefreshCw },
  { id: "device-manager", label: "Open Device Manager", icon: HardDrive },
  { id: "startup-apps", label: "Open Startup Apps", icon: Bolt },
  { id: "installed-apps", label: "Open Installed Apps", icon: Boxes },
  { id: "task-manager", label: "Open Task Manager", icon: AppWindow },
  { id: "power-settings", label: "Open Power Settings", icon: Power }
];

export function QuickActionsPanel({
  api,
  onNotice
}: {
  api: AssistantApi;
  onNotice?: (message: string, tone: "good" | "warning") => void;
}) {
  const [loadingActionId, setLoadingActionId] = useState<QuickActionId | null>(null);

  const runAction = async (actionId: QuickActionId) => {
    if (loadingActionId) return; // Prevent multiple simultaneous actions

    try {
      setLoadingActionId(actionId);
      const result = await api.runQuickAction(actionId);
      onNotice?.(result.message, result.success ? "good" : "warning");
    } catch (error) {
      onNotice?.(error instanceof Error ? error.message : "Unable to open quick action.", "warning");
    } finally {
      setLoadingActionId(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
        {actions.map((action) => {
          const Icon = action.icon;
          const isLoading = loadingActionId === action.id;

          return (
            <Button
              key={action.id}
              className="justify-start"
              variant="secondary"
              onClick={() => void runAction(action.id)}
              disabled={isLoading || loadingActionId !== null}
            >
              <Icon className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} aria-hidden />
              {isLoading ? "Opening..." : action.label}
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
}
