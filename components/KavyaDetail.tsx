
import React, { useState } from 'react';
import { Kavya } from '../types';
import { COLORS } from '../constants';
import { CreatorStamp } from './CreatorStamp';

interface Props {
  kavya: Kavya;
  onNext: () => void;
  onPrev: () => void;
  onBack: () => void;
}

export const KavyaDetail: React.FC<Props> = ({ kavya, onNext, onPrev, onBack }) => {
  const [showMeanings, setShowMeanings] = useState(true);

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

  return (
    <div className="min-h-screen bg-[#FFFDD0] flex flex-col">
      {/* Header */}
      <div className="p-4 sticky top-0 bg-[#FFFDD0] z-10 flex items-center justify-between border-b border-[#D4AF37]">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-orange-50 rounded-full transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke={COLORS.SAFFRON} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h2 className="text-xl font-bold text-gray-800">Kavya {kavya.id}</h2>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {/* Sanskrit Verse */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-100 mb-8 text-center">
          <pre className="font-devanagari text-2xl md:text-3xl leading-relaxed whitespace-pre-wrap text-gray-900">
            {kavya.sanskrit}
          </pre>
        </div>

        {/* Toggle & Meanings */}
        <div className="mb-8">
          <button 
            onClick={() => setShowMeanings(!showMeanings)}
            className="w-full flex justify-between items-center bg-orange-50 p-4 rounded-xl border border-orange-200 mb-4 transition-all hover:bg-orange-100"
          >
            <span className="font-bold text-orange-800">Padartha (Word Meanings)</span>
            <span className={`transform transition-transform ${showMeanings ? 'rotate-180' : ''}`}>▼</span>
          </button>

          {showMeanings && (
            <div className="bg-white p-6 rounded-2xl border border-orange-100 leading-loose text-lg text-gray-700 font-devanagari animate-in fade-in slide-in-from-top-2 duration-300">
              {renderMeanings(kavya.meanings)}
            </div>
          )}
        </div>
        
        <CreatorStamp />
      </div>

      {/* Navigation */}
      <div className="p-6 bg-white border-t border-orange-100 flex gap-4">
        <button 
          onClick={onPrev}
          disabled={kavya.id === 1}
          className="flex-1 py-4 bg-orange-100 text-orange-800 rounded-xl font-bold disabled:opacity-30 active:scale-95 transition-all"
        >
          Previous
        </button>
        <button 
          onClick={onNext}
          disabled={kavya.id === 48}
          className="flex-1 py-4 text-white rounded-xl font-bold active:scale-95 transition-all disabled:opacity-30"
          style={{ backgroundColor: COLORS.SAFFRON }}
        >
          Next
        </button>
      </div>
    </div>
  );
};
