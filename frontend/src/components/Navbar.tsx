import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sprout, 
  MessageSquareText, 
  CloudSun, 
  ScanSearch, 
  Landmark, 
  TrendingUp, 
  User, 
  Globe 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { path: '/', labelKey: 'navHome', icon: Sprout },
    { path: '/chat', labelKey: 'navAskAI', icon: MessageSquareText },
    { path: '/crops', labelKey: 'navCrops', icon: Sprout },
    { path: '/weather', labelKey: 'navWeather', icon: CloudSun },
    { path: '/disease', labelKey: 'navDisease', icon: ScanSearch },
    { path: '/schemes', labelKey: 'navSchemes', icon: Landmark },
    { path: '/market', labelKey: 'navMarket', icon: TrendingUp },
    { path: '/profile', labelKey: 'navProfile', icon: User },
  ];

  return (
    <header className="bg-emerald-800 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-emerald-700 p-2 rounded-xl group-hover:bg-emerald-600 transition">
              <Sprout className="h-7 w-7 text-emerald-200" />
            </div>
            <div>
              <span className={`font-bold text-xl tracking-tight block leading-none ${language === 'te' ? 'font-telugu' : ''}`}>
                🌾 {t('appTitle')}
              </span>
              <span className={`text-xs text-emerald-200 block font-normal mt-0.5 ${language === 'te' ? 'font-telugu' : ''}`}>
                {t('subTitle')}
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-700/60 hover:text-white'
                  } ${language === 'te' ? 'font-telugu' : ''}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t(link.labelKey)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher Toggle */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-emerald-900/60 p-1 rounded-lg border border-emerald-700">
              <Globe className="w-4 h-4 text-emerald-300 ml-1.5 mr-1" />
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                  language === 'en'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('te')}
                className={`px-2.5 py-1 rounded text-xs font-semibold font-telugu transition ${
                  language === 'te'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden flex overflow-x-auto bg-emerald-900/95 py-2 px-3 border-t border-emerald-700 text-xs space-x-2 ${language === 'te' ? 'font-telugu' : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`whitespace-nowrap px-3 py-1.5 rounded-full font-medium ${
              location.pathname === link.path ? 'bg-emerald-500 text-white' : 'text-emerald-200'
            }`}
          >
            {t(link.labelKey)}
          </Link>
        ))}
      </div>
    </header>
  );
};
