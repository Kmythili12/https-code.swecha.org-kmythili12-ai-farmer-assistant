import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface Dictionary {
  [key: string]: {
    en: string;
    te: string;
  };
}

const translations: Dictionary = {
  appTitle: { en: "AI Farmer Assistant", te: "ఏఐ రైతు సహాయకుడు" },
  subTitle: { en: "Smart Agriculture Advisor for Modern Farming", te: "ఆధునిక వ్యవసాయానికి తెలివైన మార్గదర్శి" },
  askAI: { en: "Ask AI Assistant", te: "ఏఐ సహాయకుడిని అడగండి" },
  askAIDesc: { en: "Get instant farming advice in English or Telugu", te: "వ్యవసాయ సందేహాలకు తక్షణ సమాధానాలు పొందండి" },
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
  sourcesUsed: { en: "Sources Used", te: "ఆధారాలు" },
  demoNotice: { en: "Demo Data Mode Enabled", te: "డెమో డేటా మోడ్ అందుబాటులో ఉంది" }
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
