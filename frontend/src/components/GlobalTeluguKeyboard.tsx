import React, { useState, useEffect, useRef } from 'react';
import { Keyboard, Delete, Space, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { transliterateToTelugu } from '../utils/teluguTransliterate';

export const GlobalTeluguKeyboard: React.FC = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const activeInputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    // Global listener for focused input elements
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        activeInputRef.current = target as HTMLInputElement | HTMLTextAreaElement;
      }
    };

    // Global listener for live phonetic transliteration in Telugu Mode
    const handleInput = (e: Event) => {
      if (language !== 'te') return;
      const target = e.target as HTMLInputElement | HTMLTextAreaElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        // Skip type=number or type=file
        const inputType = (target as HTMLInputElement).type;
        if (inputType === 'number' || inputType === 'file' || inputType === 'checkbox' || inputType === 'radio') {
          return;
        }

        const rawVal = target.value;
        const converted = transliterateToTelugu(rawVal);
        if (converted !== rawVal) {
          target.value = converted;
          // Dispatch input event to notify React state handlers
          target.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    };

    document.addEventListener('focusin', handleFocus);
    document.addEventListener('input', handleInput);

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('input', handleInput);
    };
  }, [language]);

  const insertChar = (char: string) => {
    let target = activeInputRef.current;
    if (!target) {
      // Find the first visible text input on page as fallback
      const inputs = Array.from(document.querySelectorAll('input[type="text"], textarea')) as (HTMLInputElement | HTMLTextAreaElement)[];
      if (inputs.length > 0) {
        target = inputs[0];
        activeInputRef.current = target;
      }
    }

    if (target) {
      const start = target.selectionStart || target.value.length;
      const end = target.selectionEnd || target.value.length;
      const val = target.value;
      const newVal = val.substring(0, start) + char + val.substring(end);
      
      target.value = newVal;
      target.selectionStart = target.selectionEnd = start + char.length;
      target.focus();

      // Trigger React state sync
      target.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  const handleBackspace = () => {
    const target = activeInputRef.current;
    if (target && target.value.length > 0) {
      const start = target.selectionStart || target.value.length;
      const end = target.selectionEnd || target.value.length;
      const val = target.value;

      if (start === end) {
        const newVal = val.substring(0, start - 1) + val.substring(start);
        target.value = newVal;
        target.selectionStart = target.selectionEnd = Math.max(0, start - 1);
      } else {
        const newVal = val.substring(0, start) + val.substring(end);
        target.value = newVal;
        target.selectionStart = target.selectionEnd = start;
      }
      target.focus();
      target.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  const handleSpace = () => {
    insertChar(' ');
  };

  const vowels = ['అ', 'ఆ', 'ఇ', 'ఈ', 'ఉ', 'ఊ', 'ఋ', 'ఎ', 'ఏ', 'ఐ', 'ఒ', 'ఓ', 'ఔ', 'అం', 'అః'];
  const gunintam = ['ా', 'ి', 'ీ', 'ు', 'ూ', 'ృ', 'ె', 'ే', 'ై', 'ొ', 'ో', 'ౌ', 'ం', 'ః', '్'];
  const consonants = [
    'క', 'ఖ', 'గ', 'ఘ', 'ఙ',
    'చ', 'ఛ', 'జ', 'ఝ', 'ఞ',
    'ట', 'ఠ', 'డ', 'ఢ', 'ణ',
    'త', 'థ', 'ద', 'ధ', 'న',
    'ప', 'ఫ', 'బ', 'భ', 'మ',
    'య', 'ర', 'ల', 'వ', 'శ', 'ష', 'స', 'హ', 'ళ', 'క్ష', 'ఱ'
  ];
  const numbers = ['౦', '౧', '౨', '౩', '౪', '౫', '౬', '౭', '౮', '౯'];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Floating Keyboard Toggle Widget Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 border-2 border-emerald-500/50 transition active:scale-95"
        title="Global Telugu / English Typing Keyboard"
      >
        <Keyboard className="w-5 h-5 text-amber-300" />
        <span className="text-xs font-bold">
          {isOpen ? 'Close Keyboard' : '⌨️ తెలుగు / EN కీబోర్డ్'}
        </span>
      </button>

      {/* Global On-Screen Telugu Virtual Keyboard Drawer */}
      {isOpen && (
        <div className="mt-3 w-80 sm:w-96 bg-slate-900 text-white p-4 rounded-3xl border border-slate-700 shadow-2xl space-y-3 font-telugu text-sm animate-fade-in max-h-[480px] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <span className="font-bold text-amber-400 text-xs tracking-wider uppercase flex items-center space-x-1">
              <span>⌨️ గ్లోబల్ తెలుగు కీబోర్డ్ (Universal Typing)</span>
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs text-slate-400 hover:text-white bg-slate-800 p-1 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-emerald-300 font-sans">
            💡 {language === 'te' 
              ? 'ఈ కీబోర్డ్‌తో వెబ్‌సైట్‌లోని ఏ బాక్స్‌లోనైనా సులభంగా టైప్ చేయవచ్చు.' 
              : 'Tap characters to insert directly into any active text input.'}
          </p>

          {/* Vowels */}
          <div className="space-y-1">
            <span className="text-[11px] text-slate-400 block font-sans font-semibold">అచ్చులు (Vowels):</span>
            <div className="flex flex-wrap gap-1">
              {vowels.map((char, idx) => (
                <button
                  key={idx}
                  onClick={() => insertChar(char)}
                  className="bg-slate-800 hover:bg-emerald-600 text-white font-semibold w-7 h-8 rounded-lg flex items-center justify-center transition text-sm active:scale-95"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* Matras / Gunintam */}
          <div className="space-y-1">
            <span className="text-[11px] text-slate-400 block font-sans font-semibold">గుణింతాలు (Matras):</span>
            <div className="flex flex-wrap gap-1">
              {gunintam.map((char, idx) => (
                <button
                  key={idx}
                  onClick={() => insertChar(char)}
                  className="bg-emerald-950 border border-emerald-700 hover:bg-emerald-600 text-emerald-200 font-semibold w-7 h-8 rounded-lg flex items-center justify-center transition text-sm active:scale-95"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* Consonants */}
          <div className="space-y-1">
            <span className="text-[11px] text-slate-400 block font-sans font-semibold">హల్లులు (Consonants):</span>
            <div className="flex flex-wrap gap-1">
              {consonants.map((char, idx) => (
                <button
                  key={idx}
                  onClick={() => insertChar(char)}
                  className="bg-slate-800 hover:bg-emerald-600 text-white font-semibold w-7 h-8 rounded-lg flex items-center justify-center transition text-sm active:scale-95"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* Numbers & Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-700">
            <div className="flex gap-1 overflow-x-auto">
              {numbers.map((num, idx) => (
                <button
                  key={idx}
                  onClick={() => insertChar(num)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 w-6 h-7 rounded flex items-center justify-center text-xs"
                >
                  {num}
                </button>
              ))}
            </div>

            <div className="flex space-x-1.5 font-sans text-xs">
              <button
                onClick={handleSpace}
                className="bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg flex items-center space-x-1 text-slate-200"
              >
                <Space className="w-3.5 h-3.5" />
                <span>Space</span>
              </button>
              <button
                onClick={handleBackspace}
                className="bg-red-900/60 hover:bg-red-800 text-red-200 px-2.5 py-1.5 rounded-lg flex items-center space-x-1"
              >
                <Delete className="w-3.5 h-3.5" />
                <span>Del</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
