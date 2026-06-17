import { writeFile } from "node:fs/promises";
import path from "node:path";
import { clipboard, dialog } from "electron";
import { buildJsonReport, buildTextReport } from "../../src/services/reportService.js";
import type { ExportResult, HardwareSnapshot, ReportFormat, WindowsStatusSnapshot } from "../../src/types/system.js";

export function copySystemSummary(
  hardware: HardwareSnapshot | null,
  windows: WindowsStatusSnapshot | null,
): Promise<{ success: boolean; message: string }> {
  clipboard.writeText(buildTextReport({ hardware, windows }));
  return Promise.resolve({ success: true, message: "System summary copied." });
}

export async function exportReport(
  format: ReportFormat,
  hardware: HardwareSnapshot | null,
  windows: WindowsStatusSnapshot | null,
): Promise<ExportResult> {
  const extension = format === "json" ? "json" : "txt";
  const defaultPath = path.join(
    process.env.USERPROFILE ?? process.cwd(),
    `windows-setup-assistant-report.${extension}`,
  );
  const result = await dialog.showSaveDialog({
    defaultPath,
    filters: [{ name: extension.toUpperCase(), extensions: [extension] }],
  });

  if (result.canceled || !result.filePath) {
    return { success: false, message: "Export canceled." };
  }

  const content = format === "json" ? buildJsonReport({ hardware, windows }) : buildTextReport({ hardware, windows });
  await writeFile(result.filePath, content, "utf8");

  return { success: true, path: result.filePath, message: "Report exported." };
}
