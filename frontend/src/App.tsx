import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalTeluguKeyboard } from './components/GlobalTeluguKeyboard';

import { Dashboard } from './pages/Dashboard';
import { ChatPage } from './pages/ChatPage';
import { CropRecommendationPage } from './pages/CropRecommendationPage';
import { WeatherPage } from './pages/WeatherPage';
import { DiseaseDetectionPage } from './pages/DiseaseDetectionPage';
import { SchemesPage } from './pages/SchemesPage';
import { MarketPricesPage } from './pages/MarketPricesPage';
import { ProfilePage } from './pages/ProfilePage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased relative">
          <Navbar />
          
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/crops" element={<CropRecommendationPage />} />
              <Route path="/weather" element={<WeatherPage />} />
              <Route path="/disease" element={<DiseaseDetectionPage />} />
              <Route path="/schemes" element={<SchemesPage />} />
              <Route path="/market" element={<MarketPricesPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </main>

          {/* Universal Global Telugu & English Typing Keyboard */}
          <GlobalTeluguKeyboard />

          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
