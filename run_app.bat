@echo off
cd /d "%~dp0"
echo Starting Backend...
start "Cognify Backend" cmd /k "cd backend && npm run dev"
echo Starting Frontend...
start "Cognify Frontend" cmd /k "cd frontend && npm run dev"
echo Waiting for servers to initialize...
timeout /t 5 >nul
start http://localhost:5173
echo Servers started! The application should open in your browser shortly.
pause
