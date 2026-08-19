import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm py-8 border-t border-slate-800 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <div className="flex items-center justify-center space-x-2 text-emerald-400 font-medium">
          <ShieldCheck className="w-5 h-5" />
          <span>Agricultural Safety Layer Active | Verification & Expert Consultation Protocol Enforced</span>
        </div>
        <p className="text-xs text-slate-500">
          🌾 AI Farmer Assistant — Designed for sustainable farming, multi-crop knowledge & regional language accessibility (English + తెలుగు).
        </p>
        <p className="text-xs text-slate-600 flex items-center justify-center space-x-1">
          <span>Empowering Farmers with Intelligent Technology</span>
          <Heart className="w-3.5 h-3.5 text-red-500 inline fill-red-500" />
        </p>
      </div>
    </footer>
  );
};
