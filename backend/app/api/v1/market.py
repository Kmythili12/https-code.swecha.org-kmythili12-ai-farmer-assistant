from fastapi import APIRouter, Query
from typing import List, Optional
from app.schemas.domain import MarketPriceResponse
from app.services.market_service import market_service

router = APIRouter()

@router.get("/market/prices", response_model=List[MarketPriceResponse])
async def get_market_prices(
    crop: Optional[str] = Query(None, description="Crop filter"),
    state: Optional[str] = Query(None, description="State filter")
):
    return market_service.get_prices(crop=crop, state=state)
