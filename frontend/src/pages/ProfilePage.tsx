import React, { useEffect, useState } from 'react';
import { User, Save, CheckCircle2 } from 'lucide-react';
import { apiService } from '../services/api';
import { FarmerProfile } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const ProfilePage: React.FC = () => {
  const { language, setLanguage } = useLanguage();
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
    return <div className="text-center py-8 text-slate-500">Loading profile data...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Title */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            {language === 'te' ? 'రైతు ప్రొఫైల్ వివరాలు' : 'Farmer Profile Management'}
          </h2>
          <p className="text-xs text-slate-500">
            Personalize AI agronomy responses by updating your land & crop details
          </p>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-2xl flex items-center space-x-2 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>Profile updated successfully! AI responses will now incorporate your updated farm details.</span>
        </div>
      )}

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Farmer Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Preferred Language</label>
            <select
              value={profile.preferred_language}
              onChange={(e) => setProfile({ ...profile, preferred_language: e.target.value as any })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="en">English</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">District</label>
            <input
              type="text"
              value={profile.district}
              onChange={(e) => setProfile({ ...profile, district: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">State</label>
            <input
              type="text"
              value={profile.state}
              onChange={(e) => setProfile({ ...profile, state: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Land Size (Acres)</label>
            <input
              type="number"
              step="0.5"
              value={profile.land_size_acres}
              onChange={(e) => setProfile({ ...profile, land_size_acres: parseFloat(e.target.value) })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Soil Type</label>
            <input
              type="text"
              value={profile.soil_type}
              onChange={(e) => setProfile({ ...profile, soil_type: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Irrigation Type</label>
            <input
              type="text"
              value={profile.irrigation_type}
              onChange={(e) => setProfile({ ...profile, irrigation_type: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Major Crops Cultivated</label>
            <input
              type="text"
              value={profile.major_crops}
              onChange={(e) => setProfile({ ...profile, major_crops: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center space-x-2"
        >
          <Save className="w-5 h-5" />
          <span>Save Farmer Profile</span>
        </button>
      </form>
    </div>
  );
};
