!pragma warning disable 6010

!macro licensePage
  !ifdef MUI_PAGE_CUSTOMFUNCTION_PRE
    !undef MUI_PAGE_CUSTOMFUNCTION_PRE
  !endif
  !define MUI_PAGE_CUSTOMFUNCTION_PRE WsaLicensePagePre
  !insertmacro MUI_PAGE_LICENSE "${PROJECT_DIR}\legal\EULA.txt"

  Function WsaLicensePagePre
    ${If} ${isUpdated}
    ${OrIf} ${UAC_IsInnerInstance}
      Abort
    ${EndIf}
  FunctionEnd
!macroend

!macro customUnInstall
  RMDir /r "$APPDATA\Windows Setup Assistant"
  RMDir /r "$APPDATA\windows-setup-assistant"
  RMDir /r "$LOCALAPPDATA\Windows Setup Assistant"
  RMDir /r "$LOCALAPPDATA\windows-setup-assistant"
  RMDir /r "$LOCALAPPDATA\com.windowssetupassistant.app"

  DeleteRegKey HKCU "Software\Windows Setup Assistant"
  DeleteRegKey HKCU "Software\windows-setup-assistant"
  DeleteRegKey HKCU "Software\com.windowssetupassistant.app"

  SetRegView 64
  DeleteRegKey HKLM "Software\Windows Setup Assistant"
  DeleteRegKey HKLM "Software\windows-setup-assistant"
  DeleteRegKey HKLM "Software\com.windowssetupassistant.app"

  SetRegView 32
  DeleteRegKey HKLM "Software\Windows Setup Assistant"
  DeleteRegKey HKLM "Software\windows-setup-assistant"
  DeleteRegKey HKLM "Software\com.windowssetupassistant.app"
!macroend
