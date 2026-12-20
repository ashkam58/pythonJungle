import React, { useState } from 'react';
import { Play, RotateCcw, Sparkles } from 'lucide-react';
import { checkCode } from '../services/pythonRunner';
import { Difficulty } from '../types';

interface CodePlaygroundProps {
  challengeKey: string;
  initialCode: string;
  task: string;
  expectedOutput: string;
  onSuccess: () => void;
  difficulty: Difficulty;
}

const CodePlayground: React.FC<CodePlaygroundProps> = ({ challengeKey, initialCode, expectedOutput, onSuccess, difficulty }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    setOutput(null);
    setFeedback('Running your Python... The first run takes a few seconds.');
    setIsSuccess(false);

    try {
      const result = await checkCode(challengeKey, code, expectedOutput);
      setOutput(result.output);
      setFeedback(result.feedback);
      if (result.passed) {
        setIsSuccess(true);
        onSuccess();
      }
    } catch (e) {
      setFeedback("Python could not load. Check your internet connection and press RUN again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 bg-wood-800 rounded-xl p-2 shadow-cartoon border-4 border-wood-600">
      <div className="flex items-center justify-between px-2 py-1 mb-2">
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-wood-400 text-xs font-bold ml-2">PYTHON_EDITOR.py</span>
            <span className="text-wood-600 text-[10px] uppercase border border-wood-600 px-1 rounded">{difficulty}</span>
        </div>
        <button 
            onClick={() => setCode(initialCode)}
            className="text-wood-400 hover:text-white transition-colors"
            title="Reset Code"
        >
            <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full h-48 bg-gray-900 text-green-400 font-mono p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-jungle-500 text-sm resize-none"
        spellCheck={false}
      />

      <div className="mt-2 flex items-stretch gap-2">
        <div className={`flex-1 rounded-lg p-3 font-mono text-sm ${isSuccess ? 'bg-jungle-100 text-jungle-900 border-2 border-jungle-500' : 'bg-gray-900 text-green-300'}`}>
           <span className="font-bold block mb-1 uppercase text-xs opacity-70">Console Output:</span>
           {output && <pre className="whitespace-pre-wrap mb-2">{output}</pre>}
           <span className="font-body font-semibold" aria-live="polite">{feedback || "Ready to run..."}</span>
        </div>
        
        <button
          onClick={handleRun}
          disabled={loading}
          className={`
            px-6 rounded-lg font-cartoon font-bold text-white shadow-cartoon-hover transition-all active:translate-y-1 active:shadow-none flex flex-col items-center justify-center gap-1 min-w-[100px]
            ${loading ? 'bg-gray-500 cursor-wait' : 'bg-jungle-600 hover:bg-jungle-500 border-b-4 border-jungle-800'}
          `}
        >
            {loading ? (
                <Sparkles className="w-6 h-6 animate-spin" />
            ) : (
                <>
                    <Play className="w-6 h-6 fill-current" />
                    <span>RUN</span>
                </>
            )}
        </button>
      </div>
    </div>
  );
};

export default CodePlayground;