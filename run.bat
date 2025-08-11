@echo off
chcp 65001 >nul

echo 🕐 Starting Digital Clock Flask App...
echo ======================================

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.7 or higher.
    pause
    exit /b 1
)

REM Check if virtual environment exists
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install/upgrade pip
echo ⬆️ Upgrading pip...
python -m pip install --upgrade pip

REM Install requirements
echo 📚 Installing dependencies...
pip install -r requirements.txt

REM Check if port 5000 is available (Windows)
netstat -an | find "5000" >nul
if not errorlevel 1 (
    echo ⚠️ Port 5000 is already in use. Please close the application using port 5000.
    echo You can find it using: netstat -ano | findstr :5000
    pause
)

REM Run the Flask app
echo 🚀 Starting Flask application...
echo 🌐 Open your browser and go to: http://localhost:5000
echo ⏹️ Press Ctrl+C to stop the application
echo.

python app.py

pause
