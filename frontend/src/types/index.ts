export type Language = 'en' | 'te';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  message: string;
  language: string;
  sources?: { title: string; source: string }[];
  timestamp: string;
  isDemo?: boolean;
}

export interface WeatherForecastDay {
  date: string;
  temp_min: number;
  temp_max: number;
  condition: string;
  rain_probability: number;
}

export interface WeatherData {
  location: string;
  latitude: number;
  longitude: number;
  temperature: number;
  humidity: number;
  rainfall: number;
  wind_speed: number;
  condition: string;
  rain_probability: number;
  forecast: WeatherForecastDay[];
  farming_advice: string;
  is_demo_data: boolean;
}

export interface CropRecommendationItem {
  crop_name: string;
  telugu_name?: string;
  score: number;
  reasons: string[];
  water_requirement: string;
  telugu_water_requirement?: string;
  ideal_season: string;
  telugu_seasons?: string;
  precautions: string;
  telugu_precautions?: string;
}

export interface CropRecommendationResponse {
  recommendations: CropRecommendationItem[];
  summary_advice: string;
}

export interface DiseaseAnalysisResult {
  crop: string;
  possible_disease: string;
  telugu_name?: string;
  confidence: number;
  symptoms: string[];
  telugu_symptoms?: string[];
  management: string[];
  telugu_management?: string[];
  warning: string;
  telugu_warning?: string;
  is_demo: boolean;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  telugu_name?: string;
  category: string;
  description: string;
  eligibility: string;
  benefits: string;
  required_documents: string;
  official_url: string;
}

export interface MarketPrice {
  id: string;
  crop: string;
  telugu_crop?: string;
  market: string;
  state: string;
  district: string;
  min_price: number;
  max_price: number;
  modal_price: number;
  unit: string;
  date: string;
  trend: 'up' | 'down' | 'stable';
  is_demo_data: boolean;
}

export interface FarmerProfile {
  name: string;
  preferred_language: Language;
  location?: string;
  district?: string;
  state?: string;
  land_size_acres?: number;
  soil_type?: string;
  irrigation_type?: string;
  major_crops?: string;
}
