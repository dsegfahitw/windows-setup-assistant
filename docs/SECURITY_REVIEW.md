# Security Review

Windows Setup Assistant is a local desktop utility. It reads system information and opens native Windows tools, so Electron boundaries and IPC validation are mandatory.

## Current Electron Posture

- Renderer runs with `contextIsolation: true`.
- Renderer has `nodeIntegration: false`.
- BrowserWindow uses `sandbox: true`.
- Insecure content is disabled.
- New renderer windows are denied and external URLs are opened through Electron shell handling.
- Renderer access is limited to `window.windowsAssistant`.
- Runtime preload remains CommonJS (`electron/preload/index.cjs`) to preserve packaged app compatibility.

## IPC Rules

- Renderer must not call arbitrary channels.
- Quick action IDs are validated before dispatch.
- Report export formats are validated before file dialogs are opened.
- Main process owns all clipboard, file system, PowerShell, and Windows command execution.

## Automated Coverage

- `tests/regression/electronSecurity.test.ts` checks BrowserWindow security settings and IPC validation wiring.
- `tests/regression/preloadContract.test.ts` checks the public preload API contract.
- `tests/regression/packagedPreload.test.ts` protects the packaged `.cjs` preload path.

## Remaining Security Work

- Add code signing before public distribution.
- Add dependency review in GitHub Actions if the repository becomes public.
- Consider stricter Content Security Policy once renderer asset loading is finalized.
