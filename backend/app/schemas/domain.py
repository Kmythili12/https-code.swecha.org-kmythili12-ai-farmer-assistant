from pydantic import BaseModel, Field
from typing import List, Optional, Any, Dict

class HealthResponse(BaseModel):
    status: str = "ok"
    service: str = "AI Farmer Assistant"
    timestamp: Optional[str] = None

class SourceItem(BaseModel):
    title: str
    source: str
    snippet: Optional[str] = None
    crop: Optional[str] = None

class ChatRequest(BaseModel):
    message: str
    language: str = "en" # "en" or "te"
    session_id: Optional[str] = None
    farmer_profile: Optional[Dict[str, Any]] = None

class ChatResponse(BaseModel):
    answer: str
    language: str
    sources: List[SourceItem] = []
    session_id: Optional[str] = None
    is_demo: bool = False

class DailyForecast(BaseModel):
    date: str
    temp_min: float
    temp_max: float
    condition: str
    rain_probability: int

class WeatherResponse(BaseModel):
    location: str
    latitude: float
    longitude: float
    temperature: float
    humidity: int
    rainfall: float
    wind_speed: float
    condition: str
    rain_probability: int
    forecast: List[DailyForecast] = []
    farming_advice: str
    is_demo_data: bool = True

class CropRecommendationRequest(BaseModel):
    soil_type: str  # e.g., "red", "black", "clay", "loam"
    season: str     # e.g., "kharif", "rabi", "summer"
    water_availability: str  # "low", "medium", "high"
    location: Optional[str] = "Telangana"
    land_size: Optional[float] = 1.0

class RecommendationReason(BaseModel):
    crop_name: str
    telugu_name: Optional[str] = None
    score: int
    reasons: List[str]
    water_requirement: str
    telugu_water_requirement: Optional[str] = None
    ideal_season: str
    telugu_seasons: Optional[str] = None
    precautions: str
    telugu_precautions: Optional[str] = None

class CropRecommendationResponse(BaseModel):
    recommendations: List[RecommendationReason]
    summary_advice: str

class DiseaseAnalysisResponse(BaseModel):
    crop: str
    possible_disease: str
    telugu_name: Optional[str] = None
    confidence: float
    symptoms: List[str]
    telugu_symptoms: Optional[List[str]] = None
    management: List[str]
    telugu_management: Optional[List[str]] = None
    warning: str
    telugu_warning: Optional[str] = None
    is_demo: bool = False

class SchemeResponse(BaseModel):
    id: str
    name: str
    telugu_name: Optional[str] = None
    category: str
    description: str
    eligibility: str
    benefits: str
    required_documents: str
    application_process: str
    official_url: str

class MarketPriceResponse(BaseModel):
    id: str
    crop: str
    telugu_crop: Optional[str] = None
    market: str
    state: str
    district: str
    min_price: float
    max_price: float
    modal_price: float
    unit: str
    date: str
    trend: str
    is_demo_data: bool = True

class FarmerProfileSchema(BaseModel):
    id: Optional[int] = None
    name: str = "Farmer"
    preferred_language: str = "en"
    location: str = "Telangana"
    district: str = "Warangal"
    state: str = "Telangana"
    land_size_acres: float = 2.5
    soil_type: str = "Red soil"
    irrigation_type: str = "Borewell"
    major_crops: str = "Paddy, Groundnut"

class IngestResponse(BaseModel):
    status: str
    documents_ingested: int
