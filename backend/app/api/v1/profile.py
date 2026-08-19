from fastapi import APIRouter
from app.schemas.domain import FarmerProfileSchema
from app.services.profile_service import profile_service

router = APIRouter()

@router.get("/profile", response_model=FarmerProfileSchema)
async def get_farmer_profile():
    return profile_service.get_profile()

@router.post("/profile", response_model=FarmerProfileSchema)
async def update_farmer_profile(profile: FarmerProfileSchema):
    return profile_service.update_profile(profile)
