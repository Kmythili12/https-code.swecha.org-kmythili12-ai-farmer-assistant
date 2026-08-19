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

  // Helper translations for scoring reasons in Telugu
  const translateReasonToTelugu = (reason: string) => {
    if (reason.includes("Highly compatible with")) return "ఎంచుకున్న నేల రకానికి అత్యంత అనుకూలమైన పంట.";
    if (reason.includes("Ideal for the")) return "ఎంచుకున్న సాగు కాలానికి సమర్థవంతమైన పంట.";
    if (reason.includes("Sufficient water available")) return "పంట నీటి అవసరాలకు సరిపడా నీటి సౌకర్యం లభ్యత.";
    if (reason.includes("Matches medium irrigation")) return "మధ్యస్థ నీటి పారుదల సౌకర్యానికి సరిపోతుంది.";
    if (reason.includes("Drought-tolerant")) return "తక్కువ నీటి లభ్యతలో కూడా తట్టుకోగల వర్షాధార పంట.";
    if (reason.includes("Tolerant to selected soil")) return "సమతుల్య ఎరువుల వాడకంతో ఈ నేలలో పెంచవచ్చు.";
    if (reason.includes("Requires careful irrigation")) return "అధిక నీటి అవసరం ఉన్నందున క్రమమైన నీటి పారుదల యాజమాన్యం అవసరం.";
    return reason;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Title */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
          <Sprout className="w-6 h-6" />
        </div>
        <div>
          <h2 className={`text-xl font-bold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('cropRecTitle')}
          </h2>
          <p className={`text-xs text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('cropRecSub')}
          </p>
        </div>
      </div>

      {/* Form Input Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <h3 className={`font-bold text-slate-800 text-base ${language === 'te' ? 'font-telugu' : ''}`}>
          {t('selectSoil')}
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Soil Type */}
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('soilTypeLabel')}
            </label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            >
              <option value="red">{language === 'te' ? 'ఎర్ర నేలలు' : 'Red Soil (ఎర్ర నేలలు)'}</option>
              <option value="black">{language === 'te' ? 'నల్లరేగడి నేలలు' : 'Black Cotton Soil (నల్లరేగడి నేలలు)'}</option>
              <option value="clay">{language === 'te' ? 'మట్టి / బంకమన్ను నేలలు' : 'Clay Loam (మట్టి నేలలు)'}</option>
              <option value="sandy">{language === 'te' ? 'ఇసుక నేలలు' : 'Sandy Loam (ఇసుక నేలలు)'}</option>
            </select>
          </div>

          {/* Season */}
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('seasonLabel')}
            </label>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            >
              <option value="kharif">{language === 'te' ? 'ఖరీఫ్ (వర్షాకాలం: జూన్ - అక్టోబర్)' : 'Kharif / Monsoon (June-Oct)'}</option>
              <option value="rabi">{language === 'te' ? 'రబీ (చలికాలం: నవంబర్ - మార్చి)' : 'Rabi / Winter (Nov-March)'}</option>
              <option value="summer">{language === 'te' ? 'వేసవి కాలం (మార్చి - మే)' : 'Summer / Zaid (March-May)'}</option>
            </select>
          </div>

          {/* Water Availability */}
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-2 ${language === 'te' ? 'font-telugu' : ''}`}>
              {t('waterLabel')}
            </label>
            <select
              value={waterAvailability}
              onChange={(e) => setWaterAvailability(e.target.value)}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 ${language === 'te' ? 'font-telugu' : ''}`}
            >
              <option value="high">{language === 'te' ? 'అధిక నీటి సౌకర్యం (కాలువ / వర్షపాతం)' : 'High Irrigation'}</option>
              <option value="medium">{language === 'te' ? 'మధ్యస్థ నీటి సౌకర్యం (బోరు / బావి)' : 'Medium Irrigation'}</option>
              <option value="low">{language === 'te' ? 'తక్కువ / వర్షాధార సాగు' : 'Low / Rainfed'}</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          disabled={loading}
          className={`w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center space-x-2 ${language === 'te' ? 'font-telugu' : ''}`}
        >
          <Sprout className="w-5 h-5" />
          <span>{loading ? t('evaluating') : t('btnEvaluate')}</span>
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-6">
          <div className={`bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-sm text-emerald-900 font-medium ${language === 'te' ? 'font-telugu' : ''}`}>
            💡 {language === 'te' ? 'ఎంచుకున్న సమాచారం ఆధారంగా సిఫార్సు చేయబడిన పంటలు:' : result.summary_advice}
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
                      <h4 className={`text-lg font-bold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
                        {language === 'te' && item.telugu_name ? item.telugu_name : item.crop_name}
                      </h4>
                      <span className={`text-xs text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
                        {t('waterDemand')}: <strong>{language === 'te' && item.telugu_water_requirement ? item.telugu_water_requirement : item.water_requirement}</strong> | {t('seasonLabel')}: {language === 'te' && item.telugu_seasons ? item.telugu_seasons : item.ideal_season}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 font-extrabold px-3 py-1.5 rounded-xl text-sm">
                    <Award className="w-4 h-4 text-emerald-600" />
                    <span>{t('matchScore')}: {item.score}/100</span>
                  </div>
                </div>

                {/* Scoring Reasons */}
                <div className={`bg-slate-50 p-3 rounded-xl space-y-1 text-xs text-slate-700 ${language === 'te' ? 'font-telugu' : ''}`}>
                  <span className="font-semibold text-slate-900 block mb-1">{t('scoringReasons')}</span>
                  {item.reasons.map((r, i) => (
                    <div key={i} className="flex items-start space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{language === 'te' ? translateReasonToTelugu(r) : r}</span>
                    </div>
                  ))}
                </div>

                {/* Precaution */}
                {item.precautions && (
                  <div className={`text-xs text-amber-800 bg-amber-50 p-2.5 rounded-lg border border-amber-200/80 flex items-start space-x-1.5 ${language === 'te' ? 'font-telugu' : ''}`}>
                    <ShieldAlert className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span><strong>{t('precautionLabel')}</strong> {language === 'te' && item.telugu_precautions ? item.telugu_precautions : item.precautions}</span>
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
