from fastapi import APIRouter, Query
from typing import List, Optional
from app.schemas.domain import SchemeResponse
from app.services.scheme_service import scheme_service

router = APIRouter()

@router.get("/schemes", response_model=List[SchemeResponse])
async def get_schemes(
    search: Optional[str] = Query(None, description="Search query"),
    category: Optional[str] = Query(None, description="Category filter")
):
    return scheme_service.get_schemes(search=search, category=category)
