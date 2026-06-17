import type { QuickActionId, ReportFormat } from "../types/system.js";

const QUICK_ACTION_IDS = new Set<QuickActionId>([
  "windows-update",
  "device-manager",
  "startup-apps",
  "installed-apps",
  "task-manager",
  "power-settings",
  "test-audio",
]);

const REPORT_FORMATS = new Set<ReportFormat>(["txt", "json"]);

export function isQuickActionId(value: unknown): value is QuickActionId {
  return typeof value === "string" && QUICK_ACTION_IDS.has(value as QuickActionId);
}

export function isReportFormat(value: unknown): value is ReportFormat {
  return typeof value === "string" && REPORT_FORMATS.has(value as ReportFormat);
}
