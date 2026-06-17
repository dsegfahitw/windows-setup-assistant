# Testing Guide - Windows Setup Assistant

## Quick Start for Testers

### Installation

```powershell
npm install
```

### Development Mode

```powershell
npm run dev
```

### Run Tests

```powershell
npm test
npm test:watch  # Watch mode
```

### Type Checking

```powershell
npm run typecheck
```

### Build for Production

```powershell
npm run build
npm run package  # Creates Windows installer
```

---

## Manual Testing Checklist

### 1. Initial Launch

- [ ] App starts within 3 seconds
- [ ] Dashboard loads with skeleton loaders
- [ ] Data populates after 2-3 seconds
- [ ] No console errors in dev tools
- [ ] Window title shows "Windows Setup Assistant"

### 2. System Information Display

- **CPU Section**
  - [ ] CPU name displays correctly
  - [ ] Usage percentage updates
  - [ ] Temperature shows (or N/A if unavailable)
- **GPU Section**
  - [ ] GPU name shows (or "Unavailable" on integrated-only systems)
  - [ ] Usage percentage displays
  - [ ] Graceful handling if no discrete GPU
- **Memory Section**
  - [ ] Used/Total bytes display correctly
  - [ ] Percentage bar fills appropriately
  - [ ] Values are reasonable (not 0 or >100%)
- **Storage Section**
  - [ ] Primary drive (usually C:) shows
  - [ ] Free space is accurate vs Windows Explorer
  - [ ] Percentage matches actual usage

### 3. Windows Status Panel

Test each status check:

- [ ] **Activation**: Shows "good" or "warning"
- [ ] **Windows Defender**: Correct detection of antivirus status
- [ ] **Internet**: Detects connection correctly
- [ ] **Pending Restart**: Shows if update restart pending
- [ ] **Drivers**: Detects missing driver devices
- [ ] **Windows Update**: Shows service status
- [ ] **Disk Space**: Critical/Warning/Good based on free space

### 4. Setup Checklist Panel

- [ ] Checklist items display
- [ ] Status badges show complete/needs-attention/manual/pending
- [ ] Items are relevant to current system state

### 5. Quick Actions Panel

- [ ] Windows Update button opens Settings → Update
- [ ] Device Manager button opens devmgmt.msc
- [ ] Startup Apps opens Settings → Startup
- [ ] Installed Apps opens Settings → Apps & Features
- [ ] Task Manager opens taskmgr.exe
- [ ] Power Settings opens Settings → Power
- [ ] No action can be triggered twice simultaneously (disabled state)
- [ ] Loading spinner shows during action

### 6. Report Export

- **Copy System Summary**
  - [ ] Button responsive
  - [ ] Copies to clipboard successfully
  - [ ] Success message displays
- **Export TXT**
  - [ ] File dialog appears
  - [ ] Save location is configurable
  - [ ] File saves with proper extension
  - [ ] Content is readable and well-formatted
  - [ ] Timestamps included
- **Export JSON**
  - [ ] File saves with .json extension
  - [ ] Valid JSON format (can be parsed)
  - [ ] Contains all hardware data
  - [ ] Contains all Windows status checks
  - [ ] Schema version included

### 7. Refresh & Auto-Update

- [ ] Manual refresh button works (Ctrl+R)
- [ ] Auto-refresh every 10 seconds
- [ ] "Last refresh" timestamp updates
- [ ] Refresh state shows loading spinner
- [ ] Refresh disabled during active refresh

### 8. Error Handling

- **Simulate Errors**
  - [ ] Disconnect internet → Internet check shows critical
  - [ ] Disable Defender → Defender check shows warning
  - [ ] Minimize/restore window → No crashes
  - [ ] Rapid clicking → No double-triggered actions
  - [ ] Throw error in console → Error boundary catches it

- **Error Recovery**
  - [ ] Error messages display clearly
  - [ ] "Try Again" button works
  - [ ] "Reload App" button restarts application
  - [ ] No stale data remains

### 9. UI/UX Quality

- [ ] Smooth animations on component load
- [ ] Status badges have appropriate colors
  - ✅ Green for "good"
  - ⚠️ Yellow for "warning"
  - 🔴 Red for "critical"
  - ⚪ Gray for "unknown"
- [ ] Dark theme is comfortable for extended viewing
- [ ] No text overflow or truncation issues
- [ ] Tooltips show on truncated text
- [ ] Icons are clear and meaningful

### 10. Keyboard Shortcuts

