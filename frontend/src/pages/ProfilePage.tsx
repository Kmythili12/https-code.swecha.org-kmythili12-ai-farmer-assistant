import React, { useEffect, useState } from 'react';
import { User, Save, CheckCircle2, Volume2, Sparkles, Droplets, Mountain, Search, CheckSquare, Square } from 'lucide-react';
import { apiService } from '../services/api';
import { FarmerProfile } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';

export const ProfilePage: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [profile, setProfile] = useState<FarmerProfile>({
    name: 'రైతు సోదరుడు (Farmer)',
    preferred_language: 'te',
    location: 'Warangal',
    district: 'Warangal',
    state: 'Telangana',
    land_size_acres: 3,
    soil_type: 'Red Soil (ఎర్ర నేలలు)',
    irrigation_type: 'Borewell (బోరు బావి)',
    major_crops: 'Paddy, Cotton, Maize (వరి, పత్తి, మొక్కజొన్న)'
  });

  const [loading, setLoading] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [cropSearch, setCropSearch] = useState('');

  useEffect(() => {
    apiService.getProfile()
      .then((data) => {
        if (data) setProfile(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const navigate = useNavigate();

  const handleSave = async (updatedProfile?: FarmerProfile) => {
    const toSave = updatedProfile || profile;
    try {
      const updated = await apiService.updateProfile(toSave);
      // Update profile state only - do NOT auto-change language
      setProfile(updated);
      setSavedSuccess(true);
      // Reset success state after 3 seconds
      setTimeout(() => setSavedSuccess(false), 3000);
      // Navigate back to home page after saving
      navigate('/');
    } catch (err) {
      console.error('Profile save error:', err);
      // Show error state for 3 seconds
      setSavedSuccess(false);
      setTimeout(() => setSavedSuccess(true), 3000);
    }
  };

  // Comprehensive List of All Pan-India Crops
  const allCropsList = [
    { nameEn: "Paddy / Rice", nameTe: "వరి", icon: "🌾" },
    { nameEn: "Cotton", nameTe: "పత్తి", icon: "☁️" },
    { nameEn: "Maize (Corn)", nameTe: "మొక్కజొన్న", icon: "🌽" },
    { nameEn: "Groundnut", nameTe: "వేరుశనగ", icon: "🥜" },
    { nameEn: "Chilli", nameTe: "ఎండు మిరప", icon: "🌶️" },
    { nameEn: "Tomato", nameTe: "టమాటా", icon: "🍅" },
    { nameEn: "Wheat", nameTe: "గోధుమలు", icon: "🌾" },
    { nameEn: "Mustard", nameTe: "ఆవాలు", icon: "🌼" },
    { nameEn: "Turmeric", nameTe: "పసుపు", icon: "🟡" },
    { nameEn: "Red Gram (Pigeonpea)", nameTe: "కందులు", icon: "🫘" },
    { nameEn: "Black Gram (Urad)", nameTe: "మినుములు", icon: "🟣" },
    { nameEn: "Green Gram (Moong)", nameTe: "పెసలు", icon: "🟢" },
    { nameEn: "Onion", nameTe: "ఉల్లిపాయలు", icon: "🧅" },
    { nameEn: "Potato", nameTe: "బంగాళదుంప", icon: "🥔" },
    { nameEn: "Soybean", nameTe: "సోయాచిక్కుడు", icon: "🫛" },
    { nameEn: "Sugarcane", nameTe: "చెరకు", icon: "🎋" },
    { nameEn: "Jowar (Sorghum)", nameTe: "జొన్నలు", icon: "🌾" },
    { nameEn: "Bajra (Pearl Millet)", nameTe: "సజ్జలు", icon: "🌾" },
    { nameEn: "Ragi (Finger Millet)", nameTe: "రాగులు", icon: "🌾" },
    { nameEn: "Mango", nameTe: "మామిడి", icon: "🥭" },
    { nameEn: "Banana", nameTe: "అరటి", icon: "🍌" },
    { nameEn: "Apple", nameTe: "యాపిల్", icon: "🍎" },
    { nameEn: "Coconut", nameTe: "కొబ్బరికాయలు", icon: "🥥" },
    { nameEn: "Garlic", nameTe: "వెల్లుల్లి", icon: "🧄" },
    { nameEn: "Ginger", nameTe: "అల్లం", icon: "🫚" },
    { nameEn: "Cumin (Jeera)", nameTe: "జీలకర్ర", icon: "🌱" },
    { nameEn: "Brinjal", nameTe: "వంకాయ", icon: "🍆" },
    { nameEn: "Okra (Lady Finger)", nameTe: "బెండకాయ", icon: "🥬" },
    { nameEn: "Jute", nameTe: "జనపనార", icon: "🧶" },
    { nameEn: "Sunflower", nameTe: "పొద్దుతిరుగుడు", icon: "🌻" }
  ];

  // Selected crops management
  const selectedCropsArray = (profile.major_crops || '').split(',').map(s => s.trim()).filter(Boolean);

  const isCropSelected = (cropTe: string, cropEn: string) => {
    return selectedCropsArray.some(c => c.includes(cropTe) || c.includes(cropEn));
  };

  const toggleCropSelection = (cropTe: string, cropEn: string) => {
    const displayName = `${cropTe} (${cropEn})`;
    let updatedArray = [...selectedCropsArray];

    const existingIndex = updatedArray.findIndex(c => c.includes(cropTe) || c.includes(cropEn));
    if (existingIndex >= 0) {
      updatedArray.splice(existingIndex, 1);
    } else {
      updatedArray.push(displayName);
    }

    setProfile({ ...profile, major_crops: updatedArray.join(', ') });
  };

  const toggleSelectAllCrops = () => {
    if (selectedCropsArray.length === allCropsList.length) {
      // Unselect all
      setProfile({ ...profile, major_crops: '' });
    } else {
      // Select all crops
      const allNames = allCropsList.map(c => `${c.nameTe} (${c.nameEn})`).join(', ');
      setProfile({ ...profile, major_crops: allNames });
    }
  };

  // Presets
  const applyPreset = (presetName: string) => {
    let preset: FarmerProfile = { ...profile };

    if (presetName === 'warangal_paddy') {
      preset = {
        name: 'మల్లయ్య (Mallaiah)',
        preferred_language: 'te',
        location: 'Warangal',
        district: 'Warangal',
        state: 'Telangana',
        land_size_acres: 3,
        soil_type: 'Red Soil (ఎర్ర నేలలు)',
        irrigation_type: 'Borewell (బోరు బావి)',
        major_crops: 'వరి (Paddy), మొక్కజొన్న (Maize), పత్తి (Cotton)'
      };
    } else if (presetName === 'adilabad_cotton') {
      preset = {
        name: 'రాములు (Ramulu)',
        preferred_language: 'te',
        location: 'Adilabad',
        district: 'Adilabad',
        state: 'Telangana',
        land_size_acres: 5,
        soil_type: 'Black Cotton Soil (నల్లరేగడి నేలలు)',
        irrigation_type: 'Rainfed (వర్షాధార సాగు)',
        major_crops: 'పత్తి (Cotton), సోయాచిక్కుడు (Soybean), కందులు (Red Gram)'
      };
    } else if (presetName === 'guntur_chilli') {
      preset = {
        name: 'వెంకటేశ్వర్లు (Venkateswarlu)',
        preferred_language: 'te',
        location: 'Guntur',
        district: 'Guntur',
        state: 'Andhra Pradesh',
        land_size_acres: 2,
        soil_type: 'Clay Loam (మట్టి నేలలు)',
        irrigation_type: 'Canal Irrigation (కాలువ నీరు)',
        major_crops: 'ఎండు మిరప (Chilli), టమాటా (Tomato), పసుపు (Turmeric)'
      };
    }

    setProfile(preset);
    handleSave(preset);
  };

  // Voice Guidance Speaker
  const speakGuidance = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const voiceText = language === 'te'
      ? "రైతు సోదరా! ఇక్కడ అన్ని రకాల పంటలు కలవు. 'అన్ని పంటలు ఎంచుకోండి' బటన్ నొక్కి లేదా మీకు కావలసిన పంటల బొమ్మలపై క్లిక్ చేసి భద్రపరచండి."
      : "Farmer brother! All crops across India are available here. Tap 'Select All Crops' or click individual crop cards to set up your profile.";

    const utterance = new SpeechSynthesisUtterance(voiceText);
    utterance.lang = language === 'te' ? 'te-IN' : 'en-US';
    utterance.onend = () => setSpeaking(false);
    
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const soilOptions = [
    { labelEn: "Red Soil", labelTe: "ఎర్ర నేలలు", val: "Red Soil (ఎర్ర నేలలు)", color: "bg-red-50 border-red-200 text-red-900" },
    { labelEn: "Black Soil", labelTe: "నల్లరేగడి నేలలు", val: "Black Cotton Soil (నల్లరేగడి నేలలు)", color: "bg-slate-100 border-slate-300 text-slate-900" },
    { labelEn: "Clay Loam", labelTe: "మట్టి నేలలు", val: "Clay Loam (మట్టి నేలలు)", color: "bg-amber-50 border-amber-200 text-amber-900" },
    { labelEn: "Sandy Soil", labelTe: "ఇసుక నేలలు", val: "Sandy Loam (ఇసుక నేలలు)", color: "bg-yellow-50 border-yellow-200 text-yellow-900" }
  ];

  const waterOptions = [
    { labelEn: "Borewell", labelTe: "బోరు బావి", val: "Borewell (బోరు బావి)" },
    { labelEn: "Canal", labelTe: "కాలువ / చెరువు", val: "Canal Irrigation (కాలువ నీరు)" },
    { labelEn: "Rainfed", labelTe: "వర్షాధార సాగు", val: "Rainfed (వర్షాధార సాగు)" }
  ];

  // Filter crops based on search query
  const filteredCrops = allCropsList.filter(c => 
    c.nameEn.toLowerCase().includes(cropSearch.toLowerCase()) ||
    c.nameTe.includes(cropSearch)
  );

  if (loading) {
    return <div className={`text-center py-8 text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
      {language === 'te' ? 'రైతు వివరాలను సేకరిస్తోంది...' : 'Loading farmer profile...'}
    </div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header with Audio Assistance */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`text-xl font-bold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('profileTitle')}
            </h2>
            <p className={`text-xs text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
              {language === 'te' ? 'భారతదేశపు అన్ని రకాల పంటలు & నేల వివరాలు ఎంచుకునే ప్రొఫైల్' : 'Select All Pan-India Crops & Farm Details for Your Profile'}
            </p>
          </div>
        </div>

        <button
          onClick={speakGuidance}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs transition ${
            speaking ? 'bg-amber-500 text-white animate-pulse' : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
          } ${language === 'te' ? 'font-telugu' : ''}`}
        >
          <Volume2 className="w-4 h-4" />
          <span>{speaking ? 'వివరణ ఆపు' : (language === 'te' ? '🔊 వాయిస్ సలహా వినండి' : '🔊 Voice Assistant')}</span>
        </button>
      </div>

      {savedSuccess && (
        <div className={`bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-2xl flex items-center space-x-2 text-sm font-semibold ${language === 'te' ? 'font-telugu' : ''}`}>
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{language === 'te' ? 'రైతు ప్రొఫైల్ విజయవంతంగా భద్రపరచబడింది!' : 'Profile saved successfully! AI will customize farming advice for your crops.'}</span>
        </div>
      )}

      {/* ONE-TAP REGIONAL PRESETS */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 p-6 rounded-3xl text-white shadow-lg space-y-3">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <h3 className={`font-extrabold text-base ${language === 'te' ? 'font-telugu' : ''}`}>
            {language === 'te' ? 'ఉదాహరణ రైతు ప్రొఫైల్స్ (Quick Presets)' : 'One-Tap Quick Profiles for Farmers'}
          </h3>
        </div>
        <p className={`text-xs text-emerald-200 ${language === 'te' ? 'font-telugu' : ''}`}>
          {language === 'te' ? 'ఒక్క క్లిక్‌తో మీ రకం ప్రొఫైల్ ఎంచుకోండి:' : 'Tap any profile preset below to load instantly:'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <button
            onClick={() => applyPreset('warangal_paddy')}
            className="bg-white/10 hover:bg-white/20 p-3.5 rounded-2xl border border-white/20 text-left transition space-y-1 group"
          >
            <span className="text-xl block">🌾</span>
            <span className="font-bold text-sm text-white block">వరి రైతు (Paddy)</span>
            <span className="text-[11px] text-emerald-200 block">వరంగల్ (3 ఎకరాలు, వరి, పత్తి, మొక్కజొన్న)</span>
          </button>

          <button
            onClick={() => applyPreset('adilabad_cotton')}
            className="bg-white/10 hover:bg-white/20 p-3.5 rounded-2xl border border-white/20 text-left transition space-y-1 group"
          >
            <span className="text-xl block">☁️</span>
            <span className="font-bold text-sm text-white block">పత్తి రైతు (Cotton)</span>
            <span className="text-[11px] text-emerald-200 block">ఆదిలాబాద్ (5 ఎకరాలు, పత్తి, సోయా, కందులు)</span>
          </button>

          <button
            onClick={() => applyPreset('guntur_chilli')}
            className="bg-white/10 hover:bg-white/20 p-3.5 rounded-2xl border border-white/20 text-left transition space-y-1 group"
          >
            <span className="text-xl block">🌶️</span>
            <span className="font-bold text-sm text-white block">మిరప రైతు (Chilli)</span>
            <span className="text-[11px] text-emerald-200 block">గుంటూరు (2 ఎకరాలు, మిరప, టమాటా, పసుపు)</span>
          </button>
        </div>
      </div>

      {/* VISUAL SELECTION CARDS */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        {/* Soil Type Cards */}
        <div className="space-y-2">
          <label className={`block text-xs font-bold text-slate-700 uppercase tracking-wider ${language === 'te' ? 'font-telugu' : ''}`}>
            🌱 {language === 'te' ? '1. మీ పొలం నేల రకం క్లిక్ చేయండి:' : '1. Select Soil Type:'}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {soilOptions.map((soil, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setProfile({ ...profile, soil_type: soil.val })}
                className={`p-3.5 rounded-2xl border text-center transition font-semibold text-xs flex flex-col items-center space-y-1 ${soil.color} ${
                  profile.soil_type === soil.val ? 'ring-2 ring-emerald-600 font-extrabold shadow-md' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <Mountain className="w-5 h-5 opacity-70" />
                <span className={language === 'te' ? 'font-telugu' : ''}>
                  {language === 'te' ? soil.labelTe : soil.labelEn}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Water Source Cards */}
        <div className="space-y-2">
          <label className={`block text-xs font-bold text-slate-700 uppercase tracking-wider ${language === 'te' ? 'font-telugu' : ''}`}>
            💧 {language === 'te' ? '2. నీటి సౌకర్యం క్లిక్ చేయండి:' : '2. Select Water Source:'}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {waterOptions.map((water, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setProfile({ ...profile, irrigation_type: water.val })}
                className={`p-3.5 rounded-2xl border text-center transition font-semibold text-xs flex flex-col items-center space-y-1 ${
                  profile.irrigation_type === water.val
                    ? 'bg-emerald-700 text-white border-emerald-700 ring-2 ring-emerald-500 shadow-md'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Droplets className="w-5 h-5" />
                <span className={language === 'te' ? 'font-telugu' : ''}>
                  {language === 'te' ? water.labelTe : water.labelEn}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 🌟 3. SELECT ALL CROPS SECTION */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-2">
            <label className={`block text-xs font-bold text-slate-700 uppercase tracking-wider ${language === 'te' ? 'font-telugu' : ''}`}>
              🌾 {language === 'te' ? `3. సాగు చేసే పంటలు ఎంచుకోండి (${selectedCropsArray.length} ఎంపిక చేయబడినవి):` : `3. Select Crops for Your Profile (${selectedCropsArray.length} Selected):`}
            </label>

            {/* Select All Toggle Button */}
            <button
              type="button"
              onClick={toggleSelectAllCrops}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl font-bold text-xs border transition ${
                selectedCropsArray.length === allCropsList.length
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
              } ${language === 'te' ? 'font-telugu' : ''}`}
            >
              {selectedCropsArray.length === allCropsList.length ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
              <span>
                {selectedCropsArray.length === allCropsList.length
                  ? (language === 'te' ? 'అన్ని పంటలు ఎంపిక తీసివేయి' : 'Deselect All Crops')
                  : (language === 'te' ? '✅ అన్ని పంటలను ఎంచుకోండి (Select All Crops)' : 'Select All Crops')}
              </span>
            </button>
          </div>

          {/* Search Box for Crops */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={cropSearch}
              onChange={(e) => setCropSearch(e.target.value)}
              placeholder={
                language === 'te'
                  ? 'ఏ పంటనైనా ఇక్కడ వెతకండి (ఉదా: గోధుమలు, ఆవాలు, పసుపు, కందులు)...'
                  : 'Search any crop to add to your profile (e.g., Wheat, Mustard, Turmeric, Pigeonpea)...'
              }
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs focus:ring-2 focus:ring-emerald-500 ${
                language === 'te' ? 'font-telugu' : ''
              }`}
            />
          </div>

          {/* Grid of All Pan-India Crops */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-h-80 overflow-y-auto p-1">
            {filteredCrops.map((c, idx) => {
              const selected = isCropSelected(c.nameTe, c.nameEn);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleCropSelection(c.nameTe, c.nameEn)}
                  className={`p-2.5 rounded-2xl border text-center transition font-semibold text-xs flex flex-col items-center space-y-1 ${
                    selected
                      ? 'bg-emerald-700 text-white border-emerald-700 font-bold shadow-sm ring-2 ring-emerald-500'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xl">{c.icon}</span>
                  <span className={language === 'te' ? 'font-telugu' : ''}>
                    {language === 'te' ? c.nameTe : c.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Basic Info Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('farmerName')}
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${
                language === 'te' ? 'font-telugu' : ''
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('landSize')}
            </label>
            <input
              type="number"
              step="0.5"
              value={profile.land_size_acres}
              onChange={(e) => setProfile({ ...profile, land_size_acres: parseFloat(e.target.value) })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${
                language === 'te' ? 'font-telugu' : ''
              }`}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleSave()}
          className={`w-full bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold py-4 rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 text-base ${
            language === 'te' ? 'font-telugu' : ''
          }`}
        >
          <Save className="w-5 h-5" />
          <span>{t('saveProfile')}</span>
        </button>
      </div>
    </div>
  );
};
