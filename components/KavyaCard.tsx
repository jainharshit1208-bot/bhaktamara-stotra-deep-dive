
import React, { useState } from 'react';
import { Kavya } from '../types';
import { COLORS } from '../constants';

interface Props {
  kavya: Kavya;
  onClick: () => void;
}

export const KavyaCard: React.FC<Props> = ({ kavya }) => {
  const [showMeaning, setShowMeaning] = useState(false);

  // Helper to format word meanings
  const renderMeanings = (text: string) => {
    const parts = text.split(/(\([^)]+\))/g);
    return parts.map((part, i) => {
      if (part.startsWith('(') && part.endsWith(')')) {
        return (
          <span key={i} className="font-semibold text-orange-700 font-devanagari">
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  const handleToggleMeaning = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMeaning(!showMeaning);
  };

  return (
    <div 
      className="bg-white border-2 border-[#D4AF37] rounded-2xl p-6 mb-4 transition-all relative"
    >
      {/* Header Info */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span 
            className="text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm"
            style={{ backgroundColor: COLORS.SAFFRON }}
          >
            Kavya {kavya.id}
          </span>
        </div>
      </div>

      {/* Sanskrit Text */}
      <div className="font-devanagari text-xl md:text-2xl text-gray-900 leading-relaxed whitespace-pre-wrap text-center mb-2">
        {kavya.sanskrit}
      </div>

      {/* Inline Meaning Section */}
      {showMeaning && (
        <div className="mt-4 pt-4 border-t-2 border-dashed border-orange-100 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="bg-orange-50/50 p-4 rounded-xl leading-relaxed text-base text-gray-700 font-devanagari">
            {renderMeanings(kavya.meanings)}
          </div>
        </div>
      )}

      {/* Bottom Toggle Button */}
      <div 
        onClick={handleToggleMeaning}
        className="mt-4 pt-3 border-t border-orange-50 flex justify-center items-center gap-2 cursor-pointer hover:bg-orange-50/50 rounded-lg transition-all"
      >
        <span className={`text-orange-500 text-xs font-bold uppercase tracking-widest transition-colors ${showMeaning ? 'text-orange-700' : 'hover:text-orange-600'}`}>
          {showMeaning ? 'Hide Meaning' : 'Show Meaning'}
        </span>
        <svg 
          className={`w-3 h-3 text-orange-400 transition-transform duration-300 ${showMeaning ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};