- [ ] Ctrl+R refreshes dashboard (prevents default refresh)
- [ ] Shortcuts don't trigger inside text inputs
- [ ] Status message confirms shortcut action

### 11. Responsiveness

Test on different window sizes:

- [ ] **Compact (1100x700)**: All elements visible, no overlap
- [ ] **Standard (1280x800)**: Dashboard displays optimally
- [ ] **Large (1920x1080)**: Grid expands properly
- [ ] **Resize**: Layout adapts smoothly
- [ ] **Maximize**: Fills screen, content centered

### 12. Performance

- [ ] Startup time < 3 seconds
- [ ] No UI lag during refresh
- [ ] No memory growth over 30 minutes
- [ ] CPU usage minimal at idle
- [ ] Animations smooth (60 FPS)

### 13. Battery Impact

- [ ] 10-second polling interval (observe resource usage)
- [ ] CPU/RAM minimal during idle monitoring
- [ ] No constant disk access

### 14. Edge Cases

- **Systems Without GPU**
  - [ ] GPU card shows "Unavailable"
  - [ ] No errors in console
- **Systems Without Battery**
  - [ ] Battery shows "Desktop"
  - [ ] No percentage displayed
- **Low Disk Space**
  - [ ] Disk check shows critical
  - [ ] Percentage displays >90%
- **Multiple Storage Drives**
  - [ ] First (primary) drive shown
  - [ ] Status based on largest problem
- **Virtual Machines**
  - [ ] All data displays (may show generic names)
  - [ ] No crashes on VM hardware

---

## Automated Testing

### Run All Tests

```powershell
npm test
```

### Test Coverage

Tests validate:

- ✅ Disk space normalization (critical <10%, warning <20%)
- ✅ Status summarization (highest severity wins)
- ✅ Setup checklist derivation
- ✅ Report formatting (TXT and JSON)
- ✅ Zustand store refresh behavior
- ✅ Dashboard rendering with mocked APIs
- ✅ Preload API contract
- ✅ IPC channel naming

### Adding New Tests

```typescript
// tests/myfeature.test.ts
import { describe, expect, it } from "vitest";

describe("my feature", () => {
  it("does something", () => {
    expect(true).toBe(true);
  });
});
```

---

## Debugging

### Enable Detailed Logging

Edit `electron/main/index.ts` to add logging:

```typescript
console.log("Hardware snapshot:", snapshot);
console.log("Windows status:", status);
```

### DevTools

Press `F12` in dev mode to open Chrome DevTools

- Console: See errors and logs
- Network: Monitor IPC calls
- Performance: Profile rendering

### PowerShell Commands

Test commands directly:

```powershell
# Windows activation
(Get-CimInstance -ClassName SoftwareLicensingProduct | Where-Object { $_.PartialProductKey -and $_.LicenseStatus -eq 1 } | Select-Object -First 1 -ExpandProperty LicenseStatus)

# Defender status
Get-MpComputerStatus | Select-Object AMServiceEnabled,AntivirusEnabled,RealTimeProtectionEnabled
```

---

## Bug Reporting Template

```markdown
### Description

Brief description of the issue

### Steps to Reproduce

1. Step one
2. Step two
3. Step three

### Expected Behavior

What should happen

### Actual Behavior

What actually happened

### Environment

- Windows Version: Windows 10/11
- App Version: 0.1.0
- Date/Time: YYYY-MM-DD HH:MM UTC

### Screenshots/Logs

Include relevant screenshots or console logs
```

---

## Performance Baselines

Target metrics:

- **Startup Time**: < 3 seconds
- **Refresh Time**: < 1 second
- **Memory Usage**: < 150 MB idle
- **CPU Usage**: < 5% idle
- **Frame Rate**: 60 FPS smooth animations

---

## Known Issues

### Current

- Temperature monitoring requires WMI support (not available in some VMs)
- GPU detection limited to devices recognized by systeminformation

### Resolved

- ✅ Sandbox mode security
- ✅ Polling interval performance
- ✅ Error boundary crash recovery
- ✅ Multi-DNS internet detection

---

## Release Checklist

Before release:

- [ ] All tests passing
- [ ] No TypeScript errors
- [ ] Build completes successfully
- [ ] Installer builds without errors
- [ ] Manual testing checklist complete
- [ ] No console warnings or errors
- [ ] Performance baselines met
- [ ] Security audit passed
- [ ] Documentation updated
- [ ] CHANGELOG updated
