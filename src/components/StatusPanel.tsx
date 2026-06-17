import { StatusDot } from "@/components/StatusDot";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { titleCaseStatus } from "@/utils/format";
import type { WindowsStatusCheck } from "@/types/system";

export function StatusPanel({ checks }: { checks: WindowsStatusCheck[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Windows Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {checks.map((check) => (
          <div
            key={check.id}
            className="flex items-start justify-between gap-3 rounded-md border border-white/8 bg-white/[0.03] p-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <StatusDot status={check.status} />
                <p className="truncate text-sm font-medium text-white">{check.label}</p>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{check.detail}</p>
            </div>
            <Badge tone={check.status}>{titleCaseStatus(check.status)}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
