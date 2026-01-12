import React, { useState } from 'react';
import { Nyaya } from '../types';
import { nyayaData } from '../data';
import { Shuffle, ChevronRight, MessageCircleQuestion } from 'lucide-react';

interface FlashcardsProps {
  onAskAi: (nyaya: Nyaya) => void;
}

export const Flashcards: React.FC<FlashcardsProps> = ({ onAskAi }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentNyaya = nyayaData[currentIndex];

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const nextIndex = Math.floor(Math.random() * nyayaData.length);
      setCurrentIndex(nextIndex);
    }, 200);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 flex flex-col items-center">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif text-stone-800 mb-2">Know a Nyāya</h2>
        <p className="text-stone-500">Test your knowledge or learn something new.</p>
      </div>

      <div 
        className="w-full aspect-[4/3] md:aspect-[16/9] perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d shadow-xl rounded-2xl ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front */}
          <div className="absolute w-full h-full backface-hidden bg-white rounded-2xl p-8 flex flex-col justify-center items-center text-center border-2 border-amber-100">
             <span className="text-amber-600 text-sm font-bold tracking-widest uppercase mb-4">Sanskrit Maxim</span>
             <h3 className="text-4xl md:text-5xl font-serif text-stone-800 mb-4 leading-tight">
               {currentNyaya.sanskritName}
             </h3>
             <p className="text-xl text-stone-500 font-serif italic">{currentNyaya.transliteration}</p>
             <p className="absolute bottom-8 text-stone-400 text-sm animate-pulse">Click to reveal meaning</p>
          </div>

          {/* Back */}
          <div className="absolute w-full h-full backface-hidden bg-amber-50 rotate-y-180 rounded-2xl p-8 flex flex-col justify-center items-center text-center border-2 border-amber-200 overflow-y-auto">
             <div className="max-w-lg mx-auto">
                <h4 className="text-xl font-bold text-amber-800 mb-2">{currentNyaya.meaning}</h4>
                <div className="w-16 h-1 bg-amber-300 mx-auto mb-6"></div>
                <p className="text-lg text-stone-700 leading-relaxed mb-6">{currentNyaya.explanation}</p>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onAskAi(currentNyaya);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-amber-200 rounded-full text-amber-800 text-sm hover:bg-amber-100 transition-colors shadow-sm"
                >
                  <MessageCircleQuestion className="w-4 h-4" />
                  Ask Acharya for Details
                </button>
             </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button 
          onClick={nextCard}
          className="flex items-center gap-2 px-8 py-3 bg-stone-800 text-white rounded-full hover:bg-stone-700 transition-colors shadow-lg font-medium"
        >
          <Shuffle className="w-4 h-4" />
          Next Nyāya
        </button>
      </div>
    </div>
  );
};