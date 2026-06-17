# Performance Testing

Performance checks are designed to catch regressions, not to produce laboratory-grade benchmarks.

## Covered Metrics

- Startup time until the dashboard is visible.
- Approximate Electron process working set on Windows.
- Live monitoring pause/resume behavior.
- Manual refresh visibility while monitoring is paused.

## Run

```powershell
npm run test:performance
```

The suite builds the app, launches Electron through Playwright, and writes a JSON report under:

```text
.artifacts/performance/startup-report.json
```

The `.artifacts` directory is intentionally ignored.

## Thresholds

Current thresholds are intentionally generous:

- Startup: under 30 seconds.
- Working set: under 500 MB when measurable.

These thresholds should be tightened after collecting stable data on target Windows 10/11 machines.
