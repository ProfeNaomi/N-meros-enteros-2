import React, { useState } from 'react';
import { Dashboard } from './pages/Dashboard';
import { ModuleContainer } from './components/ModuleContainer';
import { Module1_2 } from './components/modules/Module1_2';
import { Module3 } from './components/modules/Module3';
import { Module4 } from './components/modules/Module4';
import { Module5 } from './components/modules/Module5';
import { Module6 } from './components/modules/Module6';
import { Module7 } from './components/modules/Module7';
import { Module8 } from './components/modules/Module8';
import { Module9 } from './components/modules/Module9';
import { Module10 } from './components/modules/Module10';
import { Module11 } from './components/modules/Module11';
import { Module12 } from './components/modules/Module12';
import { Module13 } from './components/modules/Module13';
import { Module14 } from './components/modules/Module14';
import { Module15 } from './components/modules/Module15';

export default function App() {
  const [activeModuleId, setActiveModuleId] = useState<number | null>(null);

  const renderModuleContent = (moduleId: number) => {
    return (props: { onComplete: () => void; onError: (hint: string) => void }) => {
      switch (moduleId) {
        case 1:
        case 2:
          return <Module1_2 {...props} />;
        case 3:
          return <Module3 {...props} />;
        case 4:
          return <Module4 {...props} />;
        case 5:
          return <Module5 {...props} />;
        case 6:
          return <Module6 {...props} />;
        case 7:
          return <Module7 {...props} />;
        case 8:
          return <Module8 {...props} />;
        case 9:
          return <Module9 {...props} />;
        case 10:
          return <Module10 {...props} />;
        case 11:
          return <Module11 {...props} />;
        case 12:
          return <Module12 {...props} />;
        case 13:
          return <Module13 {...props} />;
        case 14:
          return <Module14 {...props} />;
        case 15:
          return <Module15 {...props} />;
        // Temporarily fallback for other modules
        default:
          return (
            <div className="text-center p-12">
              <h2 className="text-2xl font-bold text-slate-700 mb-4">Módulo {moduleId} en construcción</h2>
              <p className="text-slate-500 mb-8">Pronto añadiremos más contenido interactivo aquí.</p>
              <button 
                onClick={props.onComplete}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all"
              >
                Completar Módulo (Temporal)
              </button>
            </div>
          );
      }
    };
  };

  return (
    <div className="min-h-screen bg-sky-50 font-sans text-slate-800">
      {activeModuleId === null ? (
        <Dashboard onSelectModule={setActiveModuleId} />
      ) : (
        <ModuleContainer 
          moduleId={activeModuleId} 
          onBack={() => setActiveModuleId(null)}
        >
          {renderModuleContent(activeModuleId)}
        </ModuleContainer>
      )}
    </div>
  );
}
