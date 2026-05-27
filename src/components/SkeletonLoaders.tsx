import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function MetricCardSkeleton() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="h-5 w-20 animate-pulse rounded bg-white/10" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="h-6 w-24 animate-pulse rounded bg-white/10" />
        <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
        <div className="h-2 w-full animate-pulse rounded bg-white/10" />
      </CardContent>
    </Card>
  );
}

export function StatusPanelSkeleton() {
  return (
    <Card>
      <CardHeader>
        <div className="h-5 w-24 animate-pulse rounded bg-white/10" />
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2 rounded-md border border-white/8 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
              <div className="h-5 w-12 animate-pulse rounded bg-white/10" />
            </div>
            <div className="h-3 w-48 animate-pulse rounded bg-white/10" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
