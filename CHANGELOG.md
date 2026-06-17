# Changelog

All notable changes to Windows Setup Assistant are documented in this file.

## [v0.2.0-alpha] - 2026-06-17

This is the second alpha release. It focuses on production hardening, security dependency migration, automated QA, release documentation, and responsible release preparation.

### Added

- Production engineering hardening.
- ESLint and Prettier quality tooling.
- Stricter TypeScript configuration.
- Vitest unit, integration, and regression test structure.
- Playwright Electron smoke testing.
- Performance regression testing.
- GitHub Actions CI workflow.
- Release validation workflow.
- Husky pre-commit and pre-push hooks.
- Documentation for quality gate, security review, performance testing, and architecture review.
- Release QA checklist and GitHub release guide.
- SHA256 installer checksum generation script.

### Changed

- Upgraded Electron, Vite, Vitest, electron-builder, `@vitejs/plugin-react`, and concurrently.
- Updated electron-builder config for builder 26 compatibility.
- Improved security dependency baseline.
- Improved README and technical documentation.
- Preserved secure Electron architecture and CommonJS runtime preload compatibility.

### Fixed

- Resolved high-level npm audit vulnerabilities.
- Preserved installer script compatibility after dependency upgrades.
- Preserved Electron security regression coverage.

### Validation

- `npm audit --audit-level=high`: 0 vulnerabilities.
- `npm run health-check`: passed.
- `npm run test:e2e`: passed.
- `npm run test:performance`: passed.
- `npm run package`: passed.

### Known Limitations

- Manual installer GUI install/uninstall validation is still required before wider public distribution.
- Code signing is not configured.
- Some Windows diagnostics remain best-effort on restricted or non-admin systems.

## [v0.1.0-alpha] - Initial MVP

Initial alpha release focused on the Windows Setup Assistant MVP.

### Added

- Windows system dashboard.
- CPU/GPU overview.
- GPU selector.
- Storage overview.
- Battery and uptime display.
- Setup checklist.
- Live/Pause monitoring toggle.
- Report export.
- NSIS installer.
- Legal documents.

---

## Future Enhancements

- Portable mode.
- Tray mode and compact widget view.
- Startup impact analyzer.
- Temperature alerts and notifications.
- Driver updater workflow.
- Plugin system for custom setup checks.
- AI recommendations for post-install setup.
- Optional cloud sync for checklist state.
- Lightweight benchmark snapshots.
