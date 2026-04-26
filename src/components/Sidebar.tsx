import React from 'react';
import { BookOpen, Calculator, Route } from 'lucide-react';
import { cn } from '../lib/utils';
import { theorySections } from '../data/content';

interface SidebarProps {
  currentPage: string;
  onNavigate: (pageId: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ currentPage, onNavigate, isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar container */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 lg:w-80 bg-sky-50 lg:bg-transparent transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static flex flex-col pt-16 lg:pt-0 shrink-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="bg-white p-5 lg:rounded-3xl lg:border-2 lg:border-slate-200 lg:shadow-sm flex-1 flex flex-col overflow-hidden h-full">
          <h2 className="font-black text-slate-500 uppercase text-xs tracking-widest mb-4">Contenidos</h2>

          <div className="flex-1 overflow-y-auto pr-2 pb-4 space-y-8">
            <div className="space-y-2">
              {theorySections.map((section, idx) => {
                const isActive = currentPage === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      onNavigate(section.id);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full text-left flex items-center gap-3 p-3 rounded-2xl font-bold transition-all",
                      isActive
                        ? "bg-indigo-50 text-indigo-700 border-l-4 border-indigo-500"
                        : "text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    <span className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0",
                      isActive ? "bg-indigo-500 text-white" : "bg-slate-200 text-slate-500"
                    )}>
                      {idx + 1}
                    </span>
                    <span className="truncate">{section.title.replace(/^\d+\.\s*/, '')}</span>
                  </button>
              )})}
            </div>

            <div>
              <h3 className="font-black text-slate-500 uppercase text-xs tracking-widest mb-4">Laboratorios</h3>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    onNavigate('app-suma-resta');
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full text-left flex items-center gap-3 p-3 rounded-2xl font-bold transition-all",
                    currentPage === 'app-suma-resta'
                      ? "bg-rose-50 text-rose-700 border-l-4 border-rose-500"
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <span className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center shrink-0",
                      currentPage === 'app-suma-resta' ? "bg-rose-500 text-white" : "bg-slate-200 text-slate-500"
                    )}>
                    <Route className="w-3 h-3" />
                  </span>
                  <span className="truncate">Suma y Resta en la Recta</span>
                </button>
                <button
                  onClick={() => {
                    onNavigate('app-multi-div');
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full text-left flex items-center gap-3 p-3 rounded-2xl font-bold transition-all",
                    currentPage === 'app-multi-div'
                      ? "bg-sky-100 text-sky-800 border-l-4 border-sky-500"
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <span className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center shrink-0",
                      currentPage === 'app-multi-div' ? "bg-sky-500 text-white" : "bg-slate-200 text-slate-500"
                    )}>
                    <Calculator className="w-3 h-3" />
                  </span>
                  <span className="truncate">Regla de Signos (Mult/Div)</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-black text-slate-500 uppercase text-xs tracking-widest mb-4">Práctica</h3>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    onNavigate('ejercicios');
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full text-left flex items-center gap-3 p-3 rounded-2xl font-bold transition-all",
                    currentPage === 'ejercicios'
                      ? "bg-emerald-100 text-emerald-800 border-l-4 border-emerald-500"
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <span className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center shrink-0",
                      currentPage === 'ejercicios' ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"
                    )}>
                    <BookOpen className="w-3 h-3" />
                  </span>
                  <span className="truncate">100 Ejercicios Paso a Paso</span>
                </button>
              </div>
            </div>

            {/* Ley de Signos Reference widget */}
            <div className="bg-amber-100 p-5 rounded-3xl border-2 border-amber-200 mt-6">
              <h3 className="font-black text-amber-800 text-sm mb-3 flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM5.884 6.68a1 1 0 10-1.404-1.424l-.707.707a1 1 0 101.414 1.414l.707-.707zm9.9 0l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm-9.9 7.896l-.707.707a1 1 0 001.414 1.414l.707-.707a1 1 0 10-1.414-1.414zm9.9 0l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zM9 11a1 1 0 102 0v6a1 1 0 10-2 0v-6z"></path></svg>
                RECUERDA:
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-amber-900">
                <div className="bg-white/50 p-2 rounded-lg text-center">(+)×(+) = +</div>
                <div className="bg-white/50 p-2 rounded-lg text-center">(−)×(−) = +</div>
                <div className="bg-white/50 p-2 rounded-lg text-center">(+)×(−) = −</div>
                <div className="bg-white/50 p-2 rounded-lg text-center">(−)×(+) = −</div>
              </div>
            </div>

          </div>
        </div>
      </aside>
    </>
  );
}
