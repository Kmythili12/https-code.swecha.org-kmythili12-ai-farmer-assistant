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
  if (typeof window !== 'undefined' && window.location.hostname) {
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
    const res = await axios.get(`http://${hostname}:8000/health`);
    return res.data;
  },

  // AI Chat
  sendChatMessage: async (message: string, language: string = 'en', session_id?: string) => {
    const res = await client.post('/chat', { message, language, session_id });
    return res.data;
  },

  // Weather
  getWeather: async (lat: number = 17.9784, lon: number = 79.5941, location: string = 'Warangal, Telangana'): Promise<WeatherData> => {
    const res = await client.get('/weather', { params: { latitude: lat, longitude: lon, location } });
    return res.data;
  },

  // Crop Recommendation
  recommendCrops: async (soil_type: string, season: string, water_availability: string): Promise<CropRecommendationResponse> => {
    const res = await client.post('/crops/recommend', { soil_type, season, water_availability });
    return res.data;
  },

  // Disease Detection
  analyzeDiseaseImage: async (file: File): Promise<DiseaseAnalysisResult> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await client.post('/disease/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  // Voice STT
  sendSpeechAudio: async (audioBlob: Blob, language: string = 'en'): Promise<{ text: string; language: string }> => {
    const formData = new FormData();
    formData.append('file', audioBlob, 'speech.wav');
    formData.append('language', language);
    const res = await client.post('/voice/stt', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  // Government Schemes
  getSchemes: async (search?: string, category?: string): Promise<GovernmentScheme[]> => {
    const res = await client.get('/schemes', { params: { search, category } });
    return res.data;
  },

  // Market Prices
  getMarketPrices: async (crop?: string, state?: string): Promise<MarketPrice[]> => {
    const res = await client.get('/market/prices', { params: { crop, state } });
    return res.data;
  },

  // Farmer Profile
  getProfile: async (): Promise<FarmerProfile> => {
    const res = await client.get('/profile');
    return res.data;
  },

  updateProfile: async (profile: FarmerProfile): Promise<FarmerProfile> => {
    const res = await client.post('/profile', profile);
    return res.data;
  },
};
