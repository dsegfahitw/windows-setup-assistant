import { describe, expect, it } from "vitest";
import { isQuickActionId, isReportFormat } from "@/utils/ipcValidation";

describe("ipcValidation", () => {
  it("accepts only supported quick action identifiers", () => {
    expect(isQuickActionId("windows-update")).toBe(true);
    expect(isQuickActionId("task-manager")).toBe(true);
    expect(isQuickActionId("powershell rm -rf")).toBe(false);
    expect(isQuickActionId(null)).toBe(false);
  });

  it("accepts only supported report formats", () => {
    expect(isReportFormat("txt")).toBe(true);
    expect(isReportFormat("json")).toBe(true);
    expect(isReportFormat("pdf")).toBe(false);
    expect(isReportFormat({ format: "json" })).toBe(false);
  });
});
