
import React, { useState } from 'react';
import { Kavya } from '../types';
import { COLORS } from '../constants';
import { CreatorStamp } from './CreatorStamp';

interface Props {
  allKavyas: Kavya[];
  onBack: () => void;
}

export const ReadingView: React.FC<Props> = ({ allKavyas, onBack }) => {
  const [batchSize, setBatchSize] = useState<number>(8);
  const [startIndex, setStartIndex] = useState<number>(0);
  const [showMeanings, setShowMeanings] = useState<boolean>(false);

  const displayedKavyas = allKavyas.slice(startIndex, startIndex + batchSize);

  const handleNext = () => {
    if (startIndex + batchSize < allKavyas.length) {
      setStartIndex(startIndex + batchSize);
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    if (startIndex - batchSize >= 0) {
      setStartIndex(startIndex - batchSize);
      window.scrollTo(0, 0);
    }
  };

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
      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-20 bg-[#FF9933] text-white p-4 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-xl flex items-center gap-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-wide">List</span>
          </button>
          <h2 className="text-xl font-bold">Chant Mode</h2>
          <button 
            onClick={() => setShowMeanings(!showMeanings)}
            className={`p-2 rounded-lg text-xs font-bold transition-all ${showMeanings ? 'bg-white text-orange-600' : 'bg-orange-700 text-white'}`}
          >
            {showMeanings ? 'Hide Meanings' : 'Show Meanings'}
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 bg-orange-700/40 p-2 rounded-xl">
          <span className="text-xs font-semibold uppercase tracking-wider opacity-80">Show:</span>
          {[8, 16, 48].map(size => (
            <button
              key={size}
              onClick={() => {
                setBatchSize(size);
                setStartIndex(0);
              }}
              className={`w-10 h-10 rounded-full text-sm font-bold transition-all ${batchSize === size ? 'bg-white text-orange-600' : 'text-white hover:bg-white/10'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6">
        {displayedKavyas.map((kavya) => (
          <div key={kavya.id} className="bg-white rounded-3xl p-6 shadow-sm border border-orange-100">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                {kavya.id}
              </span>
              <div className="h-[1px] flex-1 bg-orange-50"></div>
            </div>
            
            <p className="font-devanagari text-2xl text-center leading-relaxed text-gray-900 mb-4 whitespace-pre-wrap">
              {kavya.sanskrit}
            </p>

            {showMeanings && (
              <div className="mt-4 pt-4 border-t border-orange-50 text-gray-700 font-devanagari leading-relaxed">
                {renderMeanings(kavya.meanings)}
              </div>
            )}
          </div>
        ))}
        
        <CreatorStamp />
      </div>

      {/* Pagination Footer */}
      {batchSize < 48 && (
        <div className="p-6 bg-white border-t border-orange-100 flex gap-4">
          <button 
            onClick={handlePrev}
            disabled={startIndex === 0}
            className="flex-1 py-4 bg-orange-50 text-orange-800 rounded-2xl font-bold disabled:opacity-30 active:scale-95 transition-all"
          >
            Previous {batchSize}
          </button>
          <button 
            onClick={handleNext}
            disabled={startIndex + batchSize >= allKavyas.length}
            className="flex-1 py-4 bg-orange-500 text-white rounded-2xl font-bold active:scale-95 transition-all disabled:opacity-30 shadow-md shadow-orange-200"
          >
            Next {batchSize}
          </button>
        </div>
      )}
    </div>
  );
};
