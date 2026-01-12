import React from 'react';
import { Nyaya } from '../types';
import { MessageCircleQuestion } from 'lucide-react';

interface NyayaCardProps {
  nyaya: Nyaya;
  onAskAi: (nyaya: Nyaya) => void;
  expanded?: boolean;
}

export const NyayaCard: React.FC<NyayaCardProps> = ({ nyaya, onAskAi, expanded = false }) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow duration-300 ${expanded ? 'ring-2 ring-amber-500/20' : ''}`}>
      <div className="bg-stone-50 px-6 py-3 border-b border-stone-100 flex justify-between items-center">
        <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
          #{nyaya.id}
        </span>
        <span className="text-xs text-stone-400 font-mono">
           Category: {nyaya.category}
        </span>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-serif text-stone-800 mb-1">{nyaya.sanskritName}</h3>
        <p className="text-sm text-stone-500 italic mb-4 font-serif">{nyaya.transliteration}</p>
        
        <div className="mb-4">
          <h4 className="text-xs uppercase tracking-wider text-stone-400 font-bold mb-1">Meaning</h4>
          <p className="text-stone-800 font-medium">{nyaya.meaning}</p>
        </div>
        
        <div className="prose prose-stone prose-sm">
          <h4 className="text-xs uppercase tracking-wider text-stone-400 font-bold mb-1">Explanation</h4>
          <p className="text-stone-600 leading-relaxed">{nyaya.explanation}</p>
        </div>
      </div>

      <div className="px-6 py-4 bg-stone-50/50 border-t border-stone-100">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAskAi(nyaya);
          }}
          className="w-full flex items-center justify-center gap-2 text-amber-700 hover:text-amber-800 hover:bg-amber-100/50 py-2 rounded-lg transition-colors text-sm font-medium group"
        >
          <MessageCircleQuestion className="w-4 h-4 group-hover:scale-110 transition-transform" />
          Explain deeper with AI
        </button>
      </div>
    </div>
  );
};