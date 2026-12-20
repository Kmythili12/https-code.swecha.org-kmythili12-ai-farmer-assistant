import json
import os
from typing import List, Optional
from app.schemas.domain import MarketPriceResponse

class MarketPriceService:
    def __init__(self, data_path: str = "data/market/prices.json"):
        self.prices: List[MarketPriceResponse] = []
        if os.path.exists(data_path):
            with open(data_path, "r", encoding="utf-8") as f:
                data = json.load(f)
                for item in data:
                    item.setdefault("trend", "stable")
                self.prices = [MarketPriceResponse(**item) for item in data]

    def get_prices(self, crop: Optional[str] = None, state: Optional[str] = None) -> List[MarketPriceResponse]:
        filtered = self.prices
        if crop:
            c_lower = crop.lower()
            filtered = [p for p in filtered if c_lower in p.crop.lower() or c_lower in (p.telugu_crop or "").lower()]

        if state:
            s_lower = state.lower()
            filtered = [p for p in filtered if s_lower in p.state.lower()]

        return filtered

market_service = MarketPriceService()
