import React, { useState, useEffect, useCallback } from 'react';
import { HIRAGANA_DATA } from '../constants';
import { speakJapanese } from '../services/audioService';
import { RefreshCcw, CheckCircle, XCircle } from 'lucide-react';

const QuizView: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(HIRAGANA_DATA[0]);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);

  const generateQuestion = useCallback(() => {
    // Pick a random char
    const randomIndex = Math.floor(Math.random() * HIRAGANA_DATA.length);
    const correct = HIRAGANA_DATA[randomIndex];
    
    // Pick 3 random distractors
    const distractors: string[] = [];
    while (distractors.length < 3) {
      const r = Math.floor(Math.random() * HIRAGANA_DATA.length);
      const d = HIRAGANA_DATA[r].romaji;
      if (d !== correct.romaji && !distractors.includes(d)) {
        distractors.push(d);
      }
    }

    // Shuffle options
    const allOptions = [...distractors, correct.romaji].sort(() => Math.random() - 0.5);

    setCurrentQuestion(correct);
    setOptions(allOptions);
    setSelectedOption(null);
    setIsCorrect(null);
  }, []);

  useEffect(() => {
    generateQuestion();
  }, [generateQuestion]);

  const handleAnswer = (option: string) => {
    if (selectedOption) return; // Prevent double clicking

    setSelectedOption(option);
    const correct = option === currentQuestion.romaji;
    setIsCorrect(correct);

    if (correct) {
      speakJapanese(currentQuestion.char);
      setStreak(s => s + 1);
      setTimeout(() => {
        generateQuestion();
      }, 1500);
    } else {
      setStreak(0);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col max-h-[80vh]">
      <header className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">小測驗</h2>
        <div className="bg-[#FF5A5F] text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
          連勝: {streak} 🔥
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        
        {/* Question Card */}
        <div className="w-48 h-48 bg-white rounded-3xl shadow-lg flex items-center justify-center border-4 border-[#00A699]">
          <span className="text-8xl font-bold text-gray-800">{currentQuestion.char}</span>
        </div>
        
        <p className="text-gray-500 font-medium">這個字怎麼唸？</p>

        {/* Options Grid */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
          {options.map((option) => {
            let btnClass = "bg-white border-2 border-gray-100 hover:border-[#00A699]";
            // If selected
            if (selectedOption === option) {
              if (isCorrect && option === currentQuestion.romaji) {
                btnClass = "bg-green-100 border-2 border-green-500 text-green-700";
              } else if (!isCorrect && option === selectedOption) {
                btnClass = "bg-red-100 border-2 border-red-500 text-red-700";
              }
            } else if (selectedOption && option === currentQuestion.romaji) {
               // Show correct answer if user picked wrong
               btnClass = "bg-green-100 border-2 border-green-500 text-green-700";
            }

            return (
              <button
                key={option}
                disabled={!!selectedOption}
                onClick={() => handleAnswer(option)}
                className={`h-16 rounded-xl text-xl font-bold shadow-sm transition-all active:scale-95 ${btnClass}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Feedback Message */}
        <div className="h-8 flex items-center justify-center">
            {isCorrect === true && (
              <div className="flex items-center text-green-600 font-bold gap-2 animate-bounce">
                <CheckCircle size={24} /> 正確！
              </div>
            )}
            {isCorrect === false && (
              <div className="flex items-center text-red-500 font-bold gap-2 animate-pulse">
                <XCircle size={24} /> 錯誤，再來一次！
              </div>
            )}
        </div>
      </div>
      
      <div className="mt-auto flex justify-center pt-8">
         <button onClick={generateQuestion} className="flex items-center gap-2 text-gray-400 hover:text-gray-600 text-sm">
            <RefreshCcw size={14} /> 跳過這題
         </button>
      </div>
    </div>
  );
};

export default QuizView;