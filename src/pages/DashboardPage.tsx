import { motion } from "framer-motion";
import { Activity, BatteryCharging, CalendarClock, MonitorCog } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "zustand";
import { ChecklistPanel } from "@/components/ChecklistPanel";
import { GpuSelector } from "@/components/GpuSelector";
import { HardwareDetails } from "@/components/HardwareDetails";
import { MetricCard } from "@/components/MetricCard";
import { MonitoringToggle } from "@/components/MonitoringToggle";
import { QuickActionsPanel } from "@/components/QuickActionsPanel";
import { ReportPanel } from "@/components/ReportPanel";
import { MetricCardSkeleton, StatusPanelSkeleton } from "@/components/SkeletonLoaders";
import { StatusPanel } from "@/components/StatusPanel";
import { StoragePanel } from "@/components/StoragePanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AppShell } from "@/layouts/AppShell";
import { createSystemStore } from "@/stores/systemStore";
import { useUiStore } from "@/stores/uiStore";
import { formatBytes, formatPercent, formatTemperature, formatUptime } from "@/utils/format";
import type { AssistantApi } from "@/types/preload";
import type { BatteryInfo } from "@/types/system";

function batterySummary(battery: BatteryInfo | null | undefined): string {
  if (!battery?.hasBattery) {
    return "No battery detected";
  }

  const charging =
    battery.isCharging === true ? "Charging" : battery.isCharging === false ? "Discharging" : "State unknown";
  const remaining =
    typeof battery.remainingMinutes === "number"
      ? ` / ${Math.floor(battery.remainingMinutes / 60)}h ${battery.remainingMinutes % 60}m`
      : "";

  return `${formatPercent(battery.percent)} / ${formatPercent(battery.healthPercent)} health / ${charging}${remaining}`;
}

