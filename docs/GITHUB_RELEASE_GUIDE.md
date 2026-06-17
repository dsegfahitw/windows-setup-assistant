# GitHub Release Guide

Use this guide to publish Windows Setup Assistant `v0.2.0-alpha`.

## 1. Confirm Branch and Status

```powershell
git status
git branch
```

Confirm the release branch contains only intended release-preparation changes.

## 2. Run Automated Validation

```powershell
npm run health-check
npm run test:e2e
npm run test:performance
npm run package
npm audit --audit-level=high
```

## 3. Run Manual QA

Complete:

```text
docs/RELEASE_QA_CHECKLIST.md
```

Do not claim manual installer testing is complete unless this checklist has actually been performed.

## 4. Generate Checksum

```powershell
npm run checksum:installer
```

Confirm these files exist:

```text
release/Windows Setup Assistant Setup 0.2.0.exe
release/Windows Setup Assistant Setup 0.2.0.exe.sha256
```

## 5. Create Git Tag

```powershell
git tag v0.2.0-alpha
git push origin v0.2.0-alpha
```

## 6. Create GitHub Release

- Title: `Windows Setup Assistant v0.2.0-alpha`
- Tag: `v0.2.0-alpha`
- Mark as pre-release.
- Paste release notes from `docs/RELEASE_NOTES_v0.2.0-alpha.md`.
- Upload `release/Windows Setup Assistant Setup 0.2.0.exe`.
- Upload `release/Windows Setup Assistant Setup 0.2.0.exe.sha256`.

## 7. Post-Release Verification

- Download installer from the GitHub Release.
- Verify checksum.
- Install on a clean Windows machine if possible.
- Run a smoke test:
  - App launches.
  - Dashboard renders.
  - Preload bridge works.
  - Export controls are visible.
  - Quick actions do not crash.

Manual QA remains required before wider public distribution.
