import { cn } from "@/lib/utils";
import type { HealthStatus } from "@/types/system";

const statusClass: Record<HealthStatus, string> = {
  good: "bg-emerald-400 shadow-emerald-400/50",
  warning: "bg-amber-300 shadow-amber-300/50",
  critical: "bg-red-400 shadow-red-400/50",
  unknown: "bg-zinc-400 shadow-zinc-400/40",
};

export function StatusDot({ status, className }: { status: HealthStatus; className?: string }) {
  return <span className={cn("h-2.5 w-2.5 rounded-full shadow-[0_0_14px]", statusClass[status], className)} />;
}
