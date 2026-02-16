
import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const copyUpi = () => {
    navigator.clipboard.writeText(SOCIAL_LINKS.DONATION_UPI);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-sm rounded-[40px] p-8 shadow-2xl animate-in zoom-in-95 fade-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center">
          <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-pink-500 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-2">Support Our Seva</h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            This app is built with devotion to keep sacred Jain Stotras accessible and ad-free for everyone. Your support helps us add more stotras and maintain this platform.
          </p>

          <div className="space-y-4">
            {/* UPI Option */}
            <div className="bg-orange-50 p-4 rounded-3xl border border-orange-100">
              <p className="text-[10px] uppercase tracking-widest text-orange-800 font-bold mb-2">Support via UPI</p>
              <div className="flex items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-orange-200">
                <span className="text-sm font-mono text-gray-700 truncate">{SOCIAL_LINKS.DONATION_UPI}</span>
                <button 
                  onClick={copyUpi}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    copied ? 'bg-green-500 text-white' : 'bg-orange-500 text-white active:scale-95'
                  }`}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Link Option */}
            <a 
              href={SOCIAL_LINKS.BUY_ME_COFFEE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-gray-900 text-white rounded-3xl font-bold hover:bg-black transition-all active:scale-[0.98]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Support Developer
            </a>

            <button 
              onClick={onClose}
              className="text-gray-400 text-sm font-medium hover:text-gray-600 transition-colors py-2"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
