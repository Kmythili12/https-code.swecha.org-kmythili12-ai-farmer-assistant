import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface Dictionary {
  [key: string]: {
    en: string;
    te: string;
  };
}

const translations: Dictionary = {
  // App Titles
  appTitle: { en: "AI Farmer Assistant", te: "ఏఐ రైతు సహాయకుడు" },
  subTitle: { en: "Smart Agriculture Advisor for Modern Farming", te: "ఆధునిక వ్యవసాయానికి తెలివైన మార్గదర్శి" },
  
  // Navigation
  navHome: { en: "Home", te: "ముఖ్య పేజీ" },
  navAskAI: { en: "Ask AI", te: "ఏఐ సహాయకుడు" },
  navCrops: { en: "Crops", te: "పంటల సిఫార్సు" },
  navWeather: { en: "Weather", te: "వాతావరణం" },
  navDisease: { en: "Disease Detection", te: "తెగుళ్ల గుర్తింపు" },
  navSchemes: { en: "Schemes", te: "ప్రభుత్వ పథకాలు" },
  navMarket: { en: "Market Prices", te: "మార్కెట్ ధరలు" },
  navProfile: { en: "Profile", te: "రైతు ప్రొఫైల్" },

  // Dashboard Cards
  askAI: { en: "Ask AI Assistant", te: "ఏఐ సహాయకుడిని అడగండి" },
  askAIDesc: { en: "Get instant farming advice in English or Telugu", te: "సాగు, ఎరువులు మరియు తెగుళ్ల సందేహాలకు తక్షణ తెలుగు సమాధానాలు" },
  cropRecommendation: { en: "Crop Recommendation", te: "పంట రకాల సిఫార్సు" },
  cropRecDesc: { en: "Discover best suited crops for your soil and season", te: "మీ నేల మరియు కాలానికి అనుకూలమైన పంటలను ఎంచుకోండి" },
  weather: { en: "Weather Advice", te: "వాతావరణ హెచ్చరికలు" },
  weatherDesc: { en: "Rain probability, temperature & field operation tips", te: "వర్ష సూచన మరియు పొలం పనుల వాతావరణ సలహాలు" },
  diseaseDetection: { en: "Disease Detection", te: "పంట తెగుళ్ల గుర్తింపు" },
  diseaseDesc: { en: "Upload leaf image for instant symptom analysis", te: "ఆకు ఫోటో అప్‌లోడ్ చేసి తెగులు లక్షణాలు తెలుసుకోండి" },
  schemes: { en: "Government Schemes", te: "ప్రభుత్వ పథకాలు" },
  schemesDesc: { en: "Search Kisan schemes, subsidies and eligibility", te: "రైతు సంక్షేమ పథకాలు, సబ్సిడీల పూర్తి సమాచారం" },
  marketPrices: { en: "Market Prices", te: "మార్కెట్ ధరలు" },
  marketDesc: { en: "Check crop mandi prices and market trends", te: "వివిధ మార్కెట్లలో పంటల తాజా మద్దతు ధరలు" },
  profile: { en: "Farmer Profile", te: "రైతు ప్రొఫైల్" },
  profileDesc: { en: "Manage your farm details for personalized AI advice", te: "మీ పొలం వివరాలను నమోదు చేసి వ్యక్తిగత సలహాలు పొందండి" },
  exploreFeature: { en: "Explore Feature", te: "వివరాలు చూడండి" },

  // Crop Recommendation
  cropRecTitle: { en: "Crop Recommendation Engine", te: "పంట రకాల సిఫార్సు వ్యవసాయ సూచిక" },
  cropRecSub: { en: "Transparent Rule-Based Agronomical Matching for Soil, Season & Water Availability", te: "మీ పొలం నేల, కాలం మరియు నీటి సౌకర్యానికి అనుకూలమైన పంటల ఎంపిక" },
  selectSoil: { en: "Select Farm Soil & Environmental Conditions", te: "పొలం నేల రకం మరియు సాగు వివరాలను ఎంచుకోండి" },
  soilTypeLabel: { en: "Soil Type (నేల రకం)", te: "నేల రకం" },
  seasonLabel: { en: "Season (పంట కాలం)", te: "పంట కాలం" },
  waterLabel: { en: "Water Availability (నీటి సౌకర్యం)", te: "నీటి సౌకర్యం" },
  btnEvaluate: { en: "Get Ranked Crop Recommendations", te: "అనుకూల పంటల వివరాలు పొందుము" },
  evaluating: { en: "Evaluating Rules...", te: "సమాచారాన్ని విశ్లేషిస్తోంది..." },
  matchScore: { en: "Match Score", te: "అనుకూలత శాతము" },
  scoringReasons: { en: "Scoring Reasons:", te: "సిఫార్సు చేయడానికి కారణాలు:" },
  precautionLabel: { en: "Precaution:", te: "ముందు జాగ్రత్త చర్యలు:" },
  waterDemand: { en: "Water Demand", te: "నీటి అవసరం" },

  // Weather Page
  weatherTitle: { en: "Field Location", te: "పొలం ప్రాంతము" },
  humidityLabel: { en: "Humidity", te: "వాతావరణ తేమ" },
  rainProbLabel: { en: "Rain Prob.", te: "వర్ష సూచన" },
  windSpeedLabel: { en: "Wind Speed", te: "గాలి వేగం" },
  rainfallLabel: { en: "Rainfall", te: "వర్షపాతం" },
  aiWeatherAdvice: { en: "AI Weather-Integrated Field Advice", te: "ఏఐ వాతావరణ ఆధారిత వ్యవసాయ సలహా" },
  fiveDayForecast: { en: "5-Day Weather Forecast", te: "5 రోజుల వాతావరణ సూచన" },
  liveWeatherDataActive: { en: "Live Open-Meteo Weather Data Active", te: "ప్రత్యక్ష వాతావరణ సమాచారం అందుబాటులో ఉంది" },

  // Disease Page
  diseaseTitle: { en: "Crop Disease Detection AI", te: "పంట తెగుళ్ల ఏఐ నిర్ధారణ వ్యవస్థ" },
  diseaseSub: { en: "Upload leaf photo for symptom analysis & organic management practices", te: "పంట ఆకు ఫోటో అప్‌లోడ్ చేసి నివారణ పద్ధతులు తెలుసుకోండి" },
  clickPhoto: { en: "Click to select crop leaf photo (Tomato, Cotton, Paddy)", te: "టమాటా, పత్తి, వరి ఆకు ఫోటోను ఇక్కడ అప్‌లోడ్ చేయండి" },
  analyzeBtn: { en: "Analyze Disease Symptoms", te: "తెగులు లక్షణాలను విశ్లేషించండి" },
  analyzingBtn: { en: "Analyzing Leaf Image...", te: "చిత్రాన్ని విశ్లేషిస్తోంది..." },
  targetCrop: { en: "Target Crop", te: "పంట పేరు" },
  observedSymptoms: { en: "Observed Symptoms:", te: "గమనించిన తెగులు లక్షణాలు:" },
  managementPractices: { en: "Management & Cultural Practices:", te: "నివారణ మరియు యాజమాన్య పద్ధతులు:" },

  // Schemes Page
  schemesTitle: { en: "Government Agricultural Schemes", te: "ప్రభుత్వ రైతు సంక్షేమ పథకాలు" },
  schemesSub: { en: "Verified Kisan Subsidies, Crop Insurance & Direct Benefit Transfer Schemes", te: "రైతు సబ్సిడీలు, పంట భీమా మరియు ఆర్థిక సాయం పథకాలు" },
  searchSchemes: { en: "Search scheme name (e.g. PM-KISAN, Rythu Bandhu)...", te: "పథకం పేరును వెతకండి (ఉదా: పిఎం కిసాన్, రైతు బంధు)..." },
  allCategories: { en: "All Categories", te: "అన్ని రకాలు" },
  officialPortal: { en: "Official Portal", te: "అధికారిక వెబ్‌సైట్" },
  eligibilityCriteria: { en: "Eligibility Criteria:", te: "పథకం అర్హతలు:" },
  financialBenefits: { en: "Financial Benefits:", te: "ఆర్థిక లబ్ధి వివరాలు:" },
  reqDocs: { en: "Required Documents:", te: "కావలసిన ధృవీకరణ పత్రాలు:" },

  // Market Prices Page
  marketTitle: { en: "Agricultural Market Mandi Rates", te: "వ్యవసాయ మార్కెట్ మద్దతు ధరలు" },
  marketSub: { en: "Daily Modal Commodity Rates across Telangana & Andhra Pradesh Mandis", te: "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ మార్కెట్లలో పంటల సగటు ధరలు" },
  filterCrop: { en: "Filter Crop:", te: "పంటను ఎంచుకోండి:" },
  allCrops: { en: "All Crops", te: "అన్ని పంటలు" },
  modalRate: { en: "Modal Rate", te: "సగటు ధర" },
  verifiedMandiRates: { en: "Verified Mandi Rates", te: "ధృవీకరించబడిన మార్కెట్ ధరలు" },

  // Profile Page
  profileTitle: { en: "Farmer Profile Management", te: "రైతు ప్రొఫైల్ వివరాల నిర్వహణ" },
  profileSub: { en: "Personalize AI agronomy responses by updating your land & crop details", te: "మీ పొలం వివరాలను నమోదు చేసి వ్యక్తిగత ఏఐ సలహాలు పొందండి" },
  farmerName: { en: "Farmer Name", te: "రైతు పేరు" },
  prefLang: { en: "Preferred Language", te: "ఎంచుకున్న భాష" },
  district: { en: "District", te: "జిల్లా" },
  state: { en: "State", te: "రాష్ట్రం" },
  landSize: { en: "Land Size (Acres)", te: "పొలం విస్తీర్ణం (ఎకరాలు)" },
  soilType: { en: "Soil Type", te: "నేల రకం" },
  irrigationType: { en: "Irrigation Type", te: "నీటి పారుదల రకం" },
  majorCrops: { en: "Major Crops Cultivated", te: "సాగు చేసే ప్రధాన పంటలు" },
  saveProfile: { en: "Save Farmer Profile", te: "ప్రొఫైల్ వివరాలను భద్రపరచండి" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language] || translations[key]['en'];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
