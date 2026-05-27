import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

interface MonitoringToggleProps {
  isEnabled: boolean;
  onToggle: (enabled: boolean) => void;
  pollingIntervalMs?: number;
}

export function MonitoringToggle({ isEnabled, onToggle, pollingIntervalMs = 10000 }: MonitoringToggleProps) {
  const intervalSeconds = (pollingIntervalMs / 1000).toFixed(0);

  return (
    <motion.button
      onClick={() => onToggle(!isEnabled)}
      className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${
        isEnabled
          ? "bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
          : "bg-gray-500/20 text-gray-300 hover:bg-gray-500/30"
      }`}
      whileTap={{ scale: 0.95 }}
      title={isEnabled ? `Monitoring every ${intervalSeconds}s` : "Monitoring paused"}
    >
      <motion.div
        className="relative"
        animate={isEnabled ? { opacity: [1, 0.5, 1] } : { opacity: 0.5 }}
        transition={isEnabled ? { duration: 1.5, repeat: Infinity } : { duration: 0 }}
      >
        <BarChart3 className="h-4 w-4" aria-hidden />
      </motion.div>
      <span>{isEnabled ? "Live" : "Paused"}</span>
    </motion.button>
  );
}
