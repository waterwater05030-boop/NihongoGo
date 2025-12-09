import React from 'react';
import { ROADMAP_STEPS } from '../constants';

const RoadmapView: React.FC = () => {
  return (
    <div className="p-6 space-y-8">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">學習路線圖</h2>
        <p className="text-gray-500 mt-1">6 個月精通基礎日語</p>
      </header>

      <div className="relative pl-4 border-l-4 border-gray-200 space-y-12">
        {ROADMAP_STEPS.map((step, index) => (
          <div key={index} className="relative group">
            {/* Dot on the timeline */}
            <div className={`absolute -left-[1.35rem] top-1 w-6 h-6 rounded-full border-4 border-white ${step.color} shadow-sm`}></div>
            
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-transform hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-center gap-4 mb-3">
                <div className={`p-3 rounded-full ${step.color} shadow-lg shadow-opacity-20`}>
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{step.title}</h3>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded text-white ${step.color} opacity-80`}>
                    {step.duration}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapView;