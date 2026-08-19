from fastapi import APIRouter
from datetime import datetime
from app.schemas.domain import HealthResponse

router = APIRouter()

@router.get("/health", response_model=HealthResponse)
async def get_health():
    return HealthResponse(
        status="ok",
        service="AI Farmer Assistant",
        timestamp=datetime.utcnow().isoformat()
    )
