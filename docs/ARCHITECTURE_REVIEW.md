# Architecture Review

Windows Setup Assistant is split into Electron system access, typed preload IPC, pure renderer logic, and React presentation.

## Strengths

- Main process owns privileged Windows operations.
- Renderer uses a narrow typed preload API.
- Diagnostics and report formatting are pure and testable.
- Zustand store keeps polling logic separate from presentational components.
- Regression tests protect previously fixed packaged-app and installer issues.

## Current Boundaries

- `electron/main`: BrowserWindow creation and IPC handler registration.
- `electron/preload`: bridge contract for `window.windowsAssistant`.
- `electron/services`: systeminformation, PowerShell, quick actions, exports.
- `src/services`: pure diagnostics and report generation.
- `src/stores`: polling and UI preferences.
- `src/components`: reusable UI surfaces.

## Refactor Guidance

- Keep Windows side effects in Electron services.
- Keep renderer services pure where possible.
- Add new IPC methods through the shared preload API contract and regression tests.
- Keep dashboard UI compact; avoid adding feature state directly into large components when a store or focused component is clearer.

## Known Technical Debt

- Runtime preload is duplicated as checked-in CommonJS for packaged compatibility. Tests protect it, but a future build step could generate it from the typed preload source.
- Some Windows diagnostics are best-effort because non-admin machines restrict access to update and Defender details.
- Playwright Electron tests are smoke tests; deeper UI automation should be added only when the workflows stabilize.
- Code signing and manual installer GUI validation remain required before wider public distribution of `v0.2.0-alpha`.
