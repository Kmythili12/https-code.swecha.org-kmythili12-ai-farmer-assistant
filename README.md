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
        Vector Store    Open-Meteo API   Disease Model
             │               │                │
             ↓               ↓                ↓
       Agricultural DB  Live Forecast   ICAR Protection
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

1. **🤖 Ask AI (RAG Chat Engine & Voice Assistant)**
   - RAG architecture over agricultural knowledge base covering Paddy, Cotton, Maize, Groundnut, Tomato, Chilli, Sugarcane, and Pulses.
   - Dual language support: English and Telugu (తెలుగు).
   - Universal microphone voice recording (HTML5 `MediaRecorder`) and out-loud speech playback (`వినండి`).
   - "Sources Used" attribution panel on every query response.

2. **⌨️ Universal Global Telugu & English Keyboard**
   - Floating keyboard widget button (**`⌨️ తెలుగు / EN కీబోర్డ్`**) accessible on every page (`/`, `/chat`, `/crops`, `/weather`, `/disease`, `/schemes`, `/market`, `/profile`).
   - Live Phonetic Transliteration (`vari` ➔ `వరి`, `eruvu` ➔ `ఎరువు`, `guntur` ➔ `గుంటూరు`, `patti` ➔ `పత్తి`) on every text input box across the entire website.
   - On-screen touch drawer with vowels, matras, consonants, and Telugu numbers (`౦-౯`).

3. **🌱 Crop Recommendation Engine**
   - Transparent rule-based scoring engine evaluating soil type, cropping season, and water availability.
   - 100% Telugu translation of crop names, match scores, justifications, water demands, seasons, and cultural precautions.

4. **🌦️ Weather Advice (Live Open-Meteo Satellite API)**
   - Fetches live real-time weather metrics without requiring API keys: Temperature, Humidity, Wind Speed, Rainfall, and Rain Probability.
   - Automated agricultural field advisories (e.g. postponing pesticide sprays during high rain probability >50%).

5. **🔬 Crop Disease Detection AI**
   - Computer vision symptom analyzer for crop leaves (Tomato Early Blight, Cotton Leaf Curl Virus, Paddy Leaf Blast).
   - Complete ICAR extension guidance, organic management practices, and official safety warnings in 100% Telugu.

6. **📜 Government Schemes Directory**
   - Official Kisan welfare schemes (PM-KISAN, Rythu Bandhu, PMFBY, Soil Health Card, Kisan Credit Card) with direct links to government portals.

7. **📈 Pan-India Market Mandi Rates & Universal Search**
   - Authentic modal commodity rates for **35+ agricultural & horticultural crops** across 15+ states (Telangana, AP, Punjab, Maharashtra, Rajasthan, MP, Gujarat, Kerala, Karnataka).
   - Universal search box (`🔍 Search any crop or mandi location...`) and overall market commodity display.

8. **🧑‍🌾 One-Tap Visual Profiles for Uneducated Farmers**
   - Zero-typing regional farmer preset cards (Warangal Paddy Farmer, Adilabad Cotton Farmer, Guntur Chilli Farmer).
   - **`Select All Crops` (`✅ అన్ని పంటలను ఎంచుకోండి`)** one-tap toggle button to select all Pan-India crops simultaneously.
   - Voice assistant guidance audio button (`🔊 వాయిస్ సలహా వినండి`).

---

## 🛠️ Quick Setup & One-Click Deployment

### 1. Environment Setup
```bash
# Clone the repository
git clone https://code.swecha.org/kmythili12/ai-farmer-assistant.git
cd ai-farmer-assistant

# Create Python Virtual Environment & Install Dependencies
python3 -m venv backend/venv
./backend/venv/bin/pip install -r backend/requirements.txt

# Install Frontend Node.js Dependencies
cd frontend
npm install
npm run build
cd ..
```

### 2. Launch Local & Network Servers
Run the single one-click deployment script:
```bash
./start_app.sh
```

- 💻 **Computer / Localhost URL**: `http://localhost:5173`
- 📱 **Mobile / Local Network URL**: `http://192.168.0.217:5173`
- ⚙️ **Backend API Documentation**: `http://localhost:8000/docs`

### Configure open-ended AI chat

The Render Blueprint uses `LLM_PROVIDER=mock` by default, which returns canned demo answers. To enable open-ended answers, configure the backend environment in Render with:

- `LLM_PROVIDER=openai`
- `LLM_API_KEY` (or `OPENAI_API_KEY`) set to an OpenAI API key (store it as a secret; do not commit it or share it in chat)
- `LLM_MODEL=gpt-4o-mini` (optional; this is the default)

OpenAI API usage may be billable. Without either API key variable, the OpenAI provider reports a configuration error instead of silently returning mock answers.

---

## 🧪 Automated Testing

```bash
# Run pytest test suite for RAG, Weather, Crops, Disease, Schemes, and Market APIs
./backend/venv/bin/pytest backend/tests -v
```

---

## 📜 License
MIT License. Built for the agricultural community.
