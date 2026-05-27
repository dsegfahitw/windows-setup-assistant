# Windows Setup Assistant

A lightweight Windows companion app for the first hour after reinstalling Windows. It combines essential PC information, setup health checks, quick access tools, and exportable system reports in a compact modern desktop dashboard.

The goal is not to clone CPU-Z or ship another heavy OEM utility. Windows Setup Assistant is intentionally small, readable, and useful.

Developer: **Daniil Kuznietsov**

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
- Setup checklist for GPU drivers, Windows updates, browser setup, restore point, audio testing, and antivirus readiness.
- Quick actions for Windows Update, Device Manager, Startup Apps, Installed Apps, Task Manager, and Power Settings.
- Copyable system summary plus TXT and JSON report export.
- Secure Electron preload bridge with typed IPC APIs.
- Compact dark UI built for 1280x720 and 1920x1080 displays.

## Tech Stack

- Electron
- React
- TypeScript
- Vite
- TailwindCSS
- shadcn/ui-style primitives
- Zustand
- Framer Motion
- systeminformation
- Vitest and React Testing Library
- electron-builder

## Installation

```powershell
npm install
```

This project was bootstrapped in an environment where `npm` was not on `PATH`, so a portable Node runtime may exist locally under `.tools/`. That folder is ignored and is not required if your system has Node.js installed normally.

## Development

```powershell
npm run dev
```

The dev script builds the Electron main/preload process once, starts Vite for the renderer, then opens Electron against the local Vite server.

Useful scripts:

```powershell
npm test
npm run typecheck
npm run build
npm run package
```

## Architecture

```text
electron/
  main/        Secure BrowserWindow and IPC registration
  preload/     Typed contextBridge API exposed as window.windowsAssistant
  services/    Windows, hardware, quick action, and report services

src/
  components/  Reusable dashboard and UI components
  layouts/     Application shell
  pages/       Dashboard page
  services/    Pure diagnostics and report formatting logic
  stores/      Zustand stores
  types/       Shared TypeScript contracts
  utils/       Formatting and class helpers
```

The renderer never gets direct Node access. It calls typed preload methods, and the Electron main process owns system reads, PowerShell commands, file export, clipboard access, and Windows quick actions.

## Privacy

Windows Setup Assistant processes system information locally. It does not upload diagnostics to a cloud service, does not include telemetry, and does not sell personal data. See [Privacy Policy](legal/PRIVACY_POLICY.md).

## Legal

- [EULA](legal/EULA.txt)
- [Privacy Policy](legal/PRIVACY_POLICY.md)
- [Disclaimer](legal/DISCLAIMER.md)
- [MIT License](LICENSE)

## Testing

The project follows a test-first workflow. Current coverage validates:

- diagnostics severity normalization
- setup checklist derivation
- TXT and JSON report formatting
- Zustand refresh behavior
- dashboard rendering with mocked preload APIs
- preload public API and IPC channel contract

Run:

```powershell
npm test
```

## Build and Release

Create a production build:

```powershell
npm run build
```

Create a Windows installer:

```powershell
npm run package
```

Release output is written to `release/`. The app is configured with `electron-builder` for a Windows NSIS installer.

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

## Contributing

Issues and pull requests are welcome. Keep changes focused, typed, tested, and aligned with the app philosophy: small, clear, useful, and calm.

## License

MIT. Copyright (c) 2026 Daniil Kuznietsov.

## Privacy & Legal

Windows Setup Assistant collects and processes system information entirely locally on your PC. No data is sent to remote servers, no personal information is collected, and no telemetry is performed. The application operates with full transparency and user control.

### Privacy Policy

- **Local Processing Only**: All system diagnostics and hardware queries execute locally
- **No Cloud Collection**: No data leaves your computer
- **No Telemetry**: Usage is never tracked or reported
- **No Personal Data Sharing**: Your system information is yours alone

For the full Privacy Policy, see [PRIVACY_POLICY.md](./PRIVACY_POLICY.md).

### End User License Agreement

The application is provided "as is" without warranty. For full terms, see [EULA.md](./EULA.md).

### Disclaimer

Windows Setup Assistant is a diagnostic and utility tool provided to help with Windows post-installation setup. Users assume full responsibility for their use of this application. See [DISCLAIMER.md](./DISCLAIMER.md) for details.
