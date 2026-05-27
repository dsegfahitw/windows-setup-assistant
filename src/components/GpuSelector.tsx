import { motion } from "framer-motion";
import { MonitorCog } from "lucide-react";
import type { GpuList } from "@/types/system";

interface GpuSelectorProps {
  gpuList: GpuList | null;
  selectedGpuId: string | null;
  onSelectGpu: (id: string) => void;
  compact?: boolean;
}

export function GpuSelector({ gpuList, selectedGpuId, onSelectGpu, compact = false }: GpuSelectorProps) {
  if (!gpuList || gpuList.all.length === 0) {
    return null;
  }

  // Only show selector if multiple GPUs
  if (gpuList.all.length <= 1) {
    return null;
  }

  const selected = selectedGpuId || gpuList.selectedId || gpuList.all[0]?.id;

  return (
    <div className="flex items-center gap-2">
      {compact ? null : <MonitorCog className="h-4 w-4 text-cyan-200/80" aria-hidden />}
      <div className={`flex gap-1 rounded-md bg-white/5 p-1 ${compact ? "max-w-[132px]" : ""}`}>
        {gpuList.all.map((gpu, idx) => (
          <motion.button
            key={gpu.id}
            onClick={() => onSelectGpu(gpu.id)}
            title={gpu.name}
            className={`whitespace-nowrap rounded text-xs font-medium transition ${
              selected === gpu.id
                ? "bg-cyan-500/80 text-white"
                : "text-muted-foreground hover:text-white hover:bg-white/10"
            } ${compact ? "px-2 py-0.5" : "px-3 py-1"}`}
            whileTap={{ scale: 0.95 }}
          >
            {gpuList.all.length > 1 ? `GPU ${idx + 1}` : gpu.name}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
