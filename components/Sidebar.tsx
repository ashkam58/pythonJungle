import React, { useState } from 'react';
import { Module, Lesson } from '../types';
import { ChevronDown, ChevronRight, CheckCircle, Lock, Play } from 'lucide-react';

interface SidebarProps {
  curriculum: Module[];
  activeLessonId: string;
  completedLessons: string[];
  onSelectLesson: (lesson: Lesson) => void;
  mobileOpen: boolean;
  closeMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  curriculum, 
  activeLessonId, 
  completedLessons, 
  onSelectLesson,
  mobileOpen,
  closeMobile
}) => {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set([curriculum[0].id]));

  const toggleModule = (id: string) => {
    const newSet = new Set(expandedModules);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setExpandedModules(newSet);
  };

  return (
    <div className={`
      fixed inset-y-0 left-0 z-40 w-72 bg-jungle-900 text-white transform transition-transform duration-300 ease-in-out shadow-2xl border-r-4 border-jungle-700
      ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:h-screen overflow-y-auto
    `}>
      <div className="p-6 border-b-4 border-jungle-800 bg-jungle-900 sticky top-0 z-10">
        <h1 className="text-2xl font-cartoon text-banana drop-shadow-md flex items-center gap-2">
          <span>🌴</span> Jungle Code
        </h1>
        <p className="text-jungle-300 text-xs font-bold mt-1 tracking-widest uppercase">Python Explorer Map</p>
      </div>

      <div className="p-4 space-y-4 pb-20">
        {curriculum.map((module) => (
          <div key={module.id} className="bg-jungle-800 rounded-xl overflow-hidden border-2 border-jungle-700 shadow-cartoon-sm">
            <button
              onClick={() => toggleModule(module.id)}
              className="w-full flex items-center justify-between p-3 bg-jungle-800 hover:bg-jungle-700 transition-colors"
            >
              <span className="font-bold text-sm tracking-wide text-jungle-100">{module.title}</span>
              {expandedModules.has(module.id) ? 
                <ChevronDown className="w-4 h-4 text-jungle-300" /> : 
                <ChevronRight className="w-4 h-4 text-jungle-300" />
              }
            </button>
            
            {expandedModules.has(module.id) && (
              <div className="bg-jungle-900/50 p-2 space-y-1">
                {module.lessons.map((lesson) => {
                  const isActive = activeLessonId === lesson.id;
                  const isCompleted = completedLessons.includes(lesson.id);
                  // Simple lock logic: Logic could be more complex, but for now allow free navigation
                  const isLocked = false; 

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        onSelectLesson(lesson);
                        closeMobile();
                      }}
                      disabled={isLocked}
                      className={`
                        w-full flex items-center gap-3 p-2 rounded-lg text-left transition-all duration-200
                        ${isActive 
                          ? 'bg-banana text-jungle-900 font-bold shadow-cartoon-hover translate-x-1' 
                          : 'text-jungle-100 hover:bg-jungle-800 hover:text-white'}
                        ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}
                      `}
                    >
                      {isCompleted ? (
                        <CheckCircle className={`w-4 h-4 ${isActive ? 'text-jungle-900' : 'text-jungle-500'}`} />
                      ) : isLocked ? (
                        <Lock className="w-4 h-4 text-gray-500" />
                      ) : (
                        <div className={`w-4 h-4 rounded-full border-2 ${isActive ? 'border-jungle-900 bg-white' : 'border-jungle-300'} flex items-center justify-center`}>
                           {isActive && <div className="w-2 h-2 rounded-full bg-jungle-900" />}
                        </div>
                      )}
                      
                      <span className="text-sm truncate font-body">{lesson.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
