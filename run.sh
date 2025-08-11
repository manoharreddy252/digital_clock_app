#!/bin/bash

# Digital Clock Flask App Runner Script

echo "🕐 Starting Digital Clock Flask App..."
echo "======================================"

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.7 or higher."
    exit 1
fi

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install/upgrade pip
echo "⬆️ Upgrading pip..."
pip install --upgrade pip

# Install requirements
echo "📚 Installing dependencies..."
pip install -r requirements.txt

# Check if port 5000 is available
if lsof -Pi :5000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️ Port 5000 is already in use. Attempting to free it..."
    lsof -ti:5000 | xargs kill -9
    sleep 2
fi

# Run the Flask app
echo "🚀 Starting Flask application..."
echo "🌐 Open your browser and go to: http://localhost:5000"
echo "⏹️ Press Ctrl+C to stop the application"
echo ""

python app.py
