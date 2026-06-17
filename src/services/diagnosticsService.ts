import type {
  HealthStatus,
  SetupChecklistItem,
  SetupItemStatus,
  WindowsStatusCheck,
  WindowsStatusSnapshot,
} from "../types/system.js";

const severityRank: Record<HealthStatus, number> = {
  good: 0,
  unknown: 1,
  warning: 2,
  critical: 3,
};

export function normalizeDiskSpace(input: { freeBytes: number; totalBytes: number }): HealthStatus {
  if (input.totalBytes <= 0) {
    return "unknown";
  }

  const freeRatio = input.freeBytes / input.totalBytes;

  if (freeRatio < 0.1) {
    return "critical";
  }

  if (freeRatio < 0.2) {
    return "warning";
  }

  return "good";
}

export function summarizeStatus(snapshot: WindowsStatusSnapshot): HealthStatus {
  return snapshot.checks.reduce<HealthStatus>((highest, check) => {
    return severityRank[check.status] > severityRank[highest] ? check.status : highest;
  }, "good");
}

function itemStatusFromCheck(check?: WindowsStatusCheck): SetupItemStatus {
  if (!check) {
    return "pending";
  }

  if (check.status === "good") {
    return "complete";
  }

  if (check.status === "warning" || check.status === "critical") {
    return "needs-attention";
  }

  return "pending";
}

export function createSetupChecklist(snapshot: WindowsStatusSnapshot): SetupChecklistItem[] {
  const checksById = new Map(snapshot.checks.map((check) => [check.id, check]));

  return [
    {
      id: "gpu-drivers",
      label: "GPU drivers installed",
      description: checksById.get("drivers")?.detail ?? "Confirm display drivers are ready for daily use.",
      status: itemStatusFromCheck(checksById.get("drivers")),
      actionId: "device-manager",
    },
    {
      id: "windows-updated",
      label: "Windows updated",
      description: checksById.get("windowsUpdate")?.detail ?? "Install the latest security and reliability updates.",
      status: itemStatusFromCheck(checksById.get("windowsUpdate")),
      actionId: "windows-update",
    },
    {
      id: "browser-installed",
      label: "Browser installed",
      description: "Install your preferred browser and sign in to sync bookmarks.",
      status: "manual",
    },
    {
      id: "restore-point",
      label: "Restore point enabled",
      description: "Turn on system protection before installing a large batch of software.",
      status: "manual",
    },
    {
      id: "audio-working",
      label: "Audio working",
      description: "Play a short sound test and confirm your preferred output device.",
      status: "manual",
      actionId: "test-audio",
    },
    {
      id: "antivirus-enabled",
      label: "Antivirus enabled",
      description: checksById.get("defender")?.detail ?? "Confirm Microsoft Defender or another antivirus is active.",
      status: itemStatusFromCheck(checksById.get("defender")),
    },
  ];
}
