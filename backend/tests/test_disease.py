import io
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_disease_detection():
    # Create fake image bytes
    fake_image = io.BytesIO(b"fake image bytes content")
    files = {"file": ("tomato_leaf.jpg", fake_image, "image/jpeg")}
    
    response = client.post("/api/v1/disease/analyze", files=files)
    assert response.status_code == 200
    data = response.json()
    assert "crop" in data
    assert "possible_disease" in data
    assert "warning" in data
    assert "OFFICIAL ADVISORY" in data["warning"] or "preliminary" in data["warning"].lower()
