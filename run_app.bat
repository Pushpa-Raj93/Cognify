@echo off
cd /d "%~dp0"
echo ============================================
echo   Cognify - Microservices Architecture
echo ============================================
echo.
echo Starting Auth Service (Port 5001)...
start "Cognify Auth Service" cmd /k "cd backend\services\auth-service && npm run dev"
echo Starting Wellness Service (Port 5002)...
start "Cognify Wellness Service" cmd /k "cd backend\services\wellness-service && npm run dev"
echo Starting User Service (Port 5003)...
start "Cognify User Service" cmd /k "cd backend\services\user-service && npm run dev"
echo.
echo Waiting for microservices to initialize...
timeout /t 4 >nul
echo.
echo Starting API Gateway (Port 5000)...
start "Cognify API Gateway" cmd /k "cd backend\services\api-gateway && npm run dev"
echo Starting Frontend (Port 5173)...
start "Cognify Frontend" cmd /k "cd frontend && npm run dev"
echo.
echo Waiting for all servers to initialize...
timeout /t 5 >nul
start http://localhost:5173
echo.
echo ============================================
echo   All microservices started successfully!
echo ============================================
echo   API Gateway:      http://localhost:5000
echo   Auth Service:     http://localhost:5001
echo   Wellness Service: http://localhost:5002
echo   User Service:     http://localhost:5003
echo   Frontend:         http://localhost:5173
echo ============================================
pause
