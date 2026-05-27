export type HealthStatus = "good" | "warning" | "critical" | "unknown";

export type SetupItemStatus = "complete" | "needs-attention" | "manual" | "pending";

export type QuickActionId =
  | "windows-update"
  | "device-manager"
  | "startup-apps"
  | "installed-apps"
  | "task-manager"
  | "power-settings"
  | "test-audio";

export type ReportFormat = "txt" | "json";

export interface CpuInfo {
  name: string;
  codename?: string | null;
  cores?: number | null;
  threads?: number | null;
  baseClockMHz?: number | null;
  boostClockMHz?: number | null;
  cacheSizeMB?: number | null;
  cache?: {
    l1Bytes?: number | null;
    l2Bytes?: number | null;
    l3Bytes?: number | null;
  } | null;
  architecture?: string | null;
  processNode?: string | null;
  tdpWatts?: number | null;
  virtualization?: boolean | null;
  socket?: string | null;
  currentFrequencyMHz?: number | null;
  usagePercent?: number | null;
  temperatureCelsius?: number | null;
}

export interface GpuInfo {
  id: string; // Unique GPU identifier
  name: string;
  vendor?: string | null;
  vramBytes?: number | null;
  vramUsedBytes?: number | null;
  memoryType?: string | null;
  busWidthBits?: number | null;
  usagePercent?: number | null;
  temperatureCelsius?: number | null;
  coreClockMHz?: number | null;
  memoryClockMHz?: number | null;
  clockSpeedMHz?: number | null;
  driverVersion?: string | null;
  directXVersion?: string | null;
  cudaSupport?: boolean | null;
  openClSupport?: boolean | null;
  pcieGeneration?: string | null;
}

export interface GpuList {
  all: GpuInfo[];
  selectedId?: string | null; // ID of currently selected GPU
}

export interface MemoryInfo {
  totalBytes: number;
  usedBytes: number;
}

export interface StorageDrive {
  name: string;
  mount: string;
  totalBytes: number;
  freeBytes: number;
  type?: "SSD" | "HDD" | "NVMe" | "Unknown" | null; // Drive type if detectable
  filesystemType?: string | null; // e.g., NTFS, FAT32, exFAT
}

export interface MotherboardInfo {
  manufacturer: string;
  model: string;
}

export interface BiosInfo {
  vendor: string;
  version: string;
}

export interface OsInfo {
  distro: string;
  release: string;
  arch: string;
}

export interface BatteryInfo {
  hasBattery: boolean;
  percent?: number | null;
  isCharging?: boolean | null;
  healthPercent?: number | null;
  remainingMinutes?: number | null; // Estimated time until full/empty
  chargeRate?: number | null; // W (watts)
}

export interface HardwareSnapshot {
  generatedAt: string;
  cpu: CpuInfo;
  gpu: GpuList | null; // Changed from single GpuInfo to GpuList
  memory: MemoryInfo;
  storage: StorageDrive[];
  motherboard: MotherboardInfo;
  bios: BiosInfo;
  os: OsInfo;
  uptimeSeconds: number;
  battery: BatteryInfo | null;
}

export interface WindowsStatusCheck {
  id: string;
  label: string;
  status: HealthStatus;
  detail: string;
  actionId?: QuickActionId;
}

export interface WindowsStatusSnapshot {
  generatedAt: string;
  checks: WindowsStatusCheck[];
}

export interface SetupChecklistItem {
  id: string;
  label: string;
  description: string;
  status: SetupItemStatus;
  actionId?: QuickActionId;
}

export interface SystemReportPayload {
  hardware: HardwareSnapshot | null;
  windows: WindowsStatusSnapshot | null;
}

export interface ExportResult {
  success: boolean;
  path?: string;
  message: string;
}
