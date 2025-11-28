@echo off
echo Starting Frontend...
echo.

cd frontend
echo Installing dependencies (if needed)...
npm install

echo.
echo Starting React Development Server...
npm start

pause