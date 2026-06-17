import { spawn } from "node:child_process";
import type { QuickActionId } from "../../src/types/system.js";

type QuickActionLaunchTarget =
  | { type: "external"; target: string }
  | { type: "command"; command: string; args: string[] };

const launchTargets: Record<QuickActionId, QuickActionLaunchTarget> = {
  "windows-update": { type: "external", target: "ms-settings:windowsupdate" },
  "device-manager": { type: "command", command: "cmd.exe", args: ["/c", "start", "", "devmgmt.msc"] },
  "startup-apps": { type: "external", target: "ms-settings:startupapps" },
  "installed-apps": { type: "external", target: "ms-settings:appsfeatures" },
  "task-manager": { type: "command", command: "cmd.exe", args: ["/c", "start", "", "taskmgr.exe"] },
  "power-settings": { type: "external", target: "ms-settings:powersleep" },
  "test-audio": { type: "external", target: "ms-settings:sound" },
};

export function getQuickActionLaunchTarget(actionId: QuickActionId): QuickActionLaunchTarget | null {
  return launchTargets[actionId] ?? null;
}

export async function runQuickAction(actionId: QuickActionId): Promise<{ success: boolean; message: string }> {
  const action = getQuickActionLaunchTarget(actionId);

  if (!action) {
    return { success: false, message: "Unknown quick action." };
  }

  try {
    if (action.type === "external") {
      const { shell } = await import("electron");
      await shell.openExternal(action.target);
      return { success: true, message: "Quick action opened." };
    }

    const child = spawn(action.command, action.args, {
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    });
    child.unref();

    return { success: true, message: "Quick action opened." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unable to open quick action.",
    };
  }
}
