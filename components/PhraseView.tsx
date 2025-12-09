import React, { useState } from 'react';
import { PHRASES } from '../constants';
import { speakJapanese } from '../services/audioService';
import { Volume2, ChevronLeft, ShoppingBag, MessageCircle, MapPin, Utensils } from 'lucide-react';

const CATEGORY_CONFIG = {
  'Universal': { label: '基礎萬用', color: 'bg-orange-500', icon: MessageCircle },
  'Shopping': { label: '購物血拼', color: 'bg-rose-500', icon: ShoppingBag },
  'Dining': { label: '美食饗宴', color: 'bg-amber-500', icon: Utensils },
  'Help': { label: '交通求助', color: 'bg-blue-500', icon: MapPin },
};

type CategoryKey = keyof typeof CATEGORY_CONFIG;

const PhraseView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);

  const categories = Object.keys(CATEGORY_CONFIG) as CategoryKey[];

  const handleCategoryClick = (category: CategoryKey) => {
    setSelectedCategory(category);
  };

  const handleBack = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="p-6 pb-24 h-full flex flex-col">
       <header className="mb-6 flex items-center">
        {selectedCategory && (
          <button 
            onClick={handleBack}
            className="mr-3 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
        )}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">日本旅遊常用會話</h2>
          <p className="text-gray-500 text-sm mt-1">
            {selectedCategory ? `${CATEGORY_CONFIG[selectedCategory].label}篇` : '選擇情境章節'}
          </p>
        </div>
      </header>

      {!selectedCategory ? (
        // Chapter Selection Grid
        <div className="grid grid-cols-2 gap-4 animate-fade-in">
          {categories.map((cat) => {
            const config = CATEGORY_CONFIG[cat];
            const Icon = config.icon;
            const count = PHRASES.filter(p => p.category === cat).length;
            
            return (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className="aspect-square rounded-2xl p-4 shadow-sm border border-gray-100 bg-white flex flex-col items-center justify-center gap-3 transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] group"
              >
                <div className={`w-14 h-14 rounded-full ${config.color} flex items-center justify-center text-white shadow-lg shadow-opacity-30 group-hover:scale-110 transition-transform`}>
                  <Icon size={28} />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-gray-800 text-lg">{config.label}</h3>
                  <span className="text-xs text-gray-400 font-medium">{count} 句會話</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        // Phrase List View
        <div className="space-y-4 animate-slide-in-right">
          {PHRASES.filter(p => p.category === selectedCategory).map(phrase => (
            <button
              key={phrase.id}
              onClick={() => speakJapanese(phrase.japanese)}
              className="w-full bg-white text-left p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center group active:scale-[0.98] transition-all"
            >
              <div className="flex-1 pr-4">
                <div className="text-lg font-bold text-gray-800 mb-1 leading-snug">{phrase.japanese}</div>
                <div className="text-xs text-[#FF5A5F] font-medium mb-1">{phrase.romaji}</div>
                <div className="text-sm text-gray-500">{phrase.chinese}</div>
              </div>
              <div className="w-10 h-10 flex-shrink-0 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#00A699] group-hover:text-white transition-colors">
                <Volume2 size={20} />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PhraseView;