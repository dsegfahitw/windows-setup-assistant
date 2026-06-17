# Windows Setup Assistant v0.2.0-alpha

## Overview

`v0.2.0-alpha` is the second alpha release of Windows Setup Assistant. This release focuses on production hardening, security dependency migration, automated testing, CI/CD, documentation, packaging validation, and responsible release preparation.

## Main Changes

- Added production engineering hardening.
- Upgraded Electron, electron-builder, Vite, Vitest, `@vitejs/plugin-react`, and concurrently.
- Reached a clean high-level npm audit result.
- Expanded automated QA with unit, integration, regression, Electron smoke, and performance checks.
- Added GitHub Actions CI and release validation workflows.
- Documented performance baseline and security posture.
- Added release QA checklist, GitHub release guide, and installer checksum generation.

## Validation Status

- `npm audit --audit-level=high`: 0 vulnerabilities.
- `npm run health-check`: passed.
- `npm run test:e2e`: passed.
- `npm run test:performance`: passed.
- `npm run package`: passed.
- Installer generated successfully.

## Current Baseline

- Startup marker: 882 ms.
- Approximate working set: 8 MB.
- Installer size: 103,981,251 bytes.

## Known Limitations

- Manual installer GUI install/uninstall testing is still required before wider distribution.
- Some Windows diagnostics are best-effort because Windows permissions and system configuration vary.
- Code signing is not yet configured.
- A stricter Content Security Policy may be added later.
- Performance tests are regression-oriented, not lab benchmarks.

## Installer

Expected file:

```text
Windows Setup Assistant Setup 0.2.0.exe
```

Checksum:

```text
SHA256: 1C53E8D5CED3774FAFFBEB20F8F3B2ED79832658F85562192D54EF623AA59C64
```

## Alpha Disclaimer

This is an alpha release intended for testing and portfolio/open-source demonstration. Users should expect possible bugs.
