import React, { useEffect, useState } from 'react';
import { User, Save, CheckCircle2 } from 'lucide-react';
import { apiService } from '../services/api';
import { FarmerProfile } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const ProfilePage: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [profile, setProfile] = useState<FarmerProfile>({
    name: '',
    preferred_language: 'en',
    location: '',
    district: '',
    state: '',
    land_size_acres: 2.5,
    soil_type: '',
    irrigation_type: '',
    major_crops: ''
  });

  const [loading, setLoading] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    apiService.getProfile()
      .then(setProfile)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = await apiService.updateProfile(profile);
      setProfile(updated);
      if (updated.preferred_language) {
        setLanguage(updated.preferred_language);
      }
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className={`text-center py-8 text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
      {language === 'te' ? 'రైతు ప్రొఫైల్ వివరాలను సేకరిస్తోంది...' : 'Loading profile data...'}
    </div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Title */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h2 className={`text-xl font-bold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('profileTitle')}
          </h2>
          <p className={`text-xs text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('profileSub')}
          </p>
        </div>
      </div>

      {savedSuccess && (
        <div className={`bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-2xl flex items-center space-x-2 text-sm ${language === 'te' ? 'font-telugu' : ''}`}>
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{language === 'te' ? 'ప్రొఫైల్ వివరాలు విజయవంతంగా భద్రపరచబడినవి!' : 'Profile updated successfully! AI responses will now incorporate your updated farm details.'}</span>
        </div>
      )}

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('farmerName')}</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('prefLang')}</label>
            <select
              value={profile.preferred_language}
              onChange={(e) => setProfile({ ...profile, preferred_language: e.target.value as any })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            >
              <option value="en">English</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('district')}</label>
            <input
              type="text"
              value={profile.district}
              onChange={(e) => setProfile({ ...profile, district: e.target.value })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('state')}</label>
            <input
              type="text"
              value={profile.state}
              onChange={(e) => setProfile({ ...profile, state: e.target.value })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('landSize')}</label>
            <input
              type="number"
              step="0.5"
              value={profile.land_size_acres}
              onChange={(e) => setProfile({ ...profile, land_size_acres: parseFloat(e.target.value) })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('soilType')}</label>
            <input
              type="text"
              value={profile.soil_type}
              onChange={(e) => setProfile({ ...profile, soil_type: e.target.value })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('irrigationType')}</label>
            <input
              type="text"
              value={profile.irrigation_type}
              onChange={(e) => setProfile({ ...profile, irrigation_type: e.target.value })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>{t('majorCrops')}</label>
            <input
              type="text"
              value={profile.major_crops}
              onChange={(e) => setProfile({ ...profile, major_crops: e.target.value })}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            />
          </div>
        </div>

        <button
          type="submit"
          className={`w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center space-x-2 ${language === 'te' ? 'font-telugu' : ''}`}
        >
          <Save className="w-5 h-5" />
          <span>{t('saveProfile')}</span>
        </button>
      </form>
    </div>
  );
};
