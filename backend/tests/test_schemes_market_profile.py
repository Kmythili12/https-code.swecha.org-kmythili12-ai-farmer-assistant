import json
from fastapi.testclient import TestClient
from app.main import app
from app.services.market_service import MarketPriceService

client = TestClient(app)

def test_get_schemes():
    response = client.get("/api/v1/schemes")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "name" in data[0]

def test_get_market_prices():
    response = client.get("/api/v1/market/prices")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert "crop" in data[0]

def test_profile_get_and_update():
    get_res = client.get("/api/v1/profile")
    assert get_res.status_code == 200
    profile = get_res.json()
    assert "name" in profile

    profile["name"] = "Srinivas Rao"
    update_res = client.post("/api/v1/profile", json=profile)
    assert update_res.status_code == 200
    updated_data = update_res.json()
    assert updated_data["name"] == "Srinivas Rao"

def test_market_reference_price_defaults_missing_trend(tmp_path):
    record = {
        "id": "test-market-price",
        "crop": "Paddy",
        "market": "Warangal",
        "state": "Telangana",
        "district": "Warangal",
        "min_price": 2000,
        "max_price": 2200,
        "modal_price": 2100,
        "unit": "Quintal (INR)",
        "date": "2026-12-20"
    }
    data_path = tmp_path / "prices.json"
    data_path.write_text(json.dumps([record]), encoding="utf-8")

    service = MarketPriceService(str(data_path))

    assert service.prices[0].trend == "stable"
