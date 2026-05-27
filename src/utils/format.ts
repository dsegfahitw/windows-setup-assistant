export function formatBytes(bytes?: number | null): string {
  if (!Number.isFinite(bytes ?? Number.NaN) || bytes === null || bytes === undefined) {
    return "Unavailable";
  }

  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value >= 10 || unitIndex === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[unitIndex]}`;
}

export function formatPercent(value?: number | null): string {
  if (!Number.isFinite(value ?? Number.NaN) || value === null || value === undefined) {
    return "Unavailable";
  }

  return `${Math.round(value)}%`;
}

export function formatTemperature(value?: number | null): string {
  if (!Number.isFinite(value ?? Number.NaN) || value === null || value === undefined) {
    return "Unavailable";
  }

  return `${Math.round(value)} C`;
}

export function formatUptime(totalSeconds?: number | null): string {
  if (!Number.isFinite(totalSeconds ?? Number.NaN) || totalSeconds === null || totalSeconds === undefined) {
    return "Unavailable";
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (days > 0) {
    return `${days}d ${hours}h`;
  }

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
}

export function titleCaseStatus(status: string): string {
  return status
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
