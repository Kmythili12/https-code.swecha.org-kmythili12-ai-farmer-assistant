import React, { useEffect, useState } from 'react';
import { Landmark, Search, ExternalLink, FileText } from 'lucide-react';
import { apiService } from '../services/api';
import { GovernmentScheme } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const SchemesPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchSchemes = () => {
    setLoading(true);
    apiService.getSchemes(search, category)
      .then(setSchemes)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSchemes();
  }, [category]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchSchemes();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <div className="p-3 bg-indigo-100 text-indigo-700 rounded-xl">
          <Landmark className="w-6 h-6" />
        </div>
        <div>
          <h2 className={`text-xl font-bold text-slate-800 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('schemesTitle')}
          </h2>
          <p className={`text-xs text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
            {t('schemesSub')}
          </p>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <form onSubmit={handleSearchSubmit} className="flex-1 flex space-x-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchSchemes')}
            className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 ${language === 'te' ? 'font-telugu' : ''}`}
          />
          <button
            type="submit"
            className={`bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl flex items-center space-x-1 text-sm ${language === 'te' ? 'font-telugu' : ''}`}
          >
            <Search className="w-4 h-4" />
            <span>{language === 'te' ? 'వెతకండి' : 'Search'}</span>
          </button>
        </form>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={`bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 ${language === 'te' ? 'font-telugu' : ''}`}
        >
          <option value="">{t('allCategories')}</option>
          <option value="Direct Income">Direct Income Support</option>
          <option value="State Crop">State Crop Support</option>
          <option value="Insurance">Crop Insurance</option>
          <option value="Credit">Agricultural Credit</option>
        </select>
      </div>

      {/* List of Schemes */}
      {loading ? (
        <div className={`text-center py-8 text-slate-500 ${language === 'te' ? 'font-telugu' : ''}`}>
          {language === 'te' ? 'ప్రభుత్వ పథకాల వివరాలను సేకరిస్తోంది...' : 'Loading verified government schemes...'}
        </div>
      ) : (
        <div className="space-y-6">
          {schemes.map((scheme) => (
            <div key={scheme.id} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {scheme.category}
                  </span>
                  <h3 className={`text-xl font-bold text-slate-800 mt-2 ${language === 'te' ? 'font-telugu' : ''}`}>
                    {language === 'te' && scheme.telugu_name ? scheme.telugu_name : scheme.name}
                  </h3>
                </div>

                <a
                  href={scheme.official_url}
                  target="_blank"
                  rel="noreferrer"
                  className={`bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-2 rounded-xl flex items-center space-x-1 border border-indigo-200 transition ${language === 'te' ? 'font-telugu' : ''}`}
                >
                  <span>{t('officialPortal')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className={`text-sm text-slate-600 leading-relaxed ${language === 'te' ? 'font-telugu' : ''}`}>
                {scheme.description}
              </p>

              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl text-xs space-y-2 md:space-y-0 ${language === 'te' ? 'font-telugu' : ''}`}>
                <div>
                  <span className="font-bold text-slate-800 block mb-1">{t('eligibilityCriteria')}</span>
                  <p className="text-slate-600">{scheme.eligibility}</p>
                </div>
                <div>
                  <span className="font-bold text-slate-800 block mb-1">{t('financialBenefits')}</span>
                  <p className="text-emerald-700 font-semibold">{scheme.benefits}</p>
                </div>
              </div>

              <div className={`text-xs text-slate-500 flex items-center space-x-2 ${language === 'te' ? 'font-telugu' : ''}`}>
                <FileText className="w-4 h-4 text-indigo-600" />
                <span><strong>{t('reqDocs')}</strong> {scheme.required_documents}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
