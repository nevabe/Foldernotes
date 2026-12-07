@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Launch-Fieldnotes.ps1"
if errorlevel 1 (
  echo.
  echo Fieldnotes could not start. See the error above.
  pause
)
