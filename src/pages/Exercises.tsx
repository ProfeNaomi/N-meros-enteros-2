import React, { useState } from 'react';
import { exercises, Exercise } from '../data/exercises';
import { ChevronRight, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Exercises() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showSteps, setShowSteps] = useState(false);

  const exercise = exercises[currentIndex];
  const totalExercises = exercises.length;

  const handleNext = () => {
    if (currentIndex < totalExercises - 1) {
      setCurrentIndex(p => p + 1);
      resetState();
    }
  };

  const resetState = () => {
    setInputValue('');
    setIsEvaluating(false);
    setIsCorrect(null);
    setShowSteps(false);
  };

  const evaluateAnswer = (val: number | string) => {
    setIsEvaluating(true);
    const numVal = typeof val === 'string' ? parseFloat(val) : val;
    
    if (numVal === exercise.answer) {
      setIsCorrect(true);
      setShowSteps(false);
    } else {
      setIsCorrect(false);
      setShowSteps(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    evaluateAnswer(inputValue);
  };

  if (!exercise) return null;

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-indigo-900 mb-2 tracking-tight">
            Desafío Interactivo
          </h1>
          <p className="text-slate-600 font-medium">
            Ejercicio {currentIndex + 1} de {totalExercises}
          </p>
        </div>
        <div className="w-full sm:w-auto text-left sm:text-right">
          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{exercise.difficulty}</span>
          <div className="w-full sm:w-32 h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500" 
              style={{ width: `${((currentIndex + 1) / totalExercises) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden shadow-sm">
        <div className="p-8 sm:p-10 text-center border-b-2 border-slate-100 bg-slate-50">
          <div className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
            {exercise.question}
          </div>
        </div>

        <div className="p-8 sm:p-10">
          {!isEvaluating ? (
            <div className="space-y-6">
              <h3 className="text-center font-bold text-slate-500 uppercase tracking-widest mb-6">Tu Respuesta</h3>
              
              {exercise.type === 'multiple_choice' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {exercise.options?.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => evaluateAnswer(opt)}
                      className="p-4 rounded-2xl border-2 border-slate-200 font-black text-xl text-slate-700 hover:border-indigo-500 hover:bg-indigo-50 transition-all"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
                  <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ingresa tu resultado..."
                    className="w-full max-w-sm text-center text-2xl font-black text-slate-800 border-b-4 border-slate-200 focus:border-indigo-500 focus:outline-none bg-transparent p-2 transition-colors"
                    autoFocus
                  />
                  <button
                    type="submit"
                    disabled={inputValue.trim() === ''}
                    className="px-8 py-3 bg-indigo-500 text-white font-black rounded-xl hover:bg-indigo-600 disabled:opacity-50 transition-colors shadow-md shadow-indigo-200"
                  >
                    Comprobar
                  </button>
                </form>
              )}
            </div>
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center text-center space-y-6"
            >
              {isCorrect ? (
                <>
                  <CheckCircle className="w-20 h-20 text-emerald-500" />
                  <div>
                    <h2 className="text-2xl font-black text-emerald-600 mb-2">¡Excelente!</h2>
                    <p className="text-slate-600 font-medium">Respuesta correcta.</p>
                  </div>
                  {currentIndex < totalExercises - 1 ? (
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-8 py-3 bg-emerald-500 text-white font-black rounded-xl hover:bg-emerald-600 transition-colors shadow-md shadow-emerald-200"
                    >
                      Siguiente Ejercicio <ChevronRight className="w-5 h-5" />
                    </button>
                  ) : (
                    <div className="px-6 py-4 bg-emerald-50 rounded-2xl border-2 border-emerald-200">
                      <p className="font-bold text-emerald-800">¡Felicidades! Has completado los 100 desafíos.</p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <XCircle className="w-20 h-20 text-rose-500" />
                  <div>
                    <h2 className="text-2xl font-black text-rose-600 mb-2">Ups, algo falló</h2>
                    <p className="text-slate-600 font-medium">Revisa el desarrollo para entender el error.</p>
                  </div>
                  <button
                    onClick={resetState}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    <RefreshCw className="w-5 h-5" /> Intentar de nuevo
                  </button>
                </>
              )}
            </motion.div>
          )}
        </div>

        <AnimatePresence>
          {showSteps && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t-2 border-slate-100 bg-slate-50"
            >
              <div className="p-8 sm:p-10 space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <AlertCircle className="w-5 h-5 text-indigo-500" />
                  <h4 className="font-black text-slate-800 uppercase tracking-widest">Desarrollo Paso a Paso</h4>
                </div>
                {exercise.steps.map((step, idx) => {
                  const isLast = idx === exercise.steps.length - 1;
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="shrink-0 mt-1">
                        {isLast ? (
                          <CheckCircle className="w-6 h-6 text-emerald-500" />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-white border-2 border-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold">
                            {idx + 1}
                          </div>
                        )}
                      </div>
                      <div className={`font-medium pt-0.5 ${isLast ? 'text-emerald-700 font-bold text-lg' : 'text-slate-600'}`}>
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
    </div>
  );
}
