@echo off
set ROOT=%~dp0..
cd /d "%ROOT%"

if not exist "backend\venv\Scripts\activate.bat" (
  echo Run scripts\setup.bat first.
  exit /b 1
)
if not exist "frontend\node_modules" (
  echo Run scripts\setup.bat first.
  exit /b 1
)

start "Portfolio API" cmd /k "cd /d %ROOT%\backend && venv\Scripts\activate && python app.py"
timeout /t 3 /nobreak >nul
start "Portfolio Frontend" cmd /k "cd /d %ROOT%\frontend && npm run dev"
echo Frontend: http://localhost:5173
echo Backend:  http://127.0.0.1:5000
