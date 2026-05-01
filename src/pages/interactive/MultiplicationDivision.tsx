import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export function MultiplicationDivision() {
  const [num1, setNum1] = useState<number>(7);
  const [operator, setOperator] = useState<'*' | '/'>('*');
  const [num2, setNum2] = useState<number>(-8);

  const [step, setStep] = useState<number>(0);
  // steps:
  // 0: input
  // 1: separation of numbers and signs
  // 2: numbers result
  // 3: signs result
  // 4: final combined result

  const sign1 = num1 >= 0 ? '+' : '-';
  const sign2 = num2 >= 0 ? '+' : '-';
  const val1 = Math.abs(num1);
  const val2 = Math.abs(num2);

  const calculateFinal = () => {
    if (operator === '*') return num1 * num2;
    if (num2 === 0) return 'Indefinido';
    const res = num1 / num2;
    return Number.isInteger(res) ? res : Number(res.toFixed(5));
  };
  
  const finalResult = calculateFinal();
  
  const rawValResult = val2 !== 0 ? val1 / val2 : 'Indefinido';
  const valResult = operator === '*' ? val1 * val2 : (typeof rawValResult === 'number' && !Number.isInteger(rawValResult) ? Number(rawValResult.toFixed(5)) : rawValResult);
  const signResult = (num1 >= 0 && num2 >= 0) || (num1 < 0 && num2 < 0) ? '+' : '-';

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };
  const reset = () => {
    setStep(0);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border-2 border-slate-200 flex flex-col h-full lg:min-h-[500px]">
        <h2 className="text-2xl font-black text-indigo-900 mb-6 tracking-tight">Multiplicación y División Inteligente</h2>
        <p className="text-slate-600 font-medium mb-8 max-w-2xl">
          Para estas operaciones, separamos mentalmente el problema en dos partes: primero operamos los números como si fueran positivos, y luego multiplicamos sus signos recordando la regla.
        </p>

        {/* Input area */}
        <div className="flex flex-wrap items-center gap-4 mb-12 bg-slate-50 border border-slate-100 p-6 rounded-3xl">
          <input 
            type="number" 
            value={num1}
            onChange={(e) => setNum1(parseInt(e.target.value) || 0)}
            disabled={step > 0}
            className="w-24 text-center text-xl font-bold bg-white border-2 border-slate-200 rounded-2xl py-2 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none disabled:opacity-50"
          />
          
          <select 
            value={operator}
            onChange={(e) => setOperator(e.target.value as '*' | '/')}
            disabled={step > 0}
            className="text-center text-xl font-black text-indigo-600 bg-white border-2 border-slate-200 rounded-2xl py-2 px-4 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none disabled:opacity-50 appearance-none"
          >
            <option value="*">Multiplicar (×)</option>
            <option value="/">Dividir (÷)</option>
          </select>

          <input 
            type="number" 
            value={num2}
            onChange={(e) => setNum2(parseInt(e.target.value) || 0)}
            disabled={step > 0}
            className="w-24 text-center text-xl font-bold bg-white border-2 border-slate-200 rounded-2xl py-2 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none disabled:opacity-50"
          />

          <div className="ml-auto flex gap-3 h-[50px] items-center">
             {step === 0 ? (
                <button 
                  onClick={nextStep}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black shadow-lg shadow-indigo-500/30 transition-all"
                >
                  Paso a Paso
                </button>
             ) : (
                <button 
                  onClick={reset}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-2xl font-bold transition-all flex items-center gap-2"
                >
                  Reiniciar
                </button>
             )}
          </div>
        </div>

        {/* Animation Flow */}
        <div className="flex flex-col gap-8 flex-1 min-h-[300px]">
          <AnimatePresence>
            {step >= 1 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {/* Numbers Route */}
                <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-6 relative flex flex-col items-center">
                  <span className="absolute -top-3 left-6 bg-sky-500 text-white text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">1. Números</span>
                  <div className="flex items-center justify-center gap-4 text-3xl font-black text-sky-900 mt-4">
                    <span className="bg-white border-2 border-sky-100 px-4 py-2 rounded-2xl shadow-sm">{val1}</span>
                    <span className="text-sky-400">{operator === '*' ? '×' : '÷'}</span>
                    <span className="bg-white border-2 border-sky-100 px-4 py-2 rounded-2xl shadow-sm">{val2}</span>
                  </div>

                  {step >= 2 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 flex flex-col items-center w-full"
                    >
                      <ChevronRight className="w-6 h-6 text-sky-300 rotate-90 mb-2" />
                      <div className="bg-white text-sky-700 font-black text-4xl px-8 py-4 rounded-2xl border-2 border-sky-200 w-full text-center shadow-sm">
                        {valResult}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Signs Route */}
                <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 relative flex flex-col items-center">
                  <span className="absolute -top-3 left-6 bg-rose-500 text-white text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">2. Signos</span>
                  <div className="flex items-center justify-center gap-4 text-3xl font-black mt-4">
                    <span className={`px-4 py-2 rounded-2xl border-2 ${sign1 === '+' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-rose-100 text-rose-700 border-rose-200'}`}>
                      {sign1}
                    </span>
                    <span className="text-rose-400">×</span>
                    <span className={`px-4 py-2 rounded-2xl border-2 ${sign2 === '+' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-rose-100 text-rose-700 border-rose-200'}`}>
                      {sign2}
                    </span>
                  </div>

                  {step >= 3 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 flex flex-col items-center w-full"
                    >
                      <ChevronRight className="w-6 h-6 text-rose-300 rotate-90 mb-2" />
                      <div className={`font-black text-4xl px-8 py-4 rounded-2xl border-2 w-full text-center shadow-sm ${signResult === '+' ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-rose-500 text-white border-rose-600'}`}>
                        {signResult}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Final Assembly */}
          <AnimatePresence>
            {step >= 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 pt-8 border-t-4 border-slate-100 flex flex-col items-center"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className={`font-black text-5xl px-6 py-4 rounded-2xl shadow-lg border-2 ${signResult === '+' ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-rose-500 border-rose-600 text-white'}`}>
                     {signResult}
                  </div>
                  <div className="font-black text-5xl px-8 py-4 rounded-2xl shadow-lg bg-sky-500 border-2 border-sky-600 text-white">
                     {valResult}
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3 text-2xl font-black text-indigo-900 bg-indigo-50 border-2 border-indigo-200 px-8 py-4 rounded-3xl shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                  Resultado final: <span className="text-3xl ml-2">{finalResult}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Next step button continuous */}
        {step > 0 && step < 4 && (
          <div className="flex justify-center mt-8">
            <button 
              onClick={nextStep}
              className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-4 rounded-2xl font-black transition-all text-lg flex items-center gap-2 shadow-lg shadow-slate-800/20"
            >
              Siguiente paso <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
