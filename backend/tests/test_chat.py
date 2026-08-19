from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_chat_english():
    payload = {
        "message": "What fertilizer should I use for paddy?",
        "language": "en"
    }
    response = client.post("/api/v1/chat", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert data["language"] == "en"

def test_chat_telugu():
    payload = {
        "message": "వరి పంటకు ఏ ఎరువు వాడాలి?",
        "language": "te"
    }
    response = client.post("/api/v1/chat", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert data["language"] == "te"

def test_chat_mixed_telugu_english():
    payload = {
        "message": "Paddy ki fertilizer eppudu veyali?",
        "language": "te"
    }
    response = client.post("/api/v1/chat", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
