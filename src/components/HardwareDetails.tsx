import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Cpu, MonitorCog } from "lucide-react";
import { useState } from "react";
import { formatBytes } from "@/utils/format";
import type { CpuInfo, GpuList } from "@/types/system";

interface HardwareDetailsProps {
  cpu: CpuInfo;
  gpuList: GpuList | null;
  selectedGpuId?: string | null;
}

function DetailRow({ label, value }: { label: string; value: string | number | null | undefined }) {
  if (value === null || value === undefined) {
    return null;
  }

  return (
    <div className="flex justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}

function formatMHz(value: number | null | undefined): string | null {
  return typeof value === "number" && Number.isFinite(value) ? `${value} MHz` : null;
}

export function HardwareDetails({ cpu, gpuList, selectedGpuId }: HardwareDetailsProps) {
  const [cpuExpanded, setCpuExpanded] = useState(false);
  const [gpuExpanded, setGpuExpanded] = useState(false);

  const selectedGpu = gpuList?.all.find((g) => g.id === (selectedGpuId || gpuList.selectedId));

  return (
    <div className="space-y-2">
      {/* CPU Details */}
      <motion.div
        className="rounded-md border border-white/10 bg-white/[0.04] p-3 cursor-pointer hover:bg-white/[0.06] transition"
        onClick={() => setCpuExpanded(!cpuExpanded)}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-cyan-300" aria-hidden />
            <span className="text-sm font-medium text-white">CPU Information</span>
          </div>
          <motion.div animate={{ rotate: cpuExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
          </motion.div>
        </div>

        <AnimatePresence>
          {cpuExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-2 space-y-1 border-t border-white/8 pt-2"
            >
              <DetailRow label="Model" value={cpu.name} />
              <DetailRow label="Codename" value={cpu.codename} />
              <DetailRow label="Cores" value={cpu.cores} />
              <DetailRow label="Threads" value={cpu.threads} />
              <DetailRow label="Architecture" value={cpu.architecture} />
              <DetailRow label="Socket" value={cpu.socket} />
              <DetailRow label="Process Node" value={cpu.processNode} />
              <DetailRow label="Base Clock" value={formatMHz(cpu.baseClockMHz)} />
              <DetailRow label="Boost Clock" value={formatMHz(cpu.boostClockMHz)} />
              <DetailRow label="Current Clock" value={formatMHz(cpu.currentFrequencyMHz)} />
              <DetailRow label="TDP" value={cpu.tdpWatts ? `${cpu.tdpWatts} W` : null} />
              <DetailRow
                label="Virtualization"
                value={
                  typeof cpu.virtualization === "boolean" ? (cpu.virtualization ? "Supported" : "Unavailable") : null
                }
              />
              <DetailRow label="L1 Cache" value={cpu.cache?.l1Bytes ? formatBytes(cpu.cache.l1Bytes) : null} />
              <DetailRow label="L2 Cache" value={cpu.cache?.l2Bytes ? formatBytes(cpu.cache.l2Bytes) : null} />
              <DetailRow label="L3 Cache" value={cpu.cache?.l3Bytes ? formatBytes(cpu.cache.l3Bytes) : null} />
              <DetailRow label="Cache" value={cpu.cacheSizeMB ? `${cpu.cacheSizeMB.toFixed(1)} MB` : null} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* GPU Details */}
      {selectedGpu && (
        <motion.div
          className="rounded-md border border-white/10 bg-white/[0.04] p-3 cursor-pointer hover:bg-white/[0.06] transition"
          onClick={() => setGpuExpanded(!gpuExpanded)}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MonitorCog className="h-4 w-4 text-cyan-300" aria-hidden />
              <span className="text-sm font-medium text-white">GPU Information</span>
            </div>
            <motion.div animate={{ rotate: gpuExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
            </motion.div>
          </div>

          <AnimatePresence>
            {gpuExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-2 space-y-1 border-t border-white/8 pt-2"
              >
                <DetailRow label="Model" value={selectedGpu.name} />
                <DetailRow label="Vendor" value={selectedGpu.vendor} />
                <DetailRow label="VRAM" value={selectedGpu.vramBytes ? formatBytes(selectedGpu.vramBytes) : null} />
                <DetailRow
                  label="VRAM Used"
                  value={selectedGpu.vramUsedBytes ? formatBytes(selectedGpu.vramUsedBytes) : null}
                />
                <DetailRow label="Memory Type" value={selectedGpu.memoryType} />
                <DetailRow
                  label="Bus Width"
                  value={selectedGpu.busWidthBits ? `${selectedGpu.busWidthBits}-bit` : null}
                />
                <DetailRow
                  label="Core Clock"
                  value={formatMHz(selectedGpu.coreClockMHz ?? selectedGpu.clockSpeedMHz)}
                />
                <DetailRow label="Memory Clock" value={formatMHz(selectedGpu.memoryClockMHz)} />
                <DetailRow label="Driver Version" value={selectedGpu.driverVersion} />
                <DetailRow label="DirectX" value={selectedGpu.directXVersion} />
                <DetailRow
                  label="CUDA"
                  value={
                    typeof selectedGpu.cudaSupport === "boolean"
                      ? selectedGpu.cudaSupport
                        ? "Supported"
                        : "Unavailable"
                      : null
                  }
                />
                <DetailRow
                  label="OpenCL"
                  value={
                    typeof selectedGpu.openClSupport === "boolean"
                      ? selectedGpu.openClSupport
                        ? "Supported"
                        : "Unavailable"
                      : null
                  }
                />
                <DetailRow label="PCIe / Bus" value={selectedGpu.pcieGeneration} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
