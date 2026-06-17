import { CheckCircle2, Circle, CircleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { titleCaseStatus } from "@/utils/format";
import type { SetupChecklistItem } from "@/types/system";

function ChecklistIcon({ status }: Pick<SetupChecklistItem, "status">) {
  if (status === "complete") {
    return <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden />;
  }

  if (status === "needs-attention") {
    return <CircleAlert className="h-4 w-4 text-amber-300" aria-hidden />;
  }

  return <Circle className="h-4 w-4 text-sky-300" aria-hidden />;
}

export function ChecklistPanel({ items }: { items: SetupChecklistItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Setup Checklist</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-start gap-3 rounded-md border border-white/8 bg-white/[0.03] p-3">
            <div className="mt-0.5">
              <ChecklistIcon status={item.status} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-medium text-white">{item.label}</p>
                <Badge tone={item.status}>{titleCaseStatus(item.status)}</Badge>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
