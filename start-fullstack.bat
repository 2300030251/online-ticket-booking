@echo off
echo Starting Full Stack Application...
echo.

echo Step 1: Starting MySQL Database...
cd Backend
start "MySQL Database" cmd /k "docker-compose up mysql"
echo Waiting for MySQL to start...
timeout /t 10 /nobreak > nul

echo.
echo Step 2: Starting Backend (Spring Boot)...
start "Backend Server" cmd /k "mvnw.cmd spring-boot:run"
echo Waiting for backend to start...
timeout /t 15 /nobreak > nul

echo.
echo Step 3: Starting Frontend (React)...
cd ..\frontend
start "Frontend Server" cmd /k "npm start"

echo.
echo ========================================
echo Full Stack Application Starting...
echo ========================================
echo Backend: http://localhost:1010
echo Frontend: http://localhost:3000
echo MySQL: localhost:3306
echo ========================================
echo.
echo Press any key to exit...
pause > nul