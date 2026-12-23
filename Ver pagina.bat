@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Falta instalar Node.js: https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules call npm install
if errorlevel 1 (
  echo No se pudo instalar. Revise que Node sea 22.23.4 o superior:
  node -v
  pause
  exit /b 1
)
call npm run dev -- --open
pause
