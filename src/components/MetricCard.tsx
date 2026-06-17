import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { ReactNode } from "react";

interface MetricCardProps {
  title: string;
  value: string;
  detail: string;
  usage?: number | null | undefined;
  headerAction?: ReactNode;
}

export function MetricCard({ title, value, detail, usage, headerAction }: MetricCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle>{title}</CardTitle>
          {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
        </CardHeader>
        <CardContent>
          <div className="truncate text-xl font-semibold text-white" title={value}>
            {value}
          </div>
          <div className="mt-1 truncate text-xs text-muted-foreground" title={detail}>
            {detail}
          </div>
          {typeof usage === "number" ? <Progress className="mt-4" value={usage} /> : null}
        </CardContent>
      </Card>
    </motion.div>
  );
}
