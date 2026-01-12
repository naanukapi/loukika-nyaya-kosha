import React from 'react';
import { ViewState } from '../types';
import { BookOpen, BrainCircuit, MessageCircleQuestion, Home, Info } from 'lucide-react';

interface HeaderProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'library', label: 'Library', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards', icon: BrainCircuit },
    { id: 'ask-ai', label: 'Ask Acharya', icon: MessageCircleQuestion },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <header className="bg-amber-800 text-amber-50 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setView('home')}
          >
            <BookOpen className="w-8 h-8 text-amber-200" />
            <div>
              <h1 className="text-xl font-bold font-serif tracking-wide">Laukika Nyāyakośa</h1>
              <p className="text-xs text-amber-200 uppercase tracking-widest">Sanskrit Maxims Reference</p>
            </div>
          </div>
          
          <nav className="flex gap-1 bg-amber-900/50 p-1 rounded-lg overflow-x-auto max-w-full">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id as ViewState)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all whitespace-nowrap text-sm font-medium ${
                  currentView === item.id 
                    ? 'bg-amber-100 text-amber-900 shadow-sm' 
                    : 'hover:bg-amber-800/80 text-amber-100'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};