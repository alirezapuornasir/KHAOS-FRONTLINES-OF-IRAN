@echo off
setlocal
title KHAOS: Frontlines of Iran

set "GAME_EXE="

if exist "%LOCALAPPDATA%\Programs\KHAOS Frontlines of Iran\KHAOS Frontlines of Iran.exe" set "GAME_EXE=%LOCALAPPDATA%\Programs\KHAOS Frontlines of Iran\KHAOS Frontlines of Iran.exe"
if not defined GAME_EXE if exist "%ProgramFiles%\KHAOS Frontlines of Iran\KHAOS Frontlines of Iran.exe" set "GAME_EXE=%ProgramFiles%\KHAOS Frontlines of Iran\KHAOS Frontlines of Iran.exe"
if not defined GAME_EXE if exist "%~dp0release\win-unpacked\KHAOS Frontlines of Iran.exe" set "GAME_EXE=%~dp0release\win-unpacked\KHAOS Frontlines of Iran.exe"

if defined GAME_EXE (
  echo Starting KHAOS standalone runtime...
  start "" "%GAME_EXE%" %*
  exit /b 0
)

where node >nul 2>nul
if errorlevel 1 (
  echo KHAOS is not installed yet.
  echo Install the Windows x64 setup package, then run this launcher again.
  echo The development fallback requires Node.js and npm.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Install Node.js LTS or use the standalone Windows installer.
  pause
  exit /b 1
)

echo No packaged KHAOS executable found. Starting developer mode...
pushd "%~dp0"
call npm run start
set "EXIT_CODE=%ERRORLEVEL%"
popd
exit /b %EXIT_CODE%
