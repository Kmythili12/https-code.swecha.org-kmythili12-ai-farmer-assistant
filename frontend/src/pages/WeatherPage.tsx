import React, { useEffect, useState } from 'react';
import { CloudSun, Droplets, Wind, Thermometer, AlertCircle } from 'lucide-react';
import { apiService } from '../services/api';
import { WeatherData } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const WeatherPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.getWeather()
      .then(setWeather)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className={`p-8 text-center text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
      {language === 'te' ? 'ప్రత్యక్ష వాతావరణ సమాచారాన్ని సేకరిస్తోంది...' : 'Loading live weather insights...'}
    </div>;
  }

  if (!weather) {
    return <div className="p-8 text-center text-red-500">Unable to load weather information.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-600 to-blue-700 p-6 sm:p-8 rounded-3xl text-white shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className={`text-xs uppercase tracking-wider font-semibold text-sky-200 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('weatherTitle')}: {weather.location}
            </span>
            <h2 className="text-3xl font-extrabold">{weather.temperature}°C</h2>
            <p className="text-sky-100 font-medium text-base">{weather.condition}</p>
          </div>
          <CloudSun className="w-16 h-16 text-sky-200" />
        </div>

        <div className="inline-flex items-center space-x-1.5 bg-sky-900/40 text-sky-200 text-xs px-3 py-1 rounded-full border border-sky-400/30">
          <AlertCircle className="w-3.5 h-3.5" />
          <span className={language === 'te' ? 'font-telugu' : ''}>{t('liveWeatherDataActive')}</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <span className={`text-xs text-slate-500 block ${language === 'te' ? 'font-telugu' : ''}`}>{t('humidityLabel')}</span>
            <span className="font-bold text-slate-800 text-base">{weather.humidity}%</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-sky-50 text-sky-600 rounded-xl">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <span className={`text-xs text-slate-500 block ${language === 'te' ? 'font-telugu' : ''}`}>{t('rainProbLabel')}</span>
            <span className="font-bold text-slate-800 text-base">{weather.rain_probability}%</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <span className={`text-xs text-slate-500 block ${language === 'te' ? 'font-telugu' : ''}`}>{t('windSpeedLabel')}</span>
            <span className="font-bold text-slate-800 text-base">{weather.wind_speed} km/h</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <span className={`text-xs text-slate-500 block ${language === 'te' ? 'font-telugu' : ''}`}>{t('rainfallLabel')}</span>
            <span className="font-bold text-slate-800 text-base">{weather.rainfall} mm</span>
          </div>
        </div>
      </div>

      {/* AI Integrated Farming Advice */}
      <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm space-y-2">
        <h3 className={`font-bold text-emerald-900 text-base flex items-center space-x-2 ${language === 'te' ? 'font-telugu' : ''}`}>
          <span>🌦️ {t('aiWeatherAdvice')}</span>
        </h3>
        <p className={`text-emerald-800 text-sm leading-relaxed font-medium ${language === 'te' ? 'font-telugu' : ''}`}>
          {weather.farming_advice}
        </p>
      </div>

      {/* 5-Day Forecast */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className={`font-bold text-slate-800 text-base ${language === 'te' ? 'font-telugu' : ''}`}>{t('fiveDayForecast')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {weather.forecast.map((day, idx) => (
            <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center space-y-1">
              <span className={`text-xs font-semibold text-slate-700 block ${language === 'te' ? 'font-telugu' : ''}`}>{day.date}</span>
              <CloudSun className="w-6 h-6 text-sky-600 mx-auto" />
              <span className="text-xs text-slate-500 block">{day.condition}</span>
              <span className="text-xs font-bold text-slate-800 block">{day.temp_min}°C / {day.temp_max}°C</span>
              <span className="text-[10px] text-blue-600 font-semibold block">🌧️ {day.rain_probability}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
