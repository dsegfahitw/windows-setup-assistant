import { describe, expect, it } from "vitest";
import { getQuickActionLaunchTarget } from "../../electron/services/quickActionsService";

describe("quickActionsService", () => {
  it("uses shell-open for Windows settings pages", () => {
    expect(getQuickActionLaunchTarget("windows-update")).toEqual({
      type: "external",
      target: "ms-settings:windowsupdate",
    });
  });

  it("uses a detached Windows command for native tools", () => {
    expect(getQuickActionLaunchTarget("task-manager")).toEqual({
      type: "command",
      command: "cmd.exe",
      args: ["/c", "start", "", "taskmgr.exe"],
    });
  });

  it("opens native sound settings for audio testing", () => {
    expect(getQuickActionLaunchTarget("test-audio")).toEqual({
      type: "external",
      target: "ms-settings:sound",
    });
  });
});
