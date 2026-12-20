import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CodePlayground from './components/CodePlayground';
import Quiz from './components/Quiz';
import { CURRICULUM } from './constants';
import { Lesson, Difficulty } from './types';
import { Menu, Star, BookOpen, Bot, Gauge, X, Megaphone } from 'lucide-react';

const App: React.FC = () => {
  const [activeLesson, setActiveLesson] = useState<Lesson>(CURRICULUM[0].lessons[0]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [xp, setXp] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  const [showAdModal, setShowAdModal] = useState(true);

  // Helper function to process markdown-like content simply for the demo
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
        if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-cartoon text-jungle-900 mb-4">{line.replace('# ', '')}</h1>;
        if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-cartoon text-jungle-800 mt-6 mb-2">{line.replace('### ', '')}</h3>;
        if (line.startsWith('* ')) return <li key={i} className="ml-6 list-disc text-gray-700 font-body mb-1">{line.replace('* ', '')}</li>;
        if (line.startsWith('```')) return null; // Simple skip for code blocks in text (handled below separately if needed, but for simplicity assuming plain text blocks)
        if (line.trim() === '') return <br key={i} />;
        return <p key={i} className="text-gray-700 font-body mb-3 leading-relaxed">{line}</p>;
    });
  };
  
  // **bold** and `code` inside a line
  const inline = (line: string) => line.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part.startsWith('`') ? <code key={i} className="bg-jungle-50 text-jungle-800 px-1 rounded font-mono">{part.slice(1, -1)}</code> : part);

  // Extract code blocks for display if necessary, but simplified above.
  // A better approach for the text content:
  const FormattedContent = ({ text }: { text: string }) => {
     // Split by code blocks
     const parts = text.split(/```(?:python)?\n([\s\S]*?)```/);
     return (
         <div className="space-y-4">
            {parts.map((part, index) => {
                if (index % 2 === 1) { // Code block
                    return (
                        <div key={index} className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto border-2 border-gray-700 shadow-inner">
                            <pre>{part.trim()}</pre>
                        </div>
                    )
                }
                // Markdown text processing (very basic)
                return (
                    <div key={index}>
                        {part.split('\n').map((line, lIdx) => {
                            if (line.trim().startsWith('# ')) return <h1 key={lIdx} className="text-3xl font-cartoon text-jungle-900 mb-4 mt-2">{line.replace('# ', '')}</h1>;
                            if (line.trim().startsWith('### ')) return <h3 key={lIdx} className="text-xl font-cartoon text-jungle-800 mt-6 mb-2">{line.replace('### ', '')}</h3>;
                            if (line.trim().startsWith('* ')) return <div key={lIdx} className="flex items-center gap-2 mb-1"><div className="w-1.5 h-1.5 bg-jungle-500 rounded-full"></div><span className="text-gray-700">{inline(line.trim().replace(/^\*\s+/, ''))}</span></div>;
                             if (line.trim() === '') return <div key={lIdx} className="h-2"></div>;
                            return <p key={lIdx} className="text-gray-700 font-body leading-relaxed">{inline(line)}</p>
                        })}
                    </div>
                );
            })}
         </div>
     )
  }

  const handleLessonComplete = () => {
    if (!completedLessons.includes(activeLesson.id)) {
      setCompletedLessons([...completedLessons, activeLesson.id]);
      setXp(prev => prev + 50);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  // Guide Snake repeats one key point from the lesson, a different one each time
  const [aiTip, setAiTip] = useState<string | null>(null);
  useEffect(() => setAiTip(null), [activeLesson.id]);
  const handleAskAI = () => {
    const points = activeLesson.content.split('\n').map(l => l.trim()).filter(l => /^(\*|\d+\.)\s/.test(l)).map(l => l.replace(/^(\*|\d+\.)\s+/, '').replace(/\*\*|`/g, ''));
    const others = points.filter(p => p !== aiTip);
    setAiTip(others[Math.floor(Math.random() * others.length)] || points[0] || 'Run the example first. Then change one thing and guess what will happen.');
  }

  const closeAdModal = () => setShowAdModal(false);
  const openAdModal = () => setShowAdModal(true);

  // Resolve current challenge based on difficulty override
  const currentChallenge = activeLesson.difficultyChallenges?.[difficulty] || activeLesson.challenge;

  return (
    <div className="flex h-screen bg-jungle-50 overflow-hidden relative">
        {/* Confetti Overlay (CSS simulated) */}
        {showConfetti && (
            <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full absolute animate-pulse bg-yellow-400/20"></div>
                <div className="text-6xl animate-bounce">🎉 🐍 🍌</div>
            </div>
        )}

      {/* Sidebar */}
      <Sidebar 
        curriculum={CURRICULUM}
        activeLessonId={activeLesson.id}
        completedLessons={completedLessons}
        onSelectLesson={setActiveLesson}
        mobileOpen={mobileMenuOpen}
        closeMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Mobile Header */}
        <div className="md:hidden bg-jungle-900 p-4 flex items-center justify-between text-white shadow-md z-30">
          <button onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-cartoon text-banana">Jungle Code</span>
          <div className="flex items-center gap-2">
            <button 
              onClick={openAdModal}
              className="bg-banana text-jungle-900 px-2 py-1 rounded-full text-xs font-bold border border-orange-400 shadow-cartoon-sm flex items-center gap-1"
            >
              <Megaphone className="w-3 h-3" /> Classes
            </button>
            <div className="flex items-center gap-1 bg-jungle-800 px-2 py-1 rounded-full text-xs">
              <Star className="w-3 h-3 text-banana fill-current" /> {xp}
            </div>
          </div>
        </div>

        {/* Desktop Top Bar */}
        <div className="hidden md:flex items-center justify-between px-8 py-4 bg-white border-b-2 border-jungle-100">
            <div className="flex items-center gap-2 text-gray-500 text-sm font-bold uppercase tracking-wide">
                <BookOpen className="w-4 h-4" />
                <span>Catalog</span>
                <span>/</span>
                <span className="text-jungle-600">{activeLesson.title}</span>
            </div>

            {/* Difficulty Selector */}
            <div className="flex items-center bg-jungle-50 rounded-lg p-1 border border-jungle-200">
                <div className="px-2 text-jungle-300" title="Difficulty">
                    <Gauge className="w-4 h-4" />
                </div>
                {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((level) => (
                    <button
                        key={level}
                        onClick={() => setDifficulty(level)}
                        className={`
                            px-3 py-1 rounded-md text-xs font-bold transition-all
                            ${difficulty === level 
                                ? 'bg-white text-jungle-600 shadow-sm border border-jungle-100' 
                                : 'text-jungle-400 hover:text-jungle-600'}
                        `}
                    >
                        {level}
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <button 
                    onClick={openAdModal}
                    className="flex items-center gap-2 text-orange-700 hover:text-orange-900 transition-colors text-sm font-bold bg-orange-100 px-3 py-1 rounded-full border border-orange-300"
                >
                    <Megaphone className="w-4 h-4" />
                    <span>Intelligent Studios</span>
                </button>
                <button 
                    onClick={handleAskAI}
                    className="flex items-center gap-2 text-jungle-600 hover:text-jungle-800 transition-colors text-sm font-bold bg-jungle-50 px-3 py-1 rounded-full border border-jungle-200"
                >
                    <Bot className="w-4 h-4" />
                    <span>Ask Guide Snake</span>
                </button>
                <div className="flex items-center gap-2 bg-banana px-4 py-2 rounded-full shadow-cartoon-sm border-2 border-orange-400 transform hover:scale-105 transition-transform">
                    <Star className="w-5 h-5 text-white fill-current" />
                    <span className="font-cartoon text-jungle-900 font-bold">{xp} XP</span>
                </div>
            </div>
        </div>

        {/* Scrollable Lesson Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-32">
            <div className="max-w-4xl mx-auto">
                
                {/* Lesson Card */}
                <div className="bg-white rounded-3xl p-8 shadow-cartoon border-4 border-jungle-100 relative mb-8">
                    {/* Decorative tape */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-yellow-200/80 rotate-2"></div>
                    
                    <FormattedContent text={activeLesson.content} />
                    
                    {activeLesson.image && (
                      <div className="mt-6">
                        <img 
                          src={activeLesson.image} 
                          alt={activeLesson.imageAlt || activeLesson.title} 
                          className="w-full md:w-3/4 lg:w-2/3 mx-auto rounded-2xl border-4 border-jungle-100 shadow-cartoon"
                        />
                      </div>
                    )}

                    {aiTip && (
                        <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                            <h4 className="font-bold text-blue-800 text-sm flex items-center gap-2 mb-1">
                                <Bot className="w-4 h-4"/> Guide Snake says ({difficulty} mode):
                            </h4>
                            <p className="text-blue-700 text-sm italic">{aiTip}</p>
                        </div>
                    )}
                </div>

                {/* Interactive Section */}
                {activeLesson.quiz && (
                    <Quiz 
                        question={activeLesson.quiz.question}
                        options={activeLesson.quiz.options}
                        correctAnswer={activeLesson.quiz.correctAnswer}
                        onComplete={handleLessonComplete}
                    />
                )}

                {currentChallenge && (
                    <div className="animate-fade-in-up">
                        <div className="flex items-center gap-3 mb-4">
                             <div className="bg-orange-500 p-2 rounded-lg text-white shadow-sm rotate-3">
                                <span className="text-2xl">⚔️</span>
                             </div>
                             <div>
                                <h2 className="text-2xl font-cartoon text-jungle-900">Jungle Challenge</h2>
                                <p className="text-gray-600 font-body">{currentChallenge.description}</p>
                             </div>
                        </div>
                        
                        <CodePlayground 
                            // Key ensures component remounts when lesson or difficulty changes
                            key={`${activeLesson.id}-${difficulty}`} 
                            challengeKey={`${activeLesson.id}|${activeLesson.difficultyChallenges?.[difficulty] ? difficulty : 'base'}`}
                            initialCode={currentChallenge.starterCode}
                            task={currentChallenge.description}
                            expectedOutput={currentChallenge.expectedOutputDescription}
                            onSuccess={handleLessonComplete}
                            difficulty={difficulty}
                        />
                    </div>
                )}
            
            </div>
        </main>
      </div>
      {showAdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeAdModal}></div>
            <div className="relative bg-white rounded-3xl shadow-cartoon-lg border-4 border-orange-200 p-6 md:p-8 max-w-lg w-full space-y-4">
                <button 
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                    onClick={closeAdModal}
                    aria-label="Close Intelligent Studios promotion"
                >
                    <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-3">
                    <div className="bg-orange-500 text-white p-3 rounded-xl shadow-sm">
                        <Megaphone className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-cartoon text-jungle-900">Intelligent Studios Cube</h2>
                        <p className="text-gray-600 font-body">Online classes for sharp minds.</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    {["Chess", "Math", "Coding", "Speed Cube", "Python", "Web Dev"].map(item => (
                        <div key={item} className="bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 text-sm font-bold text-orange-700">
                            {item}
                        </div>
                    ))}
                </div>
                <p className="text-gray-700 font-body leading-relaxed">
                    Join live, playful sessions that blend logic, problem solving, and hands-on projects. Level up fast with focused drills and pro coaching.
                </p>
                <div className="flex flex-wrap gap-3">
                    <a 
                        href="https://wa.me/918002416363?text=Hi%20LearnFun!%20I%20would%20like%20to%20book%20a%20free%20demo%20class."
                        target="_blank"
                        rel="noopener"
                        className="bg-orange-500 hover:bg-orange-400 text-white font-cartoon px-4 py-2 rounded-full shadow-cartoon-hover"
                    >
                        Book a seat
                    </a>
                    <button 
                        onClick={closeAdModal}
                        className="border border-orange-300 text-orange-700 px-4 py-2 rounded-full font-bold"
                    >
                        Maybe later
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;
