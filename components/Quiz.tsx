import React, { useState } from 'react';
import { Check, X, HelpCircle } from 'lucide-react';

interface QuizProps {
  question: string;
  options: string[];
  correctAnswer: number;
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ question, options, correctAnswer, onComplete }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === correctAnswer) {
      onComplete();
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-cartoon border-4 border-sky-200 mt-6 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-sky-100 rounded-full opacity-50"></div>
      
      <div className="flex items-start gap-3 mb-6 relative z-10">
        <div className="bg-sky-500 p-2 rounded-lg text-white shadow-sm">
            <HelpCircle className="w-6 h-6" />
        </div>
        <div>
            <h3 className="text-xl font-cartoon text-gray-800">Quick Quiz!</h3>
            <p className="text-gray-600 font-body mt-2 text-lg">{question}</p>
        </div>
      </div>

      <div className="space-y-3 relative z-10">
        {options.map((option, idx) => {
          let stateStyles = "border-2 border-gray-200 bg-gray-50 hover:border-sky-300 hover:bg-sky-50";
          
          if (submitted) {
            if (idx === correctAnswer) {
                stateStyles = "border-2 border-green-500 bg-green-100 text-green-800";
            } else if (idx === selected) {
                stateStyles = "border-2 border-red-400 bg-red-100 text-red-800";
            } else {
                stateStyles = "opacity-50 border-gray-100";
            }
          } else if (selected === idx) {
            stateStyles = "border-2 border-sky-500 bg-sky-100 text-sky-900 shadow-cartoon-sm transform -translate-y-1";
          }

          return (
            <button
              key={idx}
              onClick={() => !submitted && setSelected(idx)}
              className={`w-full p-4 rounded-lg text-left transition-all font-body font-semibold flex justify-between items-center ${stateStyles}`}
              disabled={submitted}
            >
              <span>{option}</span>
              {submitted && idx === correctAnswer && <Check className="w-5 h-5 text-green-600" />}
              {submitted && idx === selected && idx !== correctAnswer && <X className="w-5 h-5 text-red-500" />}
            </button>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-6 flex justify-end">
             <button
                onClick={handleSubmit}
                disabled={selected === null}
                className={`
                    px-6 py-2 rounded-full font-cartoon font-bold text-white transition-all
                    ${selected === null ? 'bg-gray-300 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-400 shadow-cartoon-hover active:translate-y-1 active:shadow-none'}
                `}
            >
                Check Answer
            </button>
        </div>
      )}
      
      {submitted && selected === correctAnswer && (
        <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg text-center font-bold animate-bounce">
            Correct! Well done, explorer! 🌟
        </div>
      )}
    </div>
  );
};

export default Quiz;
