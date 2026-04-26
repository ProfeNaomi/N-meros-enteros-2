import React, { useState } from 'react';
import { exercises, Exercise } from '../data/exercises';
import { ChevronDown, ChevronUp, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Exercises() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(exercises.length / itemsPerPage);
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentExercises = exercises.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-sm mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-900 mb-2 tracking-tight">
          100 Desafíos de Números Enteros
        </h1>
        <p className="text-slate-600 font-medium">
          Pon a prueba tus conocimientos. Los ejercicios van aumentando su dificultad nivel tras nivel. ¡Intenta resolverlos por tu cuenta y luego revisa el desarrollo paso a paso!
        </p>
      </div>

      <div className="space-y-6">
        {currentExercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-8 bg-white p-4 rounded-2xl border-2 border-slate-200">
        <button 
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 font-bold rounded-xl disabled:opacity-50 hover:bg-indigo-100 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" /> Anterior
        </button>
        <span className="font-bold text-slate-500">
          Página {currentPage} de {totalPages}
        </span>
        <button 
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 font-bold rounded-xl disabled:opacity-50 hover:bg-indigo-100 transition-colors"
        >
          Siguiente <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-sm hover:border-indigo-300 transition-colors">
      <div className="p-5 sm:p-6 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
            Ejercicio #{exercise.id} • {exercise.difficulty}
          </div>
          <div className="text-2xl font-black text-slate-800 tracking-tight">
            {exercise.question}
          </div>
        </div>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
            isOpen 
              ? 'bg-indigo-100 text-indigo-800' 
              : 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-md shadow-indigo-200'
          }`}
        >
          {isOpen ? 'Ocultar Desarrollo' : 'Ver Desarrollo'}
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t-2 border-slate-100"
          >
            <div className="p-5 sm:p-6 bg-white space-y-4">
              <h4 className="font-black text-slate-400 text-sm uppercase tracking-widest mb-4">Desarrollo Paso a Paso</h4>
              {exercise.steps.map((step, idx) => {
                const isLast = idx === exercise.steps.length - 1;
                return (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="shrink-0 mt-1">
                      {isLast ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                          {idx + 1}
                        </div>
                      )}
                    </div>
                    <div className={`font-medium ${isLast ? 'text-emerald-700 font-bold text-lg' : 'text-slate-600'}`}>
                      {step}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
