import React, { useState, useMemo } from 'react';
import { Nyaya } from '../types';
import { nyayaData, categories } from '../data';
import { NyayaCard } from './NyayaCard';
import { Search, Filter } from 'lucide-react';

interface LibraryViewProps {
  onAskAi: (nyaya: Nyaya) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({ onAskAi }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredData = useMemo(() => {
    return nyayaData.filter(nyaya => {
      const matchesSearch = 
        nyaya.sanskritName.toLowerCase().includes(search.toLowerCase()) ||
        nyaya.transliteration.toLowerCase().includes(search.toLowerCase()) ||
        nyaya.meaning.toLowerCase().includes(search.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || nyaya.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 space-y-4">
        <h2 className="text-3xl font-serif text-stone-800 border-b pb-2 border-stone-200">Nyāya Library</h2>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by Sanskrit name, meaning, or keyword..." 
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-white shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <Filter className="w-5 h-5 text-stone-400 flex-shrink-0" />
            <button 
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === 'All' ? 'bg-amber-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
            >
              All
            </button>
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-amber-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
              >
                Group {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredData.length === 0 ? (
        <div className="text-center py-20 bg-stone-50 rounded-xl border border-dashed border-stone-300">
          <p className="text-stone-500 text-lg">No Nyāyas found matching your criteria.</p>
          <button onClick={() => setSearch('')} className="mt-2 text-amber-700 font-medium hover:underline">Clear search</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map(nyaya => (
            <NyayaCard key={nyaya.id} nyaya={nyaya} onAskAi={onAskAi} />
          ))}
        </div>
      )}
    </div>
  );
};