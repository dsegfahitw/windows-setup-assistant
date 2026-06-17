import { AlertCircle, RefreshCw } from "lucide-react";
import React, { type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorCount: number;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
    this.setState((prev) => ({
      errorCount: prev.errorCount + 1,
    }));
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  override render() {
    if (this.state.hasError) {
      const isDevelopment = process.env.NODE_ENV === "development";

      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
          <Card className="w-full max-w-md border-red-500/20 bg-red-950/10">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <CardTitle>Something went wrong</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                The Windows Setup Assistant encountered an error and needs to recover.
              </p>

              {isDevelopment && this.state.error && (
                <div className="rounded bg-zinc-900 p-3">
                  <p className="font-mono text-xs text-red-300">{this.state.error.message}</p>
                  {this.state.error.stack && (
                    <pre className="mt-2 overflow-auto text-xs text-zinc-400">{this.state.error.stack}</pre>
                  )}
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={this.resetError}>
                  <RefreshCw className="h-4 w-4" />
                  Try again
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    window.location.reload();
                  }}
                >
                  Reload app
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                {this.state.errorCount > 1 && `Error occurred ${this.state.errorCount} times. `}
                If problems persist, restart the application.
              </p>
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}
