from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_weather_endpoint():
    response = client.get("/api/v1/weather?latitude=17.9784&longitude=79.5941")
    assert response.status_code == 200
    data = response.json()
    assert "temperature" in data
    assert "humidity" in data
    assert "farming_advice" in data
    assert "is_demo_data" in data
