!ifdef APP_FILENAME
  !undef APP_FILENAME
!endif
!define APP_FILENAME "ศูนย์เกมการเรียนรู้"

!ifndef BUILD_UNINSTALLER
  !include nsDialogs.nsh
  Var /GLOBAL TasksDialog
  Var /GLOBAL DesktopCheckbox
  Var /GLOBAL CreateDesktopShortcutState

  !macro customInit
    StrCpy $CreateDesktopShortcutState ${BST_CHECKED}
  !macroend

  !macro customWelcomePage
    !define MUI_WELCOMEPAGE_TITLE "Welcome to $(^Name) Setup"
    !define MUI_WELCOMEPAGE_TEXT "Setup will guide you through the installation of $(^Name).$\r$\n$\r$\nClick Next to continue."
    !insertmacro MUI_PAGE_WELCOME
  !macroend

  !macro customPageAfterChangeDir
    Page custom AdditionalTasksPageCreate AdditionalTasksPageLeave

    Function AdditionalTasksPageCreate
      !insertmacro MUI_HEADER_TEXT "Select Additional Tasks" "Which additional tasks should be performed?"

      nsDialogs::Create 1018
      Pop $TasksDialog
      ${If} $TasksDialog == error
        Abort
      ${EndIf}

      CreateFont $1 "Segoe UI" 10 400

      ${NSD_CreateLabel} 0 8u 100% 24u "Select the additional tasks you would like Setup to perform while installing $(^Name), then click Install."
      Pop $0
      SendMessage $0 ${WM_SETFONT} $1 0

      ${NSD_CreateCheckbox} 12u 40u 100% 16u "Create a &Desktop shortcut"
      Pop $DesktopCheckbox
      SendMessage $DesktopCheckbox ${WM_SETFONT} $1 0
      ${If} $CreateDesktopShortcutState == ${BST_CHECKED}
        ${NSD_Check} $DesktopCheckbox
      ${EndIf}

      nsDialogs::Show
    FunctionEnd

    Function AdditionalTasksPageLeave
      ${NSD_GetState} $DesktopCheckbox $CreateDesktopShortcutState
    FunctionEnd
  !macroend

  !macro customInstall
    ${If} $CreateDesktopShortcutState == ${BST_CHECKED}
      CreateShortCut "$DESKTOP\${SHORTCUT_NAME}.lnk" "$appExe"
    ${EndIf}
  !macroend
!endif

!macro customUnInstall
  Delete "$DESKTOP\${SHORTCUT_NAME}.lnk"
!macroend
