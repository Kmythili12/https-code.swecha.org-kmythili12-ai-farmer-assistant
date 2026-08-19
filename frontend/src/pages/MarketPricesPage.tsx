import React, { useEffect, useState } from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Minus, AlertCircle, Search, Layers, Globe } from 'lucide-react';
import { apiService } from '../services/api';
import { MarketPrice } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const MarketPricesPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [allPrices, setAllPrices] = useState<MarketPrice[]>([]);
  const [filteredPrices, setFilteredPrices] = useState<MarketPrice[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiService.getMarketPrices('')
      .then((data) => {
        setAllPrices(data);
        setFilteredPrices(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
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

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`text-xl font-bold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('marketTitle')}
            </h2>
            <p className={`text-xs text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
              {language === 'te' ? 'భారతదేశవ్యాప్తంగా అన్ని రాష్టాల వ్యవసాయ ఉత్పత్తుల మద్దతు ధరలు' : 'Daily Modal Commodity Rates across Pan-India Mandis'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-200">
          <Globe className="w-3.5 h-3.5 text-emerald-600" />
          <span className={language === 'te' ? 'font-telugu' : ''}>
            {language === 'te' ? 'భారతదేశ వ్యాప్తంగా ధరలు' : 'Pan-India Mandi Rates'}
          </span>
        </div>
      </div>

      {/* Overview Status Bar */}
      <div className="bg-emerald-800 text-white p-4 rounded-2xl shadow-md flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-emerald-300" />
          <span className={`font-bold text-sm ${language === 'te' ? 'font-telugu' : ''}`}>
            {language === 'te'
              ? `భారతదేశపు అన్ని రకాల పంటలు (${allPrices.length} పంటలు లభ్యం)`
              : `Pan-India Agricultural Crops (${allPrices.length} Total Listed)`}
          </span>
        </div>
        <span className="text-xs bg-emerald-700 text-emerald-100 font-semibold px-3 py-1 rounded-full border border-emerald-600">
          {language === 'te' ? 'అన్ని రాష్ట్రాల మార్కెట్లు' : 'All States & Mandis'}
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        {/* Search Input Box */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'te'
                ? 'భారతదేశంలోని ఏ పంటనైనా వెతకండి (ఉదా: గోధుమలు, ఆవాలు, జీలకర్ర, యాపిల్, పసుపు)...'
                : 'Search any crop across India (e.g. Wheat, Mustard, Apple, Cumin, Turmeric)...'
            }
            className={`w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 ${
              language === 'te' ? 'font-telugu' : ''
            }`}
          />
        </div>

        {/* Dropdown with Default "All Crops Overall" */}
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className={`bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 font-medium ${
            language === 'te' ? 'font-telugu' : ''
          }`}
        >
          <option value="">
            {language === 'te' ? `అన్ని పంటలు (${allPrices.length})` : `All Crops Overall (${allPrices.length})`}
          </option>
          {allPrices.map((item) => (
            <option key={item.id} value={item.crop}>
              {language === 'te' && item.telugu_crop ? item.telugu_crop : item.crop}
            </option>
          ))}
        </select>
      </div>

      {/* Prices Grid */}
      {loading ? (
        <div className={`text-center py-8 text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
          {language === 'te' ? 'భారతదేశపు మార్కెట్ మద్దతు ధరల వివరాలను సేకరిస్తోంది...' : 'Loading Pan-India market mandi prices...'}
        </div>
      ) : filteredPrices.length === 0 ? (
        <div className={`bg-white p-8 rounded-2xl text-center text-slate-500 border border-slate-200 ${language === 'te' ? 'font-telugu' : ''}`}>
          {language === 'te' ? 'మీరు వెతికిన పంట వివరాలు లభించలేదు. దయచేసి మరొక పేరుతో వెతకండి.' : 'No crop mandi prices found matching your search query.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPrices.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className={`font-extrabold text-lg text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
                    {language === 'te' && item.telugu_crop ? item.telugu_crop : item.crop}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {item.market}, {item.district} ({item.state})
                  </span>
                </div>

                <div className={`p-2 rounded-xl flex items-center ${
                  item.trend === 'up' ? 'bg-emerald-100 text-emerald-700' :
                  item.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {item.trend === 'up' && <ArrowUpRight className="w-5 h-5" />}
                  {item.trend === 'down' && <ArrowDownRight className="w-5 h-5" />}
                  {item.trend === 'stable' && <Minus className="w-5 h-5" />}
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl flex items-center justify-between">
                <div>
                  <span className={`text-xs text-slate-500 block ${language === 'te' ? 'font-telugu' : ''}`}>{t('modalRate')}</span>
                  <span className="text-2xl font-black text-emerald-700">₹{item.modal_price.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-500 block">/ {item.unit}</span>
                </div>
                <div className="text-right text-xs text-slate-500 space-y-0.5">
                  <div>Min: ₹{item.min_price}</div>
                  <div>Max: ₹{item.max_price}</div>
                  <div className="text-[10px] text-slate-400">Date: {item.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
