from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_crop_recommendation():
    payload = {
        "soil_type": "red",
        "season": "kharif",
        "water_availability": "medium",
        "location": "Telangana"
    }
    response = client.post("/api/v1/crops/recommend", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "recommendations" in data
    assert len(data["recommendations"]) > 0
    first_rec = data["recommendations"][0]
    assert "crop_name" in first_rec
    assert "score" in first_rec
    assert "reasons" in first_rec
