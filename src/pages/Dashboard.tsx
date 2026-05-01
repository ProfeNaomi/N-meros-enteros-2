import React, { useEffect, useState } from 'react';
import { modulesData } from '../data/modules';
import { getProgress, ProgressData } from '../lib/progress';
import { Lock, CheckCircle2, Play } from 'lucide-react';

interface DashboardProps {
  onSelectModule: (moduleId: number) => void;
}

export function Dashboard({ onSelectModule }: DashboardProps) {
  const [progress, setProgress] = useState<ProgressData>({ unlockedModules: [1], completedModules: [] });

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6 lg:p-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-black text-indigo-900 mb-4 tracking-tight">
          Quiz Quest: La Aventura de los Números
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Comienza tu viaje desde el origen de los números naturales hasta dominar los misterios de los números enteros.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modulesData.map((module) => {
          const isUnlocked = progress.unlockedModules.includes(module.id);
          const isCompleted = progress.completedModules.includes(module.id);
          const isNext = isUnlocked && !isCompleted && !progress.unlockedModules.includes(module.id + 1); // rough estimate

          return (
            <div 
              key={module.id}
              onClick={() => isUnlocked && onSelectModule(module.id)}
              className={`
                relative p-6 rounded-2xl border-4 transition-all duration-300
                ${isUnlocked 
                  ? 'cursor-pointer hover:scale-[1.02] bg-white shadow-xl hover:shadow-indigo-200' 
                  : 'opacity-60 bg-slate-100 border-slate-200 cursor-not-allowed'}
                ${isCompleted ? 'border-green-400' : isUnlocked ? 'border-indigo-400' : ''}
                ${isNext ? 'ring-4 ring-indigo-200 ring-offset-2' : ''}
              `}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-2xl border-2 border-indigo-100 shadow-sm">
                  {module.icon}
                </div>
                <div>
                  {isCompleted ? (
                    <CheckCircle2 className="w-8 h-8 text-green-500 drop-shadow-sm" />
                  ) : !isUnlocked ? (
                    <Lock className="w-6 h-6 text-slate-400" />
                  ) : (
                    <Play className="w-6 h-6 text-indigo-500 drop-shadow-sm" />
                  )}
                </div>
              </div>

              <div className="mb-2 text-sm font-bold text-indigo-500 uppercase tracking-wider">
                Módulo {module.id}
              </div>
              <h3 className={`text-xl font-bold mb-2 ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}>
                {module.title}
              </h3>
              <p className={`text-sm ${isUnlocked ? 'text-slate-600' : 'text-slate-400'}`}>
                {module.description}
              </p>

              {/* Connecting line visual hint (only shows on desktop, just a decorative touch) */}
              {module.id < 15 && (
                <div className="hidden lg:block absolute -right-6 top-1/2 w-6 h-1 bg-slate-200 -z-10" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
