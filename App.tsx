import React, { useState } from 'react';
import { Tab } from './types';
import BottomNav from './components/BottomNav';
import RoadmapView from './components/RoadmapView';
import KanaView from './components/KanaView';
import PhraseView from './components/PhraseView';
import QuizView from './components/QuizView';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.HOME);

  const renderContent = () => {
    switch (currentTab) {
      case Tab.HOME:
        return <RoadmapView />;
      case Tab.KANA:
        return <KanaView />;
      case Tab.TRAVEL:
        return <PhraseView />;
      case Tab.QUIZ:
        return <QuizView />;
      default:
        return <RoadmapView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 font-sans pb-24">
      {/* Mobile-centric container */}
      <div className="max-w-md mx-auto bg-[#F8FAFC] min-h-screen shadow-2xl relative">
        {/* Main Content Area */}
        <main className="animate-fade-in">
          {renderContent()}
        </main>

        {/* Navigation */}
        <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
      </div>
    </div>
  );
};

export default App;