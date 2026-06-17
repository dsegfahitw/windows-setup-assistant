import * as React from "react";
import { cn } from "@/lib/utils";
import type { HealthStatus, SetupItemStatus } from "@/types/system";

const statusClasses: Record<HealthStatus | SetupItemStatus, string> = {
  good: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  warning: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  critical: "border-red-400/30 bg-red-400/10 text-red-200",
  unknown: "border-zinc-400/30 bg-zinc-400/10 text-zinc-200",
  complete: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  "needs-attention": "border-amber-400/30 bg-amber-400/10 text-amber-200",
  manual: "border-sky-400/30 bg-sky-400/10 text-sky-200",
  pending: "border-zinc-400/30 bg-zinc-400/10 text-zinc-200",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: HealthStatus | SetupItemStatus;
}

export function Badge({ className, tone = "unknown", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        statusClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
