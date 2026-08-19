import React, { useState } from 'react';
import { ScanSearch, ShieldAlert, CheckCircle2, FileImage } from 'lucide-react';
import { apiService } from '../services/api';
import { DiseaseAnalysisResult } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const DiseaseDetectionPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiseaseAnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setLoading(true);
    try {
      const res = await apiService.analyzeDiseaseImage(selectedFile);
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <div className="p-3 bg-amber-100 text-amber-700 rounded-xl">
          <ScanSearch className="w-6 h-6" />
        </div>
        <div>
          <h2 className={`text-xl font-bold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('diseaseTitle')}
          </h2>
          <p className={`text-xs text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('diseaseSub')}
          </p>
        </div>
      </div>

      {/* Upload Box */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-4">
        <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 hover:border-emerald-500 transition cursor-pointer bg-slate-50/50">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="crop-image-input"
          />
          <label htmlFor="crop-image-input" className="cursor-pointer space-y-3 block">
            {preview ? (
              <img src={preview} alt="Crop Leaf" className="max-h-56 mx-auto rounded-xl shadow-md border" />
            ) : (
              <>
                <FileImage className="w-12 h-12 text-slate-400 mx-auto" />
                <div className={`text-sm font-semibold text-slate-700 ${language === 'te' ? 'font-telugu' : ''}`}>
                  {t('clickPhoto')}
                </div>
                <p className="text-xs text-slate-500">PNG, JPG, WebP</p>
              </>
            )}
          </label>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!selectedFile || loading}
          className={`w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center space-x-2 ${language === 'te' ? 'font-telugu' : ''}`}
        >
          <ScanSearch className="w-5 h-5" />
          <span>{loading ? t('analyzingBtn') : t('analyzeBtn')}</span>
        </button>
      </div>

      {/* Result Card */}
      {result && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <span className={`text-xs text-slate-500 uppercase tracking-wider font-semibold ${language === 'te' ? 'font-telugu' : ''}`}>
                {t('targetCrop')}: {language === 'te' && result.telugu_name ? result.telugu_name : result.crop}
              </span>
              <h3 className={`text-2xl font-extrabold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
                {language === 'te' && result.telugu_name ? result.telugu_name : result.possible_disease}
              </h3>
            </div>
            <span className="bg-amber-100 text-amber-800 font-bold px-3 py-1.5 rounded-full text-sm">
              {Math.round(result.confidence * 100)}%
            </span>
          </div>

          {/* Safety Warning */}
          <div className={`bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl text-red-900 text-xs sm:text-sm space-y-1 ${language === 'te' ? 'font-telugu' : ''}`}>
            <div className="flex items-center space-x-2 font-bold text-red-800">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{language === 'te' ? 'అధికారిక భద్రతా సూచన' : 'Official Advisory'}</span>
            </div>
            <p>{language === 'te' && result.telugu_warning ? result.telugu_warning : result.warning}</p>
          </div>

          {/* Symptoms */}
          <div className="space-y-2">
            <h4 className={`font-bold text-slate-800 text-sm ${language === 'te' ? 'font-telugu' : ''}`}>{t('observedSymptoms')}</h4>
            <ul className={`space-y-1.5 text-xs text-slate-700 ${language === 'te' ? 'font-telugu' : ''}`}>
              {(language === 'te' && result.telugu_symptoms ? result.telugu_symptoms : result.symptoms).map((sym, idx) => (
                <li key={idx} className="flex items-start space-x-2 bg-slate-50 p-2.5 rounded-lg border">
                  <span className="text-amber-600 font-bold">▪</span>
                  <span>{sym}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Management */}
          <div className="space-y-2">
            <h4 className={`font-bold text-slate-800 text-sm ${language === 'te' ? 'font-telugu' : ''}`}>{t('managementPractices')}</h4>
            <ul className={`space-y-1.5 text-xs text-slate-700 ${language === 'te' ? 'font-telugu' : ''}`}>
              {(language === 'te' && result.telugu_management ? result.telugu_management : result.management).map((mgt, idx) => (
                <li key={idx} className="flex items-start space-x-2 bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{mgt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
