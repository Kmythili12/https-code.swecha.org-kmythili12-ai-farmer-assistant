from fastapi import APIRouter
from app.schemas.domain import CropRecommendationRequest, CropRecommendationResponse
from app.services.crop_service import crop_service

router = APIRouter()

@router.post("/crops/recommend", response_model=CropRecommendationResponse)
async def recommend_crops(req: CropRecommendationRequest):
    return crop_service.recommend(req)
