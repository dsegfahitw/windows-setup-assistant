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

## Dependency Security Baseline

Security dependency migration for `v0.2.0-alpha` completed on 2026-06-17 using Node.js 22:

- `concurrently`: `10.0.3`
- `vite`: `8.0.16`
- `@vitejs/plugin-react`: `6.0.2`
- `vitest`: `4.1.9`
- `electron`: `42.4.1`
- `electron-builder`: `26.15.3`

Validation result:

```powershell
npm audit --audit-level=high
```

Current result: `found 0 vulnerabilities`.

## Remaining Security Work

- Add code signing before public distribution.
- Complete manual installer GUI install/uninstall QA before wider public distribution.
- Add dependency review in GitHub Actions if the repository becomes public.
- Consider stricter Content Security Policy once renderer asset loading is finalized.
