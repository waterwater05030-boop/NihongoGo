import React, { useState } from 'react';
import { HIRAGANA_DATA, KATAKANA_DATA } from '../constants';
import { speakJapanese } from '../services/audioService';
import { KanaChar } from '../types';

const KanaView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'hiragana' | 'katakana'>('hiragana');

  const data = activeTab === 'hiragana' ? HIRAGANA_DATA : KATAKANA_DATA;

  return (
    <div className="p-4 h-full flex flex-col">
      <header className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">五十音</h2>
        
        <div className="bg-gray-200 p-1 rounded-lg flex text-sm font-medium">
          <button
            onClick={() => setActiveTab('hiragana')}
            className={`px-4 py-1.5 rounded-md transition-all ${
              activeTab === 'hiragana' 
                ? 'bg-white text-[#FF5A5F] shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            平假名
          </button>
          <button
            onClick={() => setActiveTab('katakana')}
            className={`px-4 py-1.5 rounded-md transition-all ${
              activeTab === 'katakana' 
                ? 'bg-white text-[#00A699] shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            片假名
          </button>
        </div>
      </header>

      <div className="grid grid-cols-5 gap-3 pb-24">
        {data.map((item: KanaChar, index: number) => (
          <button
            key={`${item.char}-${index}`}
            onClick={() => speakJapanese(item.char)}
            className="aspect-square flex flex-col items-center justify-center bg-white rounded-xl shadow-sm border-b-4 border-gray-100 hover:border-[#FF5A5F] active:border-t-4 active:border-b-0 transition-all hover:-translate-y-1 active:translate-y-0"
          >
            <span className="text-2xl font-bold text-gray-800 mb-1">{item.char}</span>
            <span className="text-xs text-gray-400 font-medium">{item.romaji}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default KanaView;