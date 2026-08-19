import React from 'react';
import { Delete, Space } from 'lucide-react';

interface TeluguKeyboardProps {
  onInsertChar: (char: string) => void;
  onBackspace: () => void;
  onSpace: () => void;
  onClose: () => void;
}

export const TeluguKeyboard: React.FC<TeluguKeyboardProps> = ({
  onInsertChar,
  onBackspace,
  onSpace,
  onClose,
}) => {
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

  const numbers = ['౦', '౧', '౨', '౩', '౪', '<ctrl42>', '౬', '౭', '౮', '౯'];

  return (
    <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-700 shadow-xl space-y-3 font-telugu text-sm animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-700 pb-2">
        <span className="font-bold text-emerald-400 text-xs tracking-wider uppercase">
          ⌨️ తెలుగు కీబోర్డ్ (Telugu Keyboard)
        </span>
        <button
          onClick={onClose}
          className="text-xs text-slate-400 hover:text-white bg-slate-800 px-2.5 py-1 rounded-lg"
        >
          ✕ Close
        </button>
      </div>

      {/* Vowels */}
      <div className="space-y-1">
        <span className="text-[11px] text-slate-400 block font-sans">అచ్చులు (Vowels):</span>
        <div className="flex flex-wrap gap-1.5">
          {vowels.map((char, idx) => (
            <button
              key={idx}
              onClick={() => onInsertChar(char)}
              className="bg-slate-800 hover:bg-emerald-600 text-white font-semibold w-8 h-9 rounded-lg flex items-center justify-center transition active:scale-95 text-base"
            >
              {char}
            </button>
          ))}
        </div>
      </div>

      {/* Matras / Gunintam */}
      <div className="space-y-1">
        <span className="text-[11px] text-slate-400 block font-sans">గుణింతాలు (Matras):</span>
        <div className="flex flex-wrap gap-1.5">
          {gunintam.map((char, idx) => (
            <button
              key={idx}
              onClick={() => onInsertChar(char)}
              className="bg-emerald-950/80 border border-emerald-700/50 hover:bg-emerald-600 text-emerald-200 font-semibold w-8 h-9 rounded-lg flex items-center justify-center transition active:scale-95 text-base"
            >
              {char}
            </button>
          ))}
        </div>
      </div>

      {/* Consonants */}
      <div className="space-y-1">
        <span className="text-[11px] text-slate-400 block font-sans">హల్లులు (Consonants):</span>
        <div className="flex flex-wrap gap-1.5">
          {consonants.map((char, idx) => (
            <button
              key={idx}
              onClick={() => onInsertChar(char)}
              className="bg-slate-800 hover:bg-emerald-600 text-white font-semibold w-8 h-9 rounded-lg flex items-center justify-center transition active:scale-95 text-base"
            >
              {char}
            </button>
          ))}
        </div>
      </div>

      {/* Numbers & Controls */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-700">
        <div className="flex gap-1.5 overflow-x-auto">
          {numbers.map((num, idx) => (
            <button
              key={idx}
              onClick={() => onInsertChar(num)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 w-7 h-8 rounded flex items-center justify-center text-sm"
            >
              {num}
            </button>
          ))}
        </div>

        <div className="flex space-x-2 font-sans text-xs">
          <button
            onClick={onSpace}
            className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg flex items-center space-x-1"
          >
            <Space className="w-4 h-4" />
            <span>Space</span>
          </button>
          <button
            onClick={onBackspace}
            className="bg-red-900/60 hover:bg-red-800 text-red-200 px-3 py-2 rounded-lg flex items-center space-x-1"
          >
            <Delete className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};
