import React, { useState } from 'react';
import { ViewState, Nyaya } from './types';
import { Header } from './components/Header';
import { LibraryView } from './components/LibraryView';
import { Flashcards } from './components/Flashcards';
import { ChatInterface } from './components/ChatInterface';
import { AboutView } from './components/AboutView';
import { BookOpenCheck, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedNyayaForChat, setSelectedNyayaForChat] = useState<Nyaya | null>(null);

  const handleAskAi = (nyaya: Nyaya) => {
    setSelectedNyayaForChat(nyaya);
    setCurrentView('ask-ai');
  };

  const clearChatContext = () => {
    setSelectedNyayaForChat(null);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="max-w-5xl mx-auto px-4 py-16">
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-serif text-stone-800 mb-6 leading-tight">
                Wisdom in <span className="text-amber-700">Maxims</span>
              </h1>
              <p className="text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
                Explore the Laukika Nyāyakośa—a treasury of popular Sanskrit maxims that explain complex philosophical and worldly concepts through simple analogies.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div 
                onClick={() => setCurrentView('library')}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-6">
                  <BookOpenCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3 font-serif">Browse Library</h3>
                <p className="text-stone-500 mb-6">Access the structured collection of Nyāyas organized alphabetically.</p>
                <span className="text-amber-700 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Start Reading <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              <div 
                onClick={() => setCurrentView('flashcards')}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3 font-serif">Random Maxim</h3>
                <p className="text-stone-500 mb-6">Learn something new every day with the flashcard mode.</p>
                <span className="text-emerald-700 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Try it now <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              <div 
                onClick={() => setCurrentView('ask-ai')}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3 font-serif">Ask Acharya</h3>
                <p className="text-stone-500 mb-6">Powered by Gemini AI to explain deep philosophical concepts.</p>
                <span className="text-indigo-700 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Chat with AI <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
            
            <div className="mt-20 text-center">
              <p className="text-sm text-stone-400">Based on the text "Laukikanyāyakośa" by Dr. P. G. Lalye (2006)</p>
            </div>
          </div>
        );
      case 'library':
        return <LibraryView onAskAi={handleAskAi} />;
      case 'flashcards':
        return <Flashcards onAskAi={handleAskAi} />;
      case 'ask-ai':
        return <ChatInterface initialContext={selectedNyayaForChat} onClearContext={clearChatContext} />;
      case 'about':
        return <AboutView />;
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9]">
      <Header currentView={currentView} setView={setCurrentView} />
      <main className="fade-in">
        {renderView()}
      </main>
    </div>
  );
};

export default App;