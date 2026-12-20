import React, { useEffect, useState } from 'react';
import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Search,
  Globe,
  Layers,
  RefreshCw,
} from 'lucide-react';
import { apiService } from '../services/api';
import { MarketPrice } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const MarketPricesPage: React.FC = () => {
  const { language: lang, t } = useLanguage();
  const [allPrices, setAllPrices] = useState<MarketPrice[]>([]);
  const [filteredPrices, setFilteredPrices] = useState<MarketPrice[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPrices = () => {
    setLoading(true);
    setError('');
    apiService.getMarketPrices('')
      .then((data) => {
        setAllPrices(data);
        setFilteredPrices(data);
      })
      .catch(() => setError(lang === 'te'
        ? 'మార్కెట్ ధరలను పొందలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.'
        : 'Market prices could not be loaded. Please try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPrices();
  }, []);

  useEffect(() => {
    let result = allPrices;

    if (selectedCrop) {
      result = result.filter(p => p.crop === selectedCrop);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        p => p.crop.toLowerCase().includes(q) ||
             (p.telugu_crop || '').toLowerCase().includes(q) ||
             p.market.toLowerCase().includes(q) ||
             p.district.toLowerCase().includes(q) ||
             p.state.toLowerCase().includes(q)
      );
    }

    setFilteredPrices(result);
  }, [searchQuery, selectedCrop, allPrices]);

  const cropCount = allPrices.length;

  // Compute stat text based on language
  let statText: string;
  if (lang === 'te') {
    statText = 'మొత్తం పంటలు: ' + cropCount;
  } else {
    statText = 'Pan-India Agricultural Crops ' + cropCount + ' Total Listed';
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-50 to-slate-50 p-6 rounded-3xl border border-emerald-200 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-100 rounded-xl">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h2 className={`text-2xl font-bold text-slate-800 ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t('marketTitle')}
            </h2>
            <p className={`text-sm text-slate-500 ${lang === 'te' ? 'font-telugu' : ''}`}>
              {lang === 'te'
                ? 'భారతదేశవ్యాప్తంగా అన్ని राषि crop mandi rates'
                : 'Daily Modal Commodity Rates across Pan-India Mandis'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-800 text-xs font-medium px-4 py-2 rounded-full border border-emerald-200 transition-colors hover:bg-emerald-100">
          <Globe className="w-3.5 h-3.5 text-emerald-600" />
          <span className={lang === 'te' ? 'font-telugu' : ''}>
            {lang === 'te' ? 'మార్కెట్ ధరల సమాచారం' : 'Market price information'}
          </span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-emerald-300" />
          <span className={`font-bold text-sm ${lang === 'te' ? 'font-telugu' : ''}`}>
            {statText}
          </span>
        </div>
        <span className="text-xs bg-emerald-700 text-emerald-100 font-semibold px-3 py-1.5 rounded-full border border-emerald-600">
          {allPrices.length > 0 && allPrices.every((price) => !price.is_demo_data)
            ? (lang === 'te' ? 'ప్రభుత్వ మార్కెట్ డేటా' : 'Government market data')
            : (lang === 'te' ? 'నమూనా ధరలు — ప్రత్యక్షం కాదు' : 'Reference prices — not live')}
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">

        {/* Search Input */}
        <div className="relative flex-1 flex items-center">
          <Search className="w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'te'
                ? 'భారతodox में कोई फसल खोजें (उदा: गेहूं, सरसों, सेब, जीरा, हल्दी)...'
                : 'Search any crop across India (e.g. Wheat, Mustard, Apple, Cumin, Turmeric)...'
            }
            className={`w-full pl-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          />
        </div>

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className={`bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 ${
            lang === 'te' ? 'font-telugu' : ''
          }`}
        >
          <option value="">
            {lang === 'te' ? `అన్ని పంటలు (${cropCount})` : `All Crops Overall (${cropCount})`}
          </option>
          {allPrices.map((item) => (
            <option key={item.id} value={item.crop}>
              {lang === 'te' && item.telugu_crop ? item.telugu_crop : item.crop}
            </option>
          ))}
        </select>
      </div>

      {/* Prices Grid */}
      {loading ? (
        <div className={`text-center py-8 text-slate-500 ${lang === 'te' ? 'font-telugu' : ''}`}>
          {lang === 'te' ? 'fetching market mandi prices...' : 'Loading Pan-India market mandi prices...'}
        </div>
      ) : error ? (
        <div role="alert" className={`bg-white p-8 rounded-2xl text-center text-red-700 border border-red-200 ${lang === 'te' ? 'font-telugu' : ''}`}>
          <p>{error}</p>
          <button
            type="button"
            onClick={loadPrices}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <RefreshCw className="h-4 w-4" />
            {lang === 'te' ? 'మళ్లీ ప్రయత్నించండి' : 'Retry'}
          </button>
        </div>
      ) : filteredPrices.length === 0 ? (
        <div className={`bg-white p-8 rounded-2xl text-center text-slate-500 border border-slate-200 ${lang === 'te' ? 'font-telugu' : ''}`}>
          {lang === 'te' ? 'మీరు whip crop details not found. Please try another name.' : 'No crop mandi prices found matching your search query.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPrices.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-emerald-200"
            >
              <div className="p-5 border-b border-slate-100">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className={`font-extrabold text-lg text-slate-800 ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {lang === 'te' && item.telugu_crop ? item.telugu_crop : item.crop}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {item.market}, {item.district} ({item.state})
                    </span>
                  </div>

                  <div
                    className={`p-2 rounded-xl flex items-center ${
                      item.trend === 'up'
                        ? 'bg-emerald-100 text-emerald-600'
                        : item.trend === 'down'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {item.trend === 'up' && <ArrowUpRight className="w-4 h-4" />}
                    {item.trend === 'down' && <ArrowDownRight className="w-4 h-4" />}
                    {item.trend === 'stable' && <Minus className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <span className={`text-sm text-slate-500 block ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t('modalRate')}
                  </span>
                  <span className="text-xl font-bold text-emerald-600">₹{item.modal_price.toLocaleString()}</span>
                  <span className="text-[8px] text-slate-400 block">/ {item.unit}</span>
                </div>
                <div className="text-right text-sm text-slate-500 space-y-1">
                  <div>Min: ₹{item.min_price}</div>
                  <div>Max: ₹{item.max_price}</div>
                  <div className="text-[8px] text-slate-400">Date: {item.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};