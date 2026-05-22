@echo off
set ROOT=%~dp0..
cd /d "%ROOT%\backend"
python -m venv venv
call venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
if not exist .env copy .env.example .env

cd /d "%ROOT%\frontend"
call npm install
if not exist .env copy .env.example .env

echo Setup complete. Run scripts\start.bat
