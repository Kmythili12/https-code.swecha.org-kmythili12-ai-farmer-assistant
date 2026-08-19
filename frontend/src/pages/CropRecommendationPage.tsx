import React, { useState } from 'react';
import { Sprout, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { apiService } from '../services/api';
import { CropRecommendationResponse } from '../types';

export const CropRecommendationPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [soilType, setSoilType] = useState('red');
  const [season, setSeason] = useState('kharif');
  const [waterAvailability, setWaterAvailability] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CropRecommendationResponse | null>(null);

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const data = await apiService.recommendCrops(soilType, season, waterAvailability);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Title */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
          <Sprout className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            {language === 'te' ? 'పంట సిఫార్సు వ్యవస్థ' : 'Crop Recommendation Engine'}
          </h2>
          <p className="text-xs text-slate-500">
            Transparent Rule-Based Agronomical Matching for Soil, Season & Water Availability
          </p>
        </div>
      </div>

      {/* Input Form Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="font-bold text-slate-800 text-base">Select Farm Soil & Environmental Conditions</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Soil Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Soil Type (నేల రకం)</label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="red">Red Soil (ఎర్ర నేలలు)</option>
              <option value="black">Black Cotton Soil (నల్లరేగడి నేలలు)</option>
              <option value="clay">Clay Loam (మట్టి నేలలు)</option>
              <option value="sandy">Sandy Loam (ఇసుక నేలలు)</option>
            </select>
          </div>

          {/* Season */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Season (పంట కాలం)</label>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="kharif">Kharif / Monsoon (జూన్ - అక్టోబర్)</option>
              <option value="rabi">Rabi / Winter (నవంబర్ - మార్చి)</option>
              <option value="summer">Summer / Zaid (మార్చి - మే)</option>
            </select>
          </div>

          {/* Water Availability */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Water Availability (నీటి సౌకర్యం)</label>
            <select
              value={waterAvailability}
              onChange={(e) => setWaterAvailability(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="high">High Irrigation (కాలువ / వర్షపాతం)</option>
              <option value="medium">Medium (బోరు బావి / బావి)</option>
              <option value="low">Low / Rainfed (వర్షాధార సాగు)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          disabled={loading}
          className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center space-x-2"
        >
          <Sprout className="w-5 h-5" />
          <span>{loading ? 'Evaluating Rules...' : 'Get Ranked Crop Recommendations'}</span>
        </button>
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-6">
          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-sm text-emerald-900 font-medium">
            💡 {result.summary_advice}
          </div>

          <div className="space-y-4">
            {result.recommendations.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-lg">
                      #{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800">
                        {item.crop_name} {item.telugu_name ? `(${item.telugu_name})` : ''}
                      </h4>
                      <span className="text-xs text-slate-500">
                        Water Demand: <strong>{item.water_requirement}</strong> | Seasons: {item.ideal_season}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 font-extrabold px-3 py-1.5 rounded-xl text-sm">
                    <Award className="w-4 h-4 text-emerald-600" />
                    <span>Match Score: {item.score}/100</span>
                  </div>
                </div>

                {/* Reasons List */}
                <div className="bg-slate-50 p-3 rounded-xl space-y-1 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900 block mb-1">Scoring Reasons:</span>
                  {item.reasons.map((r, i) => (
                    <div key={i} className="flex items-start space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>

                {/* Precautions */}
                {item.precautions && (
                  <div className="text-xs text-amber-800 bg-amber-50 p-2.5 rounded-lg border border-amber-200/80 flex items-start space-x-1.5">
                    <ShieldAlert className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Precaution:</strong> {item.precautions}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
