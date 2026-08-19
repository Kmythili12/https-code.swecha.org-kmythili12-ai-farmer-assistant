import axios from 'axios';
import { 
  WeatherData, 
  CropRecommendationResponse, 
  DiseaseAnalysisResult, 
  GovernmentScheme, 
  MarketPrice, 
  FarmerProfile 
} from '../types';

const getBaseUrl = () => {
  const metaEnv = (import.meta as any).env;
  if (metaEnv && metaEnv.VITE_API_URL) {
    return metaEnv.VITE_API_URL;
  }
  if (typeof window !== 'undefined' && window.location.hostname) {
    if (window.location.hostname.includes('onrender.com')) {
      return 'https://ai-farmer-assistant-backend.onrender.com/api/v1';
    }
    return `http://${window.location.hostname}:8000/api/v1`;
  }
  return 'http://localhost:8000/api/v1';
};

const API_BASE = getBaseUrl();

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Health
  checkHealth: async () => {
    const hostname = typeof window !== 'undefined' && window.location.hostname ? window.location.hostname : 'localhost';
    const healthUrl = window.location.hostname.includes('onrender.com') 
      ? 'https://ai-farmer-assistant-backend.onrender.com/health'
      : `http://${hostname}:8000/health`;
    const res = await axios.get(healthUrl);
    return res.data;
  },

  // RAG Chat
  sendChatMessage: async (message: string, language: string = 'te', farmerContext?: any) => {
    const res = await client.post('/chat', {
      message,
      language,
      farmer_context: farmerContext
    });
    return res.data;
  },

  // Speech Audio
  sendSpeechAudio: async (audioBlob: Blob, language: string = 'te') => {
    const formData = new FormData();
    formData.append('file', audioBlob, 'audio.webm');
    formData.append('language', language);
    const res = await client.post('/voice/stt', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  },

  // Crop Recommendation
  recommendCrops: async (soilType: string, season: string, waterAvailability: string, acres: number = 3) => {
    const res = await client.post('/crops/recommend', {
      soil_type: soilType,
      season,
      water_availability: waterAvailability,
      acres
    });
    return res.data as CropRecommendationResponse;
  },

  // Weather
  getWeatherForecast: async (lat: number = 17.9784, lon: number = 79.5941, location: string = 'Warangal, Telangana') => {
    const res = await client.get('/weather', {
      params: { latitude: lat, longitude: lon, location }
    });
    return res.data as WeatherData;
  },

  getWeather: async (lat: number = 17.9784, lon: number = 79.5941, location: string = 'Warangal, Telangana') => {
    const res = await client.get('/weather', {
      params: { latitude: lat, longitude: lon, location }
    });
    return res.data as WeatherData;
  },

  // Disease Detection
  analyzeDiseaseImage: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await client.post('/disease/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data as DiseaseAnalysisResult;
  },

  // Government Schemes
  getSchemes: async (category?: string, search?: string) => {
    const res = await client.get('/schemes', {
      params: { category, search }
    });
    return res.data as GovernmentScheme[];
  },

  // Market Prices
  getMarketPrices: async (crop?: string, state?: string) => {
    const res = await client.get('/market/prices', {
      params: { crop, state }
    });
    return res.data as MarketPrice[];
  },

  // Profile
  getProfile: async () => {
    const res = await client.get('/profile');
    return res.data as FarmerProfile;
  },

  updateProfile: async (profile: FarmerProfile) => {
    const res = await client.post('/profile', profile);
    return res.data as FarmerProfile;
  }
};
