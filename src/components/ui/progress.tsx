import { cn } from "@/lib/utils";

interface ProgressProps {
  value?: number | null;
  className?: string;
}

export function Progress({ value, className }: ProgressProps) {
  const normalized = Math.min(Math.max(value ?? 0, 0), 100);

  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-white/10", className)}>
      <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${normalized}%` }} />
    </div>
  );
}
