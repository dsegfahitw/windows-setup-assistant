import { Clipboard, FileJson, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AssistantApi } from "@/types/preload";

export function ReportPanel({
  api,
  onNotice,
}: {
  api: AssistantApi;
  onNotice?: (message: string, tone: "good" | "warning") => void;
}) {
  const runReportAction = async (action: () => Promise<{ success: boolean; message: string }>) => {
    try {
      const result = await action();
      onNotice?.(result.message, result.success ? "good" : "warning");
    } catch (error) {
      onNotice?.(error instanceof Error ? error.message : "Report action failed.", "warning");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Report</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-2">
        <Button variant="outline" className="justify-start" onClick={() => void runReportAction(api.copySystemSummary)}>
          <Clipboard className="h-4 w-4" aria-hidden />
          Copy system summary
        </Button>
        <Button
          variant="outline"
          className="justify-start"
          onClick={() => void runReportAction(() => api.exportReport("txt"))}
        >
          <FileText className="h-4 w-4" aria-hidden />
          Export TXT
        </Button>
        <Button
          variant="outline"
          className="justify-start"
          onClick={() => void runReportAction(() => api.exportReport("json"))}
        >
          <FileJson className="h-4 w-4" aria-hidden />
          Export JSON
        </Button>
      </CardContent>
    </Card>
  );
}
