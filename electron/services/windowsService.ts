import dns from "node:dns/promises";
import { runPowerShell, runPowerShellJson } from "./powerShellService.js";
import { normalizeDiskSpace } from "../../src/services/diagnosticsService.js";
import type { HealthStatus, WindowsStatusCheck, WindowsStatusSnapshot } from "../../src/types/system.js";

interface DefenderStatus {
  AMServiceEnabled?: boolean;
  AntivirusEnabled?: boolean;
  RealTimeProtectionEnabled?: boolean;
}

interface DiskInfo {
  DeviceID: string;
  FreeSpace: number;
  Size: number;
}

async function getActivationCheck(): Promise<WindowsStatusCheck> {
  try {
    const status = await runPowerShell(
      "(Get-CimInstance -ClassName SoftwareLicensingProduct | Where-Object { $_.PartialProductKey -and $_.LicenseStatus -eq 1 } | Select-Object -First 1 -ExpandProperty LicenseStatus)",
    );

    return status === "1"
      ? { id: "activation", label: "Windows activation", status: "good", detail: "Windows is activated." }
      : {
          id: "activation",
          label: "Windows activation",
          status: "warning",
          detail: "Activation could not be confirmed.",
        };
  } catch {
    return {
      id: "activation",
      label: "Windows activation",
      status: "unknown",
      detail: "Activation status is unavailable.",
    };
  }
}

async function getDefenderCheck(): Promise<WindowsStatusCheck> {
  const defender = await runPowerShellJson<DefenderStatus>(
    "Get-MpComputerStatus | Select-Object AMServiceEnabled,AntivirusEnabled,RealTimeProtectionEnabled",
    {},
  );

  if (defender.AntivirusEnabled && defender.RealTimeProtectionEnabled) {
    return {
      id: "defender",
      label: "Windows Defender",
      status: "good",
      detail: "Antivirus and real-time protection are enabled.",
    };
  }

  if (defender.AMServiceEnabled || defender.AntivirusEnabled) {
    return {
      id: "defender",
      label: "Windows Defender",
      status: "warning",
      detail: "Defender is installed but needs attention.",
    };
  }

  return {
    id: "defender",
    label: "Windows Defender",
    status: "critical",
    detail: "No active antivirus protection was detected.",
  };
}

async function getInternetCheck(): Promise<WindowsStatusCheck> {
  try {
    // Try multiple DNS servers for better reliability
    const servers = ["microsoft.com", "google.com", "cloudflare.com"];
    for (const server of servers) {
      try {
        await dns.lookup(server);
        return { id: "internet", label: "Internet connection", status: "good", detail: "DNS lookup succeeded." };
      } catch {
        // Try the next well-known host before declaring the connection offline.
      }
    }

    return {
      id: "internet",
      label: "Internet connection",
      status: "critical",
      detail: "The PC does not appear to be online.",
    };
  } catch {
    return {
      id: "internet",
      label: "Internet connection",
      status: "unknown",
      detail: "Internet status could not be determined.",
    };
  }
}

async function getPendingRestartCheck(): Promise<WindowsStatusCheck> {
  try {
    const pending = await runPowerShell(
      "Test-Path 'HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update\\RebootRequired'",
    );

    return pending.toLowerCase() === "true"
      ? {
          id: "pendingRestart",
          label: "Pending restart",
          status: "warning",
          detail: "Windows reports that a restart is pending.",
        }
      : {
          id: "pendingRestart",
          label: "Pending restart",
          status: "good",
          detail: "No pending restart marker was found.",
        };
  } catch {
    return {
      id: "pendingRestart",
      label: "Pending restart",
      status: "unknown",
      detail: "Restart status is unavailable.",
    };
  }
}

async function getDiskSpaceCheck(): Promise<WindowsStatusCheck> {
  const disks = await runPowerShellJson<DiskInfo[]>(
    'Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | Select-Object DeviceID,FreeSpace,Size',
    [],
  );
  const normalized = Array.isArray(disks) ? disks : [disks];
  const worst = normalized.reduce<WindowsStatusCheck | null>((current, disk) => {
    const status = normalizeDiskSpace({ freeBytes: Number(disk.FreeSpace), totalBytes: Number(disk.Size) });
    const detail = `${disk.DeviceID} has ${Math.round((Number(disk.FreeSpace) / Number(disk.Size)) * 100)}% free space.`;
    const check: WindowsStatusCheck = { id: "diskSpace", label: "Disk space", status, detail };

    if (!current) {
      return check;
    }

    const rank: Record<HealthStatus, number> = { good: 0, unknown: 1, warning: 2, critical: 3 };
    return rank[check.status] > rank[current.status] ? check : current;
  }, null);

  return worst ?? { id: "diskSpace", label: "Disk space", status: "unknown", detail: "Disk capacity is unavailable." };
}

async function getDriversCheck(): Promise<WindowsStatusCheck> {
  try {
    const count = await runPowerShell(
      "(Get-CimInstance Win32_PnPEntity | Where-Object { $_.ConfigManagerErrorCode -ne 0 } | Measure-Object).Count",
    );
    const missingCount = Number(count);

    return missingCount > 0
      ? {
          id: "drivers",
          label: "Missing drivers",
          status: "warning",
          detail: `${missingCount} device(s) need driver attention.`,
          actionId: "device-manager",
        }
      : {
          id: "drivers",
          label: "Missing drivers",
          status: "good",
          detail: "No missing or errored devices were detected.",
          actionId: "device-manager",
        };
  } catch {
    return {
      id: "drivers",
      label: "Missing drivers",
      status: "unknown",
      detail: "Driver status is unavailable.",
      actionId: "device-manager",
    };
  }
}

async function getWindowsUpdateCheck(): Promise<WindowsStatusCheck> {
  try {
    const service = await runPowerShell("(Get-Service wuauserv).Status");

    return service.toLowerCase() === "running"
      ? {
          id: "windowsUpdate",
          label: "Windows Update",
          status: "good",
          detail: "Windows Update service is running.",
          actionId: "windows-update",
        }
      : {
          id: "windowsUpdate",
          label: "Windows Update",
          status: "warning",
          detail: `Windows Update service is ${service || "not running"}.`,
          actionId: "windows-update",
        };
  } catch {
    return {
      id: "windowsUpdate",
      label: "Windows Update",
      status: "unknown",
      detail: "Update service status is unavailable.",
      actionId: "windows-update",
    };
  }
}

export async function getWindowsStatus(): Promise<WindowsStatusSnapshot> {
  const checks = await Promise.all([
    getActivationCheck(),
    getWindowsUpdateCheck(),
    getDefenderCheck(),
    getPendingRestartCheck(),
    getDriversCheck(),
    getInternetCheck(),
    getDiskSpaceCheck(),
  ]);

  return {
    generatedAt: new Date().toISOString(),
    checks,
  };
}
