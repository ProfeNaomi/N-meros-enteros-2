import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Theory } from './pages/Theory';
import { NumberLineGame } from './pages/interactive/NumberLineGame';
import { MultiplicationDivision } from './pages/interactive/MultiplicationDivision';
import { Exercises } from './pages/Exercises';
import { Menu } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('teoria-1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    if (currentPage.startsWith('teoria-')) {
      return <Theory sectionId={currentPage} />;
    }
    
    if (currentPage === 'app-suma-resta') {
      return <NumberLineGame />;
    }
    
    if (currentPage === 'app-multi-div') {
      return <MultiplicationDivision />;
    }
    
    if (currentPage === 'ejercicios') {
      return <Exercises />;
    }
    
    return <div>Página no encontrada</div>;
  };

  return (
    <div className="min-h-screen flex flex-col bg-sky-50 font-sans text-slate-800 overflow-hidden">
      {/* Header Navigation */}
      <header className="bg-white border-b-4 border-indigo-200 px-4 lg:px-8 py-4 flex justify-between items-center z-30 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 lg:w-12 lg:h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl lg:text-2xl shadow-lg shadow-indigo-100">Z</div>
          <h1 className="text-lg lg:text-2xl font-black text-indigo-900 tracking-tight">Aventura con Números Enteros</h1>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden lg:p-6 lg:gap-6">
        <Sidebar 
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-0">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
