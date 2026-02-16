
import React, { useState } from 'react';
import { COLORS } from '../constants';
import { StotraMeta } from '../types';
import { CreatorStamp } from './CreatorStamp';
import { SupportModal } from './SupportModal';

interface Props {
  onSelect: (stotraId: any) => void;
}

const AVAILABLE_STOTRAS: StotraMeta[] = [
  {
    id: 'bhaktamara',
    name: 'Bhaktamara Stotra',
    author: 'Acharya Manatunga',
    description: 'The most revered hymn dedicated to Lord Adinath.',
    count: 48,
    isAvailable: true
  },
  {
    id: 'home', // Placeholder
    name: 'Kalyanmandir Stotra',
    author: 'Acharya Kumudachandra',
    description: 'Beautiful verses dedicated to Lord Parshvanath.',
    count: 44,
    isAvailable: false
  },
  {
    id: 'home', // Placeholder
    name: 'Uvasaggaharam Stotra',
    author: 'Acharya Bhadrabahu',
    description: 'A powerful hymn for removing obstacles.',
    count: 5,
    isAvailable: false
  }
];

export const Home: React.FC<Props> = ({ onSelect }) => {
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  return (
    <div className="max-w-2xl mx-auto min-h-screen bg-[#FFFDD0] flex flex-col font-sans">
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
      
      {/* Redesigned Hero Header */}
      <header className="relative p-10 bg-[#FF9933] text-white rounded-b-[64px] shadow-2xl overflow-hidden min-h-[320px] flex flex-col items-center justify-center">
        {/* Background Decorative Patterns */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* Glowing Orbs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-orange-400 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-yellow-400 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-700"></div>

        {/* Support Button - Glassmorphism */}
        <button 
          onClick={() => setIsSupportOpen(true)}
          className="absolute top-6 right-6 p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl hover:bg-white/20 transition-all active:scale-90 group shadow-lg"
          title="Support Mission"
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-white group-hover:scale-125 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="hidden sm:block text-[10px] font-bold uppercase tracking-tighter">Support</span>
          </div>
        </button>

        {/* Logo/Icon Frame */}
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-white/20 blur-xl rounded-full scale-150 animate-pulse"></div>
          <div className="relative w-24 h-24 bg-white/10 backdrop-blur-md rounded-[32px] border-2 border-white/30 flex items-center justify-center shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <svg className="w-12 h-12 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="relative text-center z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight drop-shadow-md">
            Jain Stotra <span className="text-orange-900/40">Sangrah</span>
          </h1>
          <div className="flex flex-col items-center gap-2">
            <div className="h-[2px] w-12 bg-white/40 rounded-full"></div>
            <p className="text-white/90 text-sm sm:text-base font-medium max-w-xs leading-relaxed italic px-4">
              "Preserving sacred spiritual wisdom for generations to come."
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 space-y-8 -mt-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-[40px] shadow-sm p-2">
          <h2 className="text-xs font-black text-orange-900/40 uppercase tracking-[0.2em] mb-4 mt-4 px-6">Available Stotras</h2>
          
          <div className="grid gap-4 p-2">
            {AVAILABLE_STOTRAS.map((stotra, idx) => (
              <div 
                key={idx}
                onClick={() => stotra.isAvailable && onSelect(stotra.id)}
                className={`group relative overflow-hidden bg-white rounded-[32px] p-6 border-2 transition-all duration-300 ${
                  stotra.isAvailable 
                  ? 'border-[#D4AF37]/20 shadow-sm cursor-pointer hover:shadow-2xl hover:border-[#D4AF37] hover:-translate-y-1 active:scale-[0.98]' 
                  : 'border-gray-100 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-2xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{stotra.name}</h3>
                      {!stotra.isAvailable && (
                        <span className="text-[10px] bg-gray-100 text-gray-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">Coming Soon</span>
                      )}
                    </div>
                    <p className="text-orange-600/80 text-xs font-bold uppercase tracking-wider">{stotra.author}</p>
                    <p className="text-gray-500 text-sm mt-3 leading-relaxed font-medium">{stotra.description}</p>
                    
                    <div className="mt-5 flex items-center gap-3">
                      <div className="flex items-center gap-1.5 bg-orange-50 px-3 py-1.5 rounded-full">
                        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                        <span className="text-[10px] text-orange-800 font-black uppercase tracking-tighter">
                          {stotra.count} Kavyas
                        </span>
                      </div>
                      
                      {stotra.isAvailable && (
                        <span className="text-xs font-black text-orange-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                          READ NOW
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subtle floating background icon */}
                <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-500 rotate-12 group-hover:rotate-0 group-hover:scale-110">
                  <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </div>
            ))}
            
            {/* Seva/Support Card */}
            <div 
              onClick={() => setIsSupportOpen(true)}
              className="group relative overflow-hidden bg-gradient-to-br from-rose-50 to-white rounded-[32px] p-6 border-2 border-rose-100 cursor-pointer hover:shadow-2xl hover:border-rose-300 active:scale-[0.98] transition-all duration-300"
            >
              <div className="flex items-center gap-5">
                <div className="bg-rose-500 text-white p-4 rounded-[24px] shadow-lg shadow-rose-200 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-rose-900 group-hover:text-rose-600 transition-colors">Seva & Support</h3>
                  <p className="text-rose-700/60 text-sm mt-0.5 font-medium">Contribute to our mission of Seva.</p>
                </div>
                <div className="bg-white shadow-sm p-3 rounded-2xl text-rose-400 group-hover:translate-x-2 group-hover:bg-rose-500 group-hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-10">
          <CreatorStamp />
        </div>
      </main>
    </div>
  );
};
