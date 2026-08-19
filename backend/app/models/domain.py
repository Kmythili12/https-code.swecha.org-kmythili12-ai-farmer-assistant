from sqlalchemy import Column, String, Integer, Float, Text, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class FarmerProfile(Base):
    __tablename__ = "farmer_profiles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, default="Farmer")
    preferred_language = Column(String, default="en") # "en" or "te"
    location = Column(String, default="Telangana")
    district = Column(String, default="Warangal")
    state = Column(String, default="Telangana")
    land_size_acres = Column(Float, default=2.5)
    soil_type = Column(String, default="Red soil")
    irrigation_type = Column(String, default="Borewell")
    major_crops = Column(String, default="Paddy, Groundnut")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class ChatSession(Base):
    __tablename__ = "chat_sessions"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, default="New Agronomy Chat")
    language = Column(String, default="en")
    created_at = Column(DateTime, default=datetime.utcnow)

    messages = relationship("ChatMessage", back_populates="session", cascade="all, delete-orphan")

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, ForeignKey("chat_sessions.id"))
    sender = Column(String)  # "user" or "assistant"
    message = Column(Text, nullable=False)
    language = Column(String, default="en")
    sources = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    session = relationship("ChatSession", back_populates="messages")

class Crop(Base):
    __tablename__ = "crops"

    id = Column(String, primary_key=True)
    crop_name = Column(String, nullable=False)
    telugu_name = Column(String, nullable=True)
    category = Column(String)
    soil_type = Column(JSON)
    seasons = Column(JSON)
    water_requirement = Column(String)
    ideal_temperature = Column(String)
    fertilizer_guidelines = Column(Text)
    irrigation_advice = Column(Text)
    summary = Column(Text)

class Disease(Base):
    __tablename__ = "diseases"

    id = Column(String, primary_key=True)
    crop = Column(String, nullable=False)
    disease_name = Column(String, nullable=False)
    telugu_name = Column(String, nullable=True)
    symptoms = Column(JSON)
    management = Column(JSON)
    warning = Column(Text)

class GovernmentScheme(Base):
    __tablename__ = "government_schemes"

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    telugu_name = Column(String, nullable=True)
    category = Column(String)
    description = Column(Text)
    eligibility = Column(Text)
    benefits = Column(Text)
    required_documents = Column(Text)
    application_process = Column(Text)
    official_url = Column(String)

class MarketPrice(Base):
    __tablename__ = "market_prices"

    id = Column(String, primary_key=True)
    crop = Column(String, nullable=False)
    telugu_crop = Column(String, nullable=True)
    market = Column(String, nullable=False)
    state = Column(String)
    district = Column(String)
    min_price = Column(Float)
    max_price = Column(Float)
    modal_price = Column(Float)
    unit = Column(String)
    date = Column(String)
    trend = Column(String)
    is_demo_data = Column(Boolean, default=True)

class AgriculturalDocument(Base):
    __tablename__ = "agricultural_documents"

    id = Column(String, primary_key=True)
    title = Column(String, nullable=False)
    crop_id = Column(String, nullable=True)
    content = Column(Text, nullable=False)
    language = Column(String, default="en")
    metadata_json = Column(JSON, nullable=True)
