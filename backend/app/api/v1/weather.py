from fastapi import APIRouter, Query
from app.schemas.domain import WeatherResponse
from app.services.weather_service import weather_service

router = APIRouter()

@router.get("/weather", response_model=WeatherResponse)
async def get_weather(
    latitude: float = Query(17.9784, description="Latitude"),
    longitude: float = Query(79.5941, description="Longitude"),
    location: str = Query("Warangal, Telangana", description="Location name")
):
    return await weather_service.get_weather(lat=latitude, lon=longitude, location_name=location)
