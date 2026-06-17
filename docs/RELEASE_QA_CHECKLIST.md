# Release QA Checklist

Manual QA must be completed before wider public distribution of Windows Setup Assistant `v0.2.0-alpha`.

## 1. Pre-Test Environment

Record the test environment before starting:

- Windows version:
- Hardware type:
- Laptop or desktop:
- Admin or non-admin user:
- GPU setup:
- Battery availability:
- Previous app version installed or clean machine:

## 2. Installer Flow

- Launch installer.
- Confirm EULA appears only once.
- Confirm install scope page appears correctly.
- Confirm "All users" option works if permissions allow.
- Confirm "Only for me" option works.
- Confirm install location page works.
- Confirm installation completes.
- Confirm desktop shortcut is created if configured.
- Confirm Start Menu shortcut is created if configured.
- Confirm app launches after installation if that option exists.

## 3. First Launch

- App launches after installation.
- Dashboard renders.
- No blank window.
- No missing preload bridge.
- No user-visible crash.
- No broken layout.
- About section is accessible.

## 4. Core Dashboard Functionality

- CPU section renders.
- GPU section renders.
- GPU 1/GPU 2 selector works if multiple GPUs exist.
- RAM section renders.
- Storage section shows all available drives.
- Battery state displays correctly on laptop.
- Desktop without battery shows safe fallback.
- Uptime displays correctly.
- Windows version displays correctly.

## 5. Monitoring Behavior

- Live mode auto-refreshes.
- Paused mode stops polling.
- Refresh button is hidden in Live mode.
- Refresh button appears in Paused mode.
- Repeated Live/Pause switching does not create duplicated polling.
- Long runtime does not cause visible performance issues.

## 6. Setup Checklist

- Audio test action works.
- Browser check displays a useful status.
- Antivirus/Defender check displays a useful status.
- Windows Update check displays a useful status.
- Restore point check displays a useful status if implemented.
- Setup checklist statuses do not show `undefined` or `null` values.

## 7. Quick Actions

- Windows Update opens.
- Device Manager opens.
- Startup Apps opens.
- Installed Apps opens.
- Task Manager opens.
- Power Settings opens.

## 8. Reports

- Copy system summary.
- Export TXT.
- Export JSON.
- Exported files contain readable data.
- Unicode paths work if possible.

## 9. Uninstall

- Uninstall from Windows Settings.
- Uninstall from Start Menu if available.
- App files are removed.
- Shortcuts are removed.
- User data behavior is documented.

## 10. Reinstall / Upgrade

- Reinstall after uninstall.
- Install `v0.2.0-alpha` over existing `v0.1.0-alpha` if available.
- App still launches.
- Old shortcuts do not break.
- Installer does not show duplicated EULA.

## 11. Manual QA Result Template

| Area              | Result                       | Notes |
| ----------------- | ---------------------------- | ----- |
| Installer         | Not tested / Passed / Failed |       |
| First Launch      | Not tested / Passed / Failed |       |
| Dashboard         | Not tested / Passed / Failed |       |
| Monitoring        | Not tested / Passed / Failed |       |
| Reports           | Not tested / Passed / Failed |       |
| Uninstall         | Not tested / Passed / Failed |       |
| Reinstall/Upgrade | Not tested / Passed / Failed |       |
