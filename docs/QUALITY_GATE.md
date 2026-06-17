# Quality Gate

No change should be merged unless the automated quality gate passes.

## Required Local Checks

```powershell
npm run lint
npm run format:check
npm run typecheck
npm run test:unit
npm run test:integration
npm run test:regression
npm run build
```

`npm run health-check` runs the default local gate in one command.

Release candidates such as `v0.2.0-alpha` also require:

```powershell
npm run test:e2e
npm run test:performance
npm run package
npm audit --audit-level=high
npm run checksum:installer
```

Manual installer GUI install/uninstall QA must be completed before wider public distribution.

## Pull Request Requirements

- CI must pass on Windows.
- Release validation must pass for changes that affect Electron, packaging, preload, installer scripts, or build configuration.
- Bug fixes should include a regression test in `tests/regression` when practical.
- New service logic should include unit coverage.
- UI behavior changes should include integration or Electron smoke coverage.

## Git Hooks

Husky runs:

- Pre-commit: lint, format check, typecheck.
- Pre-push: Vitest suite.

Hooks are a local safety net. GitHub Actions remain the authoritative gate.
