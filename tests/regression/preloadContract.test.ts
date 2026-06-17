import { describe, expect, it } from "vitest";
import { IPC_CHANNELS, PUBLIC_API_KEYS } from "@electron/preload/api";

describe("preload API contract", () => {
  it("exposes only the expected public methods", () => {
    expect(PUBLIC_API_KEYS).toEqual([
      "getHardwareSnapshot",
      "getWindowsStatus",
      "getSetupChecklist",
      "runQuickAction",
      "copySystemSummary",
      "exportReport",
    ]);
  });

  it("keeps IPC channel names explicit and namespaced", () => {
    expect(Object.values(IPC_CHANNELS).every((channel) => channel.startsWith("assistant:"))).toBe(true);
  });
});
