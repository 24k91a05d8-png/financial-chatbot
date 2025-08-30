@echo off
echo ============================================================
echo 🤖 IBM Granite Financial Assistant Backend
echo ============================================================
echo.

echo Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://python.org
    pause
    exit /b 1
)

echo ✅ Python detected
echo.

echo Installing requirements...
python -m pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ Failed to install requirements
    pause
    exit /b 1
)

echo ✅ Requirements installed
echo.

echo 🚀 Starting backend server...
echo 📱 Frontend will connect to: http://localhost:5000
echo 🔍 Health check: http://localhost:5000/health
echo.
echo Press Ctrl+C to stop the server
echo ============================================================
echo.

python chatbot_api.py

pause
