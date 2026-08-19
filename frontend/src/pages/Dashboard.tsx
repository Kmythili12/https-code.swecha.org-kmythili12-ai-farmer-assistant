import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquareText, 
  Sprout, 
  CloudSun, 
  ScanSearch, 
  Landmark, 
  TrendingUp, 
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { apiService } from '../services/api';
import { WeatherData, FarmerProfile } from '../types';

export const Dashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [profile, setProfile] = useState<FarmerProfile | null>(null);

  useEffect(() => {
    apiService.getWeather().then(setWeather).catch(console.error);
    apiService.getProfile().then(setProfile).catch(console.error);
  }, []);

  const featureCards = [
    {
      id: 'chat',
      title: t('askAI'),
      titleTe: '🤖 ఏఐ సహాయకుడిని అడగండి',
      desc: t('askAIDesc'),
      path: '/chat',
      icon: MessageSquareText,
      color: 'from-emerald-600 to-teal-700',
      badge: 'RAG Powered'
    },
    {
      id: 'crops',
      title: t('cropRecommendation'),
      titleTe: '🌱 పంట రకాల సిఫార్సు',
      desc: t('cropRecDesc'),
      path: '/crops',
      icon: Sprout,
      color: 'from-green-600 to-emerald-700',
      badge: 'Soil & Season'
    },
    {
      id: 'weather',
      title: t('weather'),
      titleTe: '🌦️ వాతావరణ సలహాలు',
      desc: t('weatherDesc'),
      path: '/weather',
      icon: CloudSun,
      color: 'from-sky-600 to-blue-700',
      badge: weather ? `${weather.temperature}°C` : 'Live / Demo'
    },
    {
      id: 'disease',
      title: t('diseaseDetection'),
      titleTe: '📷 తెగుళ్ల గుర్తింపు',
      desc: t('diseaseDesc'),
      path: '/disease',
      icon: ScanSearch,
      color: 'from-amber-600 to-orange-700',
      badge: 'Visual AI'
    },
    {
      id: 'schemes',
      title: t('schemes'),
      titleTe: '🏛️ ప్రభుత్వ పథకాలు',
      desc: t('schemesDesc'),
      path: '/schemes',
      icon: Landmark,
      color: 'from-indigo-600 to-purple-700',
      badge: 'Kisan Portal'
    },
    {
      id: 'market',
      title: t('marketPrices'),
      titleTe: '💰 మార్కెట్ ధరలు',
      desc: t('marketDesc'),
      path: '/market',
      icon: TrendingUp,
      color: 'from-emerald-700 to-green-800',
      badge: 'Mandi Rates'
    },
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Hero Banner */}
      <div className="gradient-banner rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 bg-emerald-900/50 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-200 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Multilingual Agriculture AI (English + తెలుగు)</span>
          </div>
          <h1 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${language === 'te' ? 'font-telugu leading-snug' : ''}`}>
            {language === 'te' ? 'రైతు నేస్తం — మీ డిజిటల్ వ్యవసాయ సహాయకుడు' : 'Smart Farming Insights & AI Support for Every Farmer'}
          </h1>
          <p className="text-emerald-100 text-base sm:text-lg leading-relaxed">
            Get instant answers for crop cultivation, fertilizer dosages, rain alerts, pest control guidance, government subsidies, and mandi rates.
          </p>

          {profile && (
            <div className="flex items-center space-x-3 bg-emerald-900/40 p-3 rounded-xl border border-emerald-600/30 text-xs sm:text-sm text-emerald-200">
              <UserCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>
                Farmer: <strong className="text-white">{profile.name}</strong> ({profile.district}, {profile.state}) | Soil: <strong className="text-white">{profile.soil_type}</strong> | Crops: <strong className="text-white">{profile.major_crops}</strong>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featureCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.id}
              to={card.path}
              className="group bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-md group-hover:scale-110 transition duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                    {card.badge}
                  </span>
                </div>
                <h3 className={`text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-700 transition ${language === 'te' ? 'font-telugu' : ''}`}>
                  {language === 'te' ? card.titleTe : card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {card.desc}
                </p>
              </div>

              <div className="flex items-center text-sm font-semibold text-emerald-600 group-hover:text-emerald-700 space-x-1 pt-4 border-t border-slate-100">
                <span>Explore Feature</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
