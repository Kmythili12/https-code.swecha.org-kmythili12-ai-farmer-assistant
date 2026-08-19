import os
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base
from app.api.v1 import health, chat, weather, crops, disease, schemes, market, profile, rag, voice
from app.rag.rag_service import rag_service

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("ai_farmer")

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    description="Production-ready FastAPI backend for the AI Farmer Assistant with RAG, Weather, Crop Recommendation, Telugu Support, Disease Detection, and Market Prices."
)

# Set up CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root health check endpoint as requested in STEP 1
@app.get("/health", tags=["Health"])
async def health_check():
    return {
        "status": "ok",
        "service": "AI Farmer Assistant"
    }

# Include API v1 routers
app.include_router(health.router, prefix=settings.API_V1_STR, tags=["Health"])
app.include_router(chat.router, prefix=settings.API_V1_STR, tags=["AI Chat"])
app.include_router(weather.router, prefix=settings.API_V1_STR, tags=["Weather"])
app.include_router(crops.router, prefix=settings.API_V1_STR, tags=["Crop Recommendation"])
app.include_router(disease.router, prefix=settings.API_V1_STR, tags=["Disease Detection"])
app.include_router(schemes.router, prefix=settings.API_V1_STR, tags=["Government Schemes"])
app.include_router(market.router, prefix=settings.API_V1_STR, tags=["Market Prices"])
app.include_router(profile.router, prefix=settings.API_V1_STR, tags=["Farmer Profile"])
app.include_router(rag.router, prefix=settings.API_V1_STR, tags=["RAG Vector Store"])
app.include_router(voice.router, prefix=settings.API_V1_STR, tags=["Voice Interface"])

@app.on_event("startup")
async def on_startup():
    logger.info("Initializing AI Farmer Assistant Backend...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    # Auto-ingest RAG data on startup
    data_path = os.path.join(os.path.dirname(__file__), "..", "..", "data", "agriculture", "crops_data.json")
    if os.path.exists(data_path):
        rag_service.load_initial_agriculture_data(data_path)
    else:
        logger.warning(f"Data file not found at {data_path}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
