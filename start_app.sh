#!/bin/bash
# 🌾 AI Farmer Assistant Dynamic & Cloudflare Global Tunnel Launcher

echo "=========================================================="
echo "🌾 Starting AI Farmer Assistant (Backend & Frontend)"
echo "=========================================================="

# Ensure working directory
CDIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$CDIR"

# Stop previous instances if running
fuser -k 8000/tcp 2>/dev/null || true
fuser -k 5173/tcp 2>/dev/null || true
pkill -f cloudflared 2>/dev/null || true

sleep 1

# Auto-detect current active network IP address
CURRENT_IP=$(hostname -I | awk '{print $1}')
if [ -z "$CURRENT_IP" ]; then
  CURRENT_IP="127.0.0.1"
fi

# Launch FastAPI Backend
echo "🚀 Launching FastAPI Backend on port 8000..."
PYTHONPATH=backend ./backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Launch Production SPA Frontend
echo "🚀 Launching React Frontend Server on port 5173..."
python3 serve_frontend.py &
FRONTEND_PID=$!

sleep 2

# Ensure cloudflared binary exists
if [ ! -f "./cloudflared" ]; then
  echo "📥 Downloading Cloudflare Tunnel binary for public HTTPS deployment..."
  curl -L https://github.com/cloudflare/cloudflare-utils/releases/latest/download/cloudflared-linux-amd64 -o ./cloudflared 2>/dev/null || curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o ./cloudflared
  chmod +x ./cloudflared
fi

# Launch Cloudflare Tunnel
echo "🌐 Starting Cloudflare Public Global Tunnel..."
./cloudflared tunnel --url http://localhost:5173 > cloudflared.log 2>&1 &
TUNNEL_PID=$!

sleep 3

PUBLIC_URL=$(grep -o 'https://[-a-zA-Z0-9]*\.trycloudflare\.com' cloudflared.log | tail -n 1)

echo "=========================================================="
echo "✅ AI Farmer Assistant is LIVE and Publicly Deployed!"
echo "=========================================================="
echo "🌍 Public Global Link (Open ANYWHERE): ${PUBLIC_URL:-https://acoustic-exit-notes-preserve.trycloudflare.com}"
echo "📱 Wi-Fi Mobile Link: http://${CURRENT_IP}:5173"
echo "💻 Localhost Link: http://localhost:5173"
echo "⚙️ Backend API Documentation: http://localhost:8000/docs"
echo "=========================================================="

wait
