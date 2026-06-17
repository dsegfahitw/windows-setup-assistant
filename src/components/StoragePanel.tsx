import { motion } from "framer-motion";
import { HardDrive, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatBytes, formatPercent } from "@/utils/format";
import type { StorageDrive } from "@/types/system";

interface StoragePanelProps {
  drives: StorageDrive[];
}

function getDriveTypeIcon(type?: string | null) {
  if (type === "SSD" || type === "NVMe") {
    return <Zap className="h-4 w-4 text-yellow-400" aria-hidden />;
  }
  return <HardDrive className="h-4 w-4 text-blue-400" aria-hidden />;
}

function getDriveTypeLabel(type?: string | null): string {
  if (type === "SSD") return "SSD";
  if (type === "NVMe") return "NVMe";
  if (type === "HDD") return "HDD";
  return "Disk";
}

export function StoragePanel({ drives }: StoragePanelProps) {
  if (drives.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Storage</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {drives.map((drive, idx) => {
          const usagePercent =
            drive.totalBytes > 0 ? ((drive.totalBytes - drive.freeBytes) / drive.totalBytes) * 100 : 0;
          const usedBytes = drive.totalBytes - drive.freeBytes;

          return (
            <motion.div
              key={`${drive.mount}-${idx}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-md border border-white/8 bg-white/[0.03] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    {getDriveTypeIcon(drive.type)}
                    <span className="text-sm font-medium text-white">{drive.mount}</span>
                    <Badge tone="good" className="text-xs">
                      {getDriveTypeLabel(drive.type)}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatBytes(usedBytes)} / {formatBytes(drive.totalBytes)} ({formatPercent(usagePercent)} used)
                  </p>
                  <Progress className="mt-2" value={usagePercent} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}
