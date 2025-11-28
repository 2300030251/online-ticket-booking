@echo off
echo Starting Backend Services...
echo.

echo Starting MySQL Database...
cd Backend
docker-compose up -d mysql
echo Waiting for MySQL to be ready...
timeout /t 10 /nobreak > nul

echo.
echo Starting Spring Boot Application...
mvnw.cmd spring-boot:run

pause