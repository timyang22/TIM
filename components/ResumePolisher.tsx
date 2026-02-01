
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { ProfileData } from '../types';

interface ResumePolisherProps {
  data: ProfileData;
}

const ResumePolisher: React.FC<ResumePolisherProps> = ({ data }) => {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const polishBio = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `
        Based on this resume data, write a 2-3 sentence professional bio that is sophisticated, ambitious, and slightly feminine but strictly professional.
        Name: ${data.name}
        Degree: ${data.education[0].degree}
        Skills: ${data.skills.map(s => s.name).join(', ')}
        Objective: ${data.objective}
        Avoid "cutesy" language; keep it sharp and professional.
      `;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setSuggestion(response.text || "Could not generate bio at this time.");
    } catch (error) {
      console.error(error);
      setSuggestion("I'm having trouble thinking right now. Please try again later!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-mauve-50 dark:bg-mauve-900/10 p-6 rounded-2xl border border-mauve-100 dark:border-mauve-800/20 space-y-4 transition-colors">
      <div className="flex items-center gap-2">
        <span className="text-xl">✨</span>
        <h3 className="font-semibold text-stone-800 dark:text-stone-100 text-sm">AI Brand Consultant</h3>
      </div>
      <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
        Let Gemini polish your professional bio for a sophisticated, executive first impression.
      </p>
      
      {suggestion && (
        <div className="p-4 bg-white dark:bg-stone-900 rounded-xl text-xs italic text-stone-600 dark:text-stone-300 border border-mauve-100 dark:border-stone-800 shadow-sm animate-fadeIn">
          "{suggestion}"
        </div>
      )}

      <button 
        onClick={polishBio}
        disabled={loading}
        className="w-full bg-rose-dusty dark:bg-mauve-600 text-white py-2 rounded-full text-xs font-bold hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm"
      >
        {loading ? (
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          'Polish My Bio'
        )}
      </button>
    </div>
  );
};

export default ResumePolisher;
