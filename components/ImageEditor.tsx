
import React, { useState, useRef } from 'react';
import { editDevotionalImage } from '../services/geminiService';
import { COLORS } from '../constants';
import { CreatorStamp } from './CreatorStamp';

export const ImageEditor: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setIsProcessing(true);
    const result = await editDevotionalImage(image, prompt);
    if (result) {
      setResultImage(result);
    }
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFDD0] flex flex-col p-6">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 mr-2">
          <svg className="w-6 h-6" fill="none" stroke={COLORS.SAFFRON} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Devotional Art Creator</h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6">
        <div className="bg-white p-6 rounded-2xl border-2 border-dashed border-orange-300 flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden">
          {resultImage ? (
            <img src={resultImage} alt="AI Result" className="max-w-full rounded-lg" />
          ) : image ? (
            <img src={image} alt="Original" className="max-w-full rounded-lg" />
          ) : (
            <div className="text-center">
              <p className="text-orange-400 mb-4">Upload a photo to create devotional art</p>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-2 bg-orange-100 text-orange-800 rounded-full font-semibold"
              >
                Choose Photo
              </button>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
        </div>

        {image && (
          <div className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g. Add a retro spiritual filter, or Add golden rays behind the statue..."
              className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-300 outline-none min-h-[100px]"
            />
            
            <button
              onClick={handleEdit}
              disabled={isProcessing || !prompt}
              className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold disabled:opacity-50 flex items-center justify-center"
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-3 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                  Processing with Gemini AI...
                </>
              ) : (
                'Generate Devotional Edit'
              )}
            </button>
          </div>
        )}

        {resultImage && (
            <button 
                onClick={() => {
                    setResultImage(null);
                    setImage(null);
                    setPrompt('');
                }}
                className="w-full py-3 border border-orange-300 text-orange-800 rounded-xl font-semibold"
            >
                Start Over
            </button>
        )}

        <div className="mt-6 text-sm text-gray-500 bg-orange-50 p-4 rounded-lg">
          💡 Tip: Describe spiritual effects like "Aura", "Lotus petals", "Soft sunlight", or "Golden glow".
        </div>

        <CreatorStamp />
      </div>
    </div>
  );
};
