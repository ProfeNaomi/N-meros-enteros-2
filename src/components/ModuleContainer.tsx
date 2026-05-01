import React, { useState } from 'react';
import { ArrowLeft, Star, AlertCircle } from 'lucide-react';
import { completeModule } from '../lib/progress';
import { modulesData } from '../data/modules';

interface ModuleContainerProps {
  moduleId: number;
  onBack: () => void;
  children: (props: { onComplete: () => void; onError: (hint: string) => void }) => React.ReactNode;
}

export function ModuleContainer({ moduleId, onBack, children }: ModuleContainerProps) {
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [currentHint, setCurrentHint] = useState<string | null>(null);
  
  const moduleDef = modulesData.find(m => m.id === moduleId);

  const handleComplete = () => {
    setCurrentHint(null);
    setShowLevelUp(true);
    completeModule(moduleId);
    // Hide animation and go back after delay
    setTimeout(() => {
      setShowLevelUp(false);
      onBack();
    }, 3000);
  };

  const handleError = (hint: string) => {
    setCurrentHint(hint);
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-sky-50">
      {/* Level Up Overlay */}
      {showLevelUp && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-indigo-900/90 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="text-center p-8 bg-white rounded-3xl shadow-2xl transform animate-bounce">
            <Star className="w-24 h-24 text-yellow-400 mx-auto mb-4 drop-shadow-lg" fill="currentColor" />
            <h2 className="text-4xl font-black text-indigo-900 mb-2">¡Nivel Completado!</h2>
            <p className="text-lg text-slate-600">Has superado el Módulo {moduleId}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b-4 border-indigo-200 px-4 py-4 flex items-center shrink-0 sticky top-0 z-40">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold px-3 py-2 rounded-xl hover:bg-indigo-50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al Mapa
        </button>
        <div className="ml-auto text-indigo-900 font-bold hidden sm:block">
          Módulo {moduleId}: {moduleDef?.title}
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto p-4 lg:p-8 max-w-5xl w-full mx-auto">
        {/* Hint Toast */}
        {currentHint && (
          <div className="mb-6 bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl flex gap-3 items-start animate-in slide-in-from-top-2">
            <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <h4 className="font-bold text-amber-800">Piensa un momento...</h4>
              <p className="text-amber-700">{currentHint}</p>
            </div>
          </div>
        )}

        {/* The Actual Module Content */}
        <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100 p-6 lg:p-10 border-2 border-indigo-50">
          {children({ onComplete: handleComplete, onError: handleError })}
        </div>
      </main>
    </div>
  );
}
