
import React, { useState, useMemo } from 'react';
import { INITIAL_KAVYAS } from './data';
import { ViewMode } from './types';
import { SOCIAL_LINKS } from './constants';
import { KavyaCard } from './components/KavyaCard';
import { CreatorStamp } from './components/CreatorStamp';
import { Home } from './components/Home';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredKavyas = useMemo(() => {
    return INITIAL_KAVYAS.filter(k => {
      const matchesSearch = k.id.toString().includes(searchQuery) || 
                            k.sanskrit.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery]);

  const handleJoinCommunity = () => {
    window.open(SOCIAL_LINKS.WHATSAPP, '_blank');
  };

  if (viewMode === 'home') {
    return <Home onSelect={(id) => setViewMode(id)} />;
  }

  return (
    <div className="max-w-2xl mx-auto min-h-screen bg-[#FFFDD0] flex flex-col">
      {/* Header Area */}
      <header className="p-6 bg-[#FF9933] text-white rounded-b-[40px] shadow-lg">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setViewMode('home')}
              className="p-2 hover:bg-white/20 rounded-xl transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Bhaktamara</h1>
              <p className="text-[10px] mt-0.5 text-white/80 font-medium italic">Shri Bhaktamara Stotram</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleJoinCommunity}
              className="p-2 bg-green-500/80 rounded-full backdrop-blur-sm hover:bg-green-500 transition-all shadow-lg active:scale-90 animate-pulse"
              title="Join Community"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .062 5.383.059 11.992c0 2.113.551 4.176 1.595 6.035L0 24l6.135-1.61a11.83 11.83 0 005.911 1.577h.005c6.604 0 11.989-5.383 11.992-11.992a11.813 11.813 0 00-3.444-8.47z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mt-4">
          <input 
            type="text"
            placeholder="Search by ID or Verse..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-3 px-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </header>

      {/* Main List */}
      <main className="flex-1 p-6 overflow-y-auto space-y-4">
        {filteredKavyas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <svg className="w-16 h-16 mb-4 text-orange-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg">No Kavyas found matching your criteria</p>
          </div>
        ) : (
          filteredKavyas.map(k => (
            <KavyaCard 
              key={k.id} 
              kavya={k} 
              onClick={() => {}}
            />
          ))
        )}
        <CreatorStamp />
      </main>
    </div>
  );
}
