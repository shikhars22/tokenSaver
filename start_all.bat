@echo off
setlocal
set ROOT=%~dp0

echo Starting AI Quota Saver Backend (127.0.0.1:8000)...
start "AQS Backend" /D "%ROOT%backend" cmd /k python -m uvicorn app.main:app --host 127.0.0.1 --port 8000

timeout /t 2 /nobreak >nul

echo Starting AI Quota Saver Frontend (127.0.0.1:5173)...
start "AQS Frontend" /D "%ROOT%frontend" cmd /k npm.cmd run preview -- --host 127.0.0.1 --port 5173

echo Starting AI Quota Saver Windows Tray Widget...
start "AQS Tray Widget" /D "%ROOT%" pythonw tray_widget\tray_app.py

timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:5173/"

echo.
echo AI Quota Saver is running!
echo - Dashboard: http://127.0.0.1:5173/
echo - Backend API: http://127.0.0.1:8000/healthz
echo - Session token file: %ROOT%backend\data\.session_token
endlocal
