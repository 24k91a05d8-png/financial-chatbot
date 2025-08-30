# IBM Granite Financial Assistant Backend Startup Script
# Run this script in PowerShell

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "🤖 IBM Granite Financial Assistant Backend" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# Check Python installation
Write-Host "Checking Python installation..." -ForegroundColor Green
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✅ $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Python 3.8+ from https://python.org" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Install requirements
Write-Host "Installing requirements..." -ForegroundColor Green
try {
    python -m pip install -r requirements.txt
    Write-Host "✅ Requirements installed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install requirements" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Start backend
Write-Host "🚀 Starting backend server..." -ForegroundColor Yellow
Write-Host "📱 Frontend will connect to: http://localhost:5000" -ForegroundColor Cyan
Write-Host "🔍 Health check: http://localhost:5000/health" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

try {
    python chatbot_api.py
} catch {
    Write-Host "❌ Backend error: $_" -ForegroundColor Red
}

Read-Host "Press Enter to exit"
