# Windows Setup Assistant

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A lightweight Windows companion app for the first hour after reinstalling Windows. It combines essential PC information, setup health checks, quick access tools, and exportable system reports in a compact modern desktop dashboard.

Developer: **Daniil Kuznietsov**

## Release Status

Current version: `v0.2.0-alpha`.

This is the second alpha release. It includes production hardening, security dependency upgrades, automated QA improvements, release documentation, and packaging validation. Automated validation currently passes, but manual installer GUI install/uninstall testing must still be completed before wider public distribution.

Release artifacts are available from [GitHub Releases](https://github.com/dsegfahitw/windows-setup-assistant/releases/tag/v0.2.0-alpha).
## Screenshots

<img width="1160" height="1024" alt="dashboard" src="https://github.com/user-attachments/assets/bd298ffe-8355-4641-8c3d-7b793de9a40c" />

<img width="1125" height="971" alt="status" src="https://github.com/user-attachments/assets/e966d566-6ed7-460d-b78d-1fe64ca89725" />

<img width="1919" height="987" alt="checklist" src="https://github.com/user-attachments/assets/70d8f76e-bd73-44f4-b92b-1afdb70a40f6" />

## Features

- Live hardware overview for CPU, GPU, memory, storage, motherboard, BIOS, OS, uptime, and battery state.
- GPU selector for integrated/discrete and multi-GPU systems.
- Live monitoring toggle to pause polling and reduce background usage.
- Expanded CPU/GPU detail panels and all-drive storage cards.
- Windows setup checks for activation, updates, Defender, pending restart, drivers, internet, and disk space.
- Setup checklist for drivers, updates, browser setup, restore point, audio testing, and antivirus readiness.
- Quick actions for Windows Update, Device Manager, Startup Apps, Installed Apps, Task Manager, and Power Settings.
- Copyable system summary plus TXT and JSON report export.
- Secure Electron preload bridge with typed IPC APIs.

## Tech Stack

- Electron, React, TypeScript, Vite
- TailwindCSS, shadcn/ui-style primitives, Framer Motion
- Zustand for UI/system state
- systeminformation for hardware data
- Vitest, React Testing Library, Playwright Electron smoke tests
- ESLint, Prettier, Husky, GitHub Actions
- electron-builder NSIS packaging

## Development Setup

```powershell
npm install
npm run dev
```

The dev script builds the Electron main/preload process once, starts Vite for the renderer, then opens Electron against the local Vite server. A portable Node runtime may exist under `.tools/` in local development; it is ignored and not required when Node.js is installed normally.

## Quality Commands

```powershell
npm run lint
npm run format:check
npm run typecheck
npm run test:unit
npm run test:integration
npm run test:regression
npm run test:e2e
npm run test:performance
npm run build
npm run package
npm run checksum:installer
npm run health-check
```

`health-check` is the default local quality gate: lint, format check, typecheck, unit/integration/regression tests, and production build.

## Testing

- `tests/unit`: pure logic and service mapping tests.
- `tests/integration`: React/Zustand behavior with mocked preload APIs.
- `tests/regression`: fixed-bug guardrails for preload, packaging paths, Vite base, installer EULA, and Electron security posture.
- `tests/e2e`: Playwright Electron smoke tests for launch, preload IPC, dashboard rendering, GPU selector, monitoring toggle, storage, and report controls.
- `tests/performance`: startup, memory, and monitoring regression checks with JSON reports under `.artifacts/performance`.

## CI/CD

GitHub Actions run on Windows:

- `ci.yml`: install, lint, format check, typecheck, unit/integration/regression tests, build, Electron smoke E2E, and performance checks.
- `release-validation.yml`: builds the NSIS installer and uploads release artifacts.

Local Git hooks are managed by Husky:

- Pre-commit: lint, format check, typecheck.
- Pre-push: full Vitest suite.

CI is authoritative; local hook bypasses do not bypass repository quality gates.

## Architecture

```text
electron/
  main/        Secure BrowserWindow and IPC registration
  preload/     Typed contextBridge API exposed as window.windowsAssistant
  services/    Windows, hardware, quick action, and report services

src/
  components/  Dashboard and UI components
  layouts/     Application shell
  pages/       Dashboard page
  services/    Pure diagnostics and report formatting logic
  stores/      Zustand stores
  types/       Shared TypeScript contracts
  utils/       Formatting, IPC validation, and helpers

tests/
  unit/
  integration/
  regression/
  e2e/
  performance/
```

The renderer has no direct Node access. It calls the preload API, and the Electron main process owns system reads, PowerShell commands, clipboard access, file export, and Windows quick actions.

## Security

The app follows Electron security defaults:

- `contextIsolation: true`
- `nodeIntegration: false`
- `sandbox: true`
- typed preload bridge only
- denied untrusted new-window creation
- runtime IPC input validation for quick actions and report export formats

The current dependency security baseline is clean under `npm audit --audit-level=high` after upgrading Electron, electron-builder, Vite, Vitest, the React Vite plugin, and concurrently to pinned migration targets.

See [Security Review](docs/SECURITY_REVIEW.md).

## Performance Testing

Performance tests track startup time, process memory, and monitoring toggle behavior. They are regression-oriented checks, not lab benchmarks. Reports are written to `.artifacts/performance`.

See [Performance Testing](docs/PERFORMANCE_TESTING.md).

## Build and Release

```powershell
npm run build
npm run package
npm run checksum:installer
```

Release output is written to `release/`. The Windows installer is configured with electron-builder and NSIS. For `v0.2.0-alpha`, the expected installer output is `release/Windows Setup Assistant Setup 0.2.0.exe`, with a matching `.sha256` checksum file generated by `npm run checksum:installer`.

See [Release QA Checklist](docs/RELEASE_QA_CHECKLIST.md), [Release Notes](docs/RELEASE_NOTES_v0.2.0-alpha.md), and [GitHub Release Guide](docs/GITHUB_RELEASE_GUIDE.md).

## Legal

- [EULA](legal/EULA.txt)
- [Privacy Policy](legal/PRIVACY_POLICY.md)
- [Disclaimer](legal/DISCLAIMER.md)
- [MIT License](LICENSE)

Windows Setup Assistant processes system information locally. It does not upload diagnostics to a cloud service, does not include telemetry, and does not sell personal data.

## Contributing

Keep changes focused, typed, tested, and aligned with the project philosophy: small, clear, useful, and maintainable. See [Quality Gate](docs/QUALITY_GATE.md) and [Architecture Review](docs/ARCHITECTURE_REVIEW.md).

## Roadmap

- Portable mode
- Tray mode and compact widget view
- Startup impact analyzer
- Temperature alerts and notifications
- Driver updater workflow
- Plugin system for custom setup checks
- AI recommendations for post-install next steps
- Optional cloud sync for checklist state
- Lightweight benchmark snapshots

## License

MIT. Copyright (c) 2026 Daniil Kuznietsov.
