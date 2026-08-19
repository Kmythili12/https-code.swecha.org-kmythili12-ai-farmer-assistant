#!/bin/bash
# 🌾 AI Farmer Assistant One-Click Deployment Launcher Script

echo "=========================================================="
echo "🌾 Starting AI Farmer Assistant (Backend & Frontend)"
echo "=========================================================="

# Ensure working directory
CDIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$CDIR"

# Stop previous instances if running
fuser -k 8000/tcp 2>/dev/null || true
fuser -k 5173/tcp 2>/dev/null || true

sleep 1

# Launch FastAPI Backend
echo "🚀 Launching FastAPI Backend on port 8000..."
PYTHONPATH=backend ./backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Launch Production SPA Frontend
echo "🚀 Launching React Frontend Server on port 5173..."
python3 serve_frontend.py &
FRONTEND_PID=$!

sleep 2

echo "=========================================================="
echo "✅ AI Farmer Assistant is LIVE and Running!"
echo "=========================================================="
echo "💻 Computer / Localhost URL: http://localhost:5173"
echo "📱 Mobile / Local Network URL: http://192.168.0.217:5173"
echo "⚙️ Backend API Documentation: http://localhost:8000/docs"
echo "=========================================================="

wait
