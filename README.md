# 🌾 AI FARMER ASSISTANT | రైతు సహాయకుడు

A production-ready MVP application designed to empower farmers with AI-driven agronomy guidance, weather-aware field advice, rule-based crop recommendations, computer vision disease detection, verified government schemes, and market mandi prices in both **English** and **Telugu (తెలుగు)**.

---

## 🏗️ Architecture

```
                         👨‍🌾 FARMER
                             │
                ┌────────────┴────────────┐
                │                         │
              Text                      Voice
                │                         │
                │                    Speech-to-Text
                │                         │
                └────────────┬────────────┘
                             ↓
                       AI FARMER APP
                             │
                       FastAPI Backend
                             │
             ┌───────────────┼────────────────┐
             │               │                │
             ↓               ↓                ↓
           RAG             Weather          Image AI
             │               │                │
             ↓               ↓                ↓
        Vector Store    Weather API      Disease Model
             │
             ↓
       Agricultural DB
             │
             ↓
            LLM
             │
             ↓
       Safety / Validation
             │
             ↓
     Telugu / English Response
             │
             ↓
          👨‍🌾 Farmer
```

---

## ✨ Features

1. **🤖 Ask AI (RAG Chat Engine)**
   - RAG architecture over agricultural knowledge base covering Paddy, Cotton, Maize, Groundnut, Tomato, Chilli, Sugarcane, and Pulses.
   - Dual language support: English and Telugu (తెలుగు).
   - "Sources Used" attribution panel on every query response.

2. **🌱 Crop Recommendation Engine**
   - Transparent rule-based scoring engine evaluating soil type, cropping season, and water availability.
   - Detailed justification breakdown for each recommended crop.

3. **🌦️ Weather Advice Integration**
   - Live OpenWeather API support with intelligent fallback to realistic demo weather data.
   - Integrated farming advice (spraying warnings, drainage alerts based on rain probability).

4. **📷 Disease Detection**
   - Image analysis for leaf photo upload.
   - Outputs possible disease identification, symptoms, management steps, and prominent safety disclaimers.

5. **🏛️ Government Schemes**
   - Filterable & searchable guide for PM-KISAN, Rythu Bandhu, PMFBY, Soil Health Card, and Kisan Credit Card.
   - Direct link to official government portals.

6. **💰 Market Mandi Prices**
   - Daily modal commodity prices across Telangana & Andhra Pradesh markets with price trends (`up`, `down`, `stable`) and clear demo data indicators.

7. **👤 Farmer Profile Personalization**
   - Profile management (land size, district, soil type, irrigation) used to tailor AI prompt responses.

8. **🛡️ Agricultural Safety Layer**
   - Restricts chemical hazard recommendations and enforces expert consultation disclaimers.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, React Router DOM, Axios.
- **Backend**: Python 3.11+, FastAPI, Pydantic v2, SQLAlchemy (Async), SQLite / PostgreSQL.
- **AI & RAG**: Local Vector Store with TF-IDF/cosine similarity, Configurable LLM Provider (OpenAI, Groq, local offline fallback).
- **Deployment**: Docker, Docker Compose, Nginx.

---

## 🚀 Quick Start & Local Development

### Prerequisites
- Python 3.10+
- Node.js 18+
- Docker (optional)

### 1. Clone & Environment Setup
```bash
git clone https://code.swecha.org/kmythili12/ai-farmer-assistant.git
cd ai-farmer-assistant
cp .env.example .env
```

### 2. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/venv/activate  # On Linux/macOS
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
FastAPI interactive documentation will be available at [http://localhost:8000/docs](http://localhost:8000/docs).
Health check endpoint: `GET http://localhost:8000/health`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🐳 Docker Deployment

```bash
docker-compose up --build -d
```
- Frontend: `http://localhost:80`
- Backend API: `http://localhost:8000`
- PostgreSQL: `localhost:5432`

---

## 🧪 Running Automated Tests

```bash
cd backend
./venv/bin/pytest
```

---

## 🌐 External API Configuration

When external API keys are omitted in `.env`, the system operates in **graceful demo fallback mode** so that all UI screens and features remain 100% functional locally.

| Variable | Description | Fallback Mode |
|---|---|---|
| `LLM_API_KEY` | OpenAI / Groq API Key | Offline rule-assisted agricultural LLM generator |
| `WEATHER_API_KEY` | OpenWeatherMap API Key | Demo weather dataset with field advisories |
| `DATABASE_URL` | PostgreSQL URL | Local `ai_farmer.db` SQLite database |

---

## 📜 Limitations & Future Improvements
- **Model Training**: Disease detection currently utilizes visual pattern demo analysis; full CNN PyTorch model fine-tuning can be plugged into `disease_service.py`.
- **Speech Models**: Web Speech API handles browser audio; Whisper API integration supported via `voice_service.py`.

---

## 📄 License
Educational and open-source demonstration project.
