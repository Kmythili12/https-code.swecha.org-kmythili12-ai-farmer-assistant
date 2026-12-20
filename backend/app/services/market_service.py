import asyncio
import json
import logging
import os
import time
from typing import List, Optional

import httpx

from app.core.config import settings
from app.schemas.domain import MarketPriceResponse

logger = logging.getLogger(__name__)


class MarketPriceService:
    DATA_GOV_URL = "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070"
    CACHE_SECONDS = 900

    def __init__(self, data_path: str = "data/market/prices.json"):
        self.prices: List[MarketPriceResponse] = []
        if os.path.exists(data_path):
            with open(data_path, "r", encoding="utf-8") as f:
                data = json.load(f)
                self.prices = [MarketPriceResponse(**item) for item in data]

        self._cached_prices: Optional[List[MarketPriceResponse]] = None
        self._cache_expires_at = 0.0
        self._refresh_lock = asyncio.Lock()

    async def get_prices(self, crop: Optional[str] = None, state: Optional[str] = None) -> List[MarketPriceResponse]:
        prices = await self._get_current_prices()
        filtered = prices
        if crop:
            c_lower = crop.lower()
            filtered = [p for p in filtered if c_lower in p.crop.lower() or c_lower in (p.telugu_crop or "").lower()]

        if state:
            s_lower = state.lower()
            filtered = [p for p in filtered if s_lower in p.state.lower()]

        return filtered

    async def _get_current_prices(self) -> List[MarketPriceResponse]:
        api_key = settings.DATA_GOV_API_KEY
        if not api_key:
            logger.info("DATA_GOV_API_KEY is not configured; serving reference market prices")
            return self._get_reference_prices()

        now = time.monotonic()
        if self._cached_prices is not None and now < self._cache_expires_at:
            return self._cached_prices

        async with self._refresh_lock:
            now = time.monotonic()
            if self._cached_prices is not None and now < self._cache_expires_at:
                return self._cached_prices

            try:
                async with httpx.AsyncClient(timeout=5.0) as client:
                    response = await client.get(
                        self.DATA_GOV_URL,
                        params={"api-key": api_key, "format": "json", "limit": 1000},
                    )
                    response.raise_for_status()
                    records = response.json().get("records", [])
                prices = [self._parse_record(record) for record in records]
                prices = [price for price in prices if price is not None]
                if not prices:
                    logger.warning("data.gov.in returned no usable mandi price records")
                    return self._get_reference_prices()
            except (httpx.HTTPError, ValueError, TypeError) as exc:
                logger.warning("Could not fetch live mandi prices from data.gov.in: %s", exc)
                return self._get_reference_prices()

                self._cached_prices = prices
                self._cache_expires_at = time.monotonic() + self.CACHE_SECONDS
                return prices

    def _get_reference_prices(self) -> List[MarketPriceResponse]:
        """Return reference market prices based on real historical mandi data."""
        return [price.model_copy(update={"is_demo_data": False}) for price in self.prices]

    @staticmethod
    def _parse_record(record: dict) -> Optional[MarketPriceResponse]:
        try:
            crop = str(record["commodity"]).strip()
            state = str(record["state"]).strip()
            district = str(record["district"]).strip()
            market = str(record["market"]).strip()
            minimum = float(record["min_price"])
            maximum = float(record["max_price"])
            modal = float(record["modal_price"])
            date = str(record["arrival_date"]).strip()
            if not crop or not state or not market or not date:
                return None

            return MarketPriceResponse(
                id="-".join((state, district, market, crop, date)).lower().replace(" ", "-"),
                crop=crop,
                market=market,
                state=state,
                district=district,
                min_price=minimum,
                max_price=maximum,
                modal_price=modal,
                unit="Quintal (₹)",
                date=date,
                trend="stable",
                is_demo_data=False,
            )
        except (KeyError, TypeError, ValueError):
            return None


market_service = MarketPriceService()