export function DashboardPage({ api }: { api: AssistantApi }) {
  const store = useMemo(() => createSystemStore(api), [api]);
  const { hardware, windowsStatus, checklist, isLoading, error, refresh } = useStore(store);
  const { isMonitoringEnabled, setMonitoringEnabled, selectedGpuId, setSelectedGpuId, pollingIntervalMs } =
    useUiStore();
  const [lastRefresh, setLastRefresh] = useState<string>("Initializing");
  const [notice, setNotice] = useState<{ message: string; tone: "good" | "warning" } | null>(null);

  // Monitoring polling with toggle control
  useEffect(() => {
    if (!isMonitoringEnabled) {
      return;
    }

    const refreshNow = async () => {
      await refresh();
      setLastRefresh(new Date().toLocaleTimeString());
    };

    void refreshNow();
    const interval = window.setInterval(() => {
      void refreshNow();
    }, pollingIntervalMs);

    return () => window.clearInterval(interval);
  }, [refresh, isMonitoringEnabled, pollingIntervalMs]);

  // Keyboard shortcuts for power users
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Skip if typing in an input
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Ctrl+R: Refresh dashboard
      if ((event.ctrlKey || event.metaKey) && event.key === "r") {
        event.preventDefault();
        if (!isMonitoringEnabled) {
          void refresh();
        }
      }

      // Ctrl+M: Toggle monitoring
      if ((event.ctrlKey || event.metaKey) && event.key === "m") {
        event.preventDefault();
        setMonitoringEnabled(!isMonitoringEnabled);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [refresh, isMonitoringEnabled, setMonitoringEnabled]);

  // Get selected GPU
  const selectedGpu = selectedGpuId ?? hardware?.gpu?.selectedId ?? hardware?.gpu?.all?.[0]?.id ?? null;
  const gpuForDisplay = hardware?.gpu?.all?.find((g) => g.id === selectedGpu) ?? null;

  const storage = hardware?.storage[0];
  const memoryUsage = hardware ? (hardware.memory.usedBytes / hardware.memory.totalBytes) * 100 : null;
  const storageUsage = storage ? ((storage.totalBytes - storage.freeBytes) / storage.totalBytes) * 100 : null;

  return (
    <AppShell>
      <main className="mx-auto grid min-h-screen max-w-[1440px] grid-rows-[auto_1fr] gap-4 px-5 py-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase text-cyan-200/80">
              <MonitorCog className="h-4 w-4" aria-hidden />
              First-time Windows setup
            </div>
            <h1 className="mt-1 text-3xl font-semibold tracking-normal text-white">Windows Setup Assistant</h1>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge tone={error ? "warning" : "good"}>{error ? "Needs attention" : "Connected"}</Badge>
            <MonitoringToggle
              isEnabled={isMonitoringEnabled}
              onToggle={setMonitoringEnabled}
              pollingIntervalMs={pollingIntervalMs}
            />
            {!isMonitoringEnabled ? (
              <Button variant="secondary" onClick={() => void refresh()} disabled={isLoading}>
                <Activity className="h-4 w-4" aria-hidden />
                {isLoading ? "Refreshing" : "Refresh"}
              </Button>
            ) : null}
          </div>
        </header>

        {(error || notice) && (
          <div className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground">
            {error ? <span className="text-amber-200">Refresh issue: {error}</span> : null}
            {error && notice ? <span className="px-2 text-white/30">|</span> : null}
            {notice ? (
              <span className={notice.tone === "good" ? "text-emerald-200" : "text-amber-200"}>{notice.message}</span>
            ) : null}
          </div>
        )}

        <section className="grid gap-4 xl:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {isLoading && !hardware ? (
                Array.from({ length: 4 }).map((_, i) => <MetricCardSkeleton key={i} />)
              ) : (
                <>
                  <MetricCard
                    title="CPU"
                    value={hardware?.cpu.name ?? "Unavailable"}
                    detail={`${formatPercent(hardware?.cpu.usagePercent)} usage / ${formatTemperature(hardware?.cpu.temperatureCelsius)}`}
                    usage={hardware?.cpu.usagePercent}
                  />
                  <MetricCard
                    title="GPU"
                    value={gpuForDisplay?.name ?? "Unavailable"}
                    detail={`${formatPercent(gpuForDisplay?.usagePercent)} usage`}
                    usage={gpuForDisplay?.usagePercent}
                    headerAction={
                      hardware?.gpu ? (
                        <GpuSelector
                          gpuList={hardware.gpu}
                          selectedGpuId={selectedGpu}
                          onSelectGpu={setSelectedGpuId}
                          compact
                        />
                      ) : null
                    }
                  />
                  <MetricCard
                    title="Memory"
                    value={
                      hardware
                        ? `${formatBytes(hardware.memory.usedBytes)} / ${formatBytes(hardware.memory.totalBytes)}`
                        : "Unavailable"
                    }
                    detail={`${formatPercent(memoryUsage)} used`}
                    usage={memoryUsage}
                  />
                  <MetricCard
                    title="Storage"
                    value={storage ? `${formatBytes(storage.freeBytes)} free` : "Unavailable"}
                    detail={storage ? `${storage.mount} ${storage.name}` : "Unavailable"}
                    usage={storageUsage}
                  />
                </>
              )}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {isLoading && !windowsStatus ? (
                <StatusPanelSkeleton />
              ) : (
                <StatusPanel checks={windowsStatus?.checks ?? []} />
              )}
              <ChecklistPanel items={checklist} />
            </div>

            {/* Storage and Hardware Details */}
            <div className="grid gap-4 lg:grid-cols-2">
              {hardware?.storage && <StoragePanel drives={hardware.storage} />}
              {hardware && <HardwareDetails cpu={hardware.cpu} gpuList={hardware.gpu} selectedGpuId={selectedGpu} />}
            </div>
          </div>

          <aside className="space-y-4">
            <motion.div
              className="rounded-lg border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <CalendarClock className="h-4 w-4 text-cyan-200" aria-hidden />
                Session
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-muted-foreground">Windows</p>
                  <p className="mt-1 truncate font-medium text-white">{hardware?.os.distro ?? "Loading"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Uptime</p>
                  <p className="mt-1 font-medium text-white">{formatUptime(hardware?.uptimeSeconds)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">BIOS</p>
                  <p className="mt-1 truncate font-medium text-white">{hardware?.bios.version ?? "Loading"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Battery</p>
                  <p className="mt-1 flex items-center gap-1 font-medium text-white">
                    <BatteryCharging className="h-3.5 w-3.5" aria-hidden />
                    {batterySummary(hardware?.battery)}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Last refresh: {lastRefresh}</p>
            </motion.div>
            <QuickActionsPanel api={api} onNotice={(message, tone) => setNotice({ message, tone })} />
            <ReportPanel api={api} onNotice={(message, tone) => setNotice({ message, tone })} />
            <motion.div
              className="rounded-lg border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="text-sm font-medium text-white">About</div>
              <p className="mt-2 text-xs text-muted-foreground">Windows Setup Assistant v0.1.0</p>
              <p className="mt-1 text-xs text-muted-foreground">Developer: Daniil Kuznietsov</p>
              <p className="mt-1 text-xs text-muted-foreground">Local-only diagnostics. No telemetry or cloud sync.</p>
            </motion.div>
          </aside>
        </section>
      </main>
    </AppShell>
  );
}
