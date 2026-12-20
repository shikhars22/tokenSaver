@echo off
setlocal
set ROOT=%~dp0
set BACKEND=%ROOT%backend
set FRONTEND=%ROOT%frontend
set VENV_PY=%BACKEND%\.venv\Scripts\python.exe
set VENV_PYW=%BACKEND%\.venv\Scripts\pythonw.exe

if not exist "%VENV_PY%" (
  echo Creating Python virtual environment in %BACKEND%\.venv...
  python -m venv "%BACKEND%\.venv"
)

echo Ensuring backend dependencies are installed...
"%VENV_PY%" -m pip install -q -r "%BACKEND%\requirements.txt"

if not exist "%FRONTEND%\node_modules" (
  echo Installing frontend dependencies...
  pushd "%FRONTEND%"
  call npm.cmd install
  popd
)

if not exist "%FRONTEND%\dist" (
  echo Building frontend production bundle...
  pushd "%FRONTEND%"
  call npm.cmd run build
  popd
)

echo Starting AI Quota Saver Backend (127.0.0.1:8000)...
start "AQS Backend" /D "%BACKEND%" cmd /k "%VENV_PY%" -m uvicorn app.main:app --host 127.0.0.1 --port 8000

timeout /t 2 /nobreak >nul

echo Starting AI Quota Saver Frontend (127.0.0.1:5173)...
start "AQS Frontend" /D "%FRONTEND%" cmd /k npm.cmd run preview -- --host 127.0.0.1 --port 5173

echo Starting AI Quota Saver Windows Tray Widget...
start "AQS Tray Widget" /D "%ROOT%" "%VENV_PYW%" tray_widget\tray_app.py

timeout /t 2 /nobreak >nul
set TOKEN=
if exist "%BACKEND%\data\.session_token" set /p TOKEN=<"%BACKEND%\data\.session_token"
if defined TOKEN (
  start "" "http://127.0.0.1:5173/?token=%TOKEN%"
) else (
  start "" "http://127.0.0.1:5173/"
)

echo.
echo AI Quota Saver is running!
echo - Dashboard: http://127.0.0.1:5173/
echo - Backend API: http://127.0.0.1:8000/healthz
echo - Session token file: %BACKEND%\data\.session_token
endlocal
