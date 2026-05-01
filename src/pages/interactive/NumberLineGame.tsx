import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';

export function NumberLineGame() {
  const [num1, setNum1] = useState<number>(7);
  const [operator, setOperator] = useState<'+' | '-'>('-');
  const [num2, setNum2] = useState<number>(-7);
  
  const [step, setStep] = useState<number>(0);
  // steps:
  // 0: input mode
  // 1: show point 1 (face right)
  // 2: face operator direction
  // 3: walk to result

  const calculateBounds = () => {
    let min = Math.min(0, num1, num1 + (operator === '+' ? num2 : -num2)) - 2;
    let max = Math.max(0, num1, num1 + (operator === '+' ? num2 : -num2)) + 2;
    
    // Ensure minimum display range
    if (max - min < 20) {
      const diff = 20 - (max - min);
      min -= Math.floor(diff / 2);
      max += Math.ceil(diff / 2);
    }
    
    return { min, max };
  };

  const bounds = calculateBounds();
  const range = bounds.max - bounds.min;
  
  const mapValueToPercentage = (val: number) => {
    return ((val - bounds.min) / range) * 100;
  };

  const finalResult = operator === '+' ? num1 + num2 : num1 - num2;
  const isSecondStepAvanzar = operator === '+' ? num2 >= 0 : num2 < 0; 
  const distance = Math.abs(num2);

  const startAnimation = () => {
    setStep(1);
    setTimeout(() => {
      setStep(2);
      setTimeout(() => {
        setStep(3);
      }, 1500);
    }, 1500);
  };

  const reset = () => {
    setStep(0);
  };

  const ticks = [];
  for (let i = bounds.min; i <= bounds.max; i++) {
    ticks.push(i);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border-2 border-slate-200 flex flex-col h-full lg:min-h-[500px]">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-black text-indigo-900 tracking-tight">Suma y Resta en la Recta</h2>
            <p className="text-slate-500 text-sm font-medium">¿Qué pasa cuando restamos un negativo?</p>
          </div>
          {step === 3 && (
            <div className="bg-indigo-600 text-white px-6 py-2 rounded-2xl font-black text-2xl shadow-lg transform shrink-0">
              {num1} {operator} {num2 < 0 ? `(${num2})` : num2} = {finalResult}
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap items-center gap-4 mb-12 bg-slate-50 border border-slate-100 p-6 rounded-3xl">
          <div className="flex flex-col items-center">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Primer Número</label>
            <input 
              type="number" 
              value={num1}
              onChange={(e) => setNum1(parseInt(e.target.value) || 0)}
              disabled={step > 0}
              className="w-24 text-center text-xl font-bold bg-white border-2 border-slate-200 rounded-2xl py-2 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none disabled:opacity-50"
            />
          </div>
          
          <div className="flex flex-col items-center">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Operación</label>
            <select 
              value={operator}
              onChange={(e) => setOperator(e.target.value as '+' | '-')}
              disabled={step > 0}
              className="w-20 text-center text-xl font-black text-indigo-600 bg-white border-2 border-slate-200 rounded-2xl py-2 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none disabled:opacity-50 appearance-none"
            >
              <option value="+">+</option>
              <option value="-">-</option>
            </select>
          </div>

          <div className="flex flex-col items-center">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Segundo Número</label>
            <input 
              type="number" 
              value={num2}
              onChange={(e) => setNum2(parseInt(e.target.value) || 0)}
              disabled={step > 0}
              className="w-24 text-center text-xl font-bold bg-white border-2 border-slate-200 rounded-2xl py-2 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none disabled:opacity-50"
            />
          </div>

          <div className="flex items-end mt-4 sm:mt-0 sm:ml-auto h-[60px]">
            {step === 0 ? (
              <button 
                onClick={startAnimation}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-emerald-500/30 flex items-center gap-2 transition-all"
              >
                <Play className="w-5 h-5 fill-current" /> Animar
              </button>
            ) : (
              <button 
                onClick={reset}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all"
              >
                <RotateCcw className="w-5 h-5" /> Regresar
              </button>
            )}
          </div>
        </div>

        {/* Narrative Box */}
        <div className="mb-8 min-h-[100px] bg-indigo-50 border-2 border-indigo-100 rounded-2xl p-4 flex items-center justify-center text-center">
          {step === 0 && (
            <p className="text-indigo-800 font-bold text-lg">
              Configura tu operación y presiona "Animar".
            </p>
          )}
          {step === 1 && (
            <p className="text-indigo-800 font-bold text-lg">
              Comenzamos ubicándonos en el <span className="bg-emerald-100 px-2 rounded-md border border-emerald-200">{num1}</span> y <span className="underline decoration-2 decoration-indigo-300">miramos hacia los positivos</span> (derecha).
            </p>
          )}
          {step === 2 && (
            <p className="text-indigo-800 font-bold text-lg">
              La operación es una <strong className="bg-indigo-200 px-2 py-0.5 rounded text-indigo-900">{operator === '+' ? 'suma (+)' : 'resta (-)'}</strong>, así que nos volteamos para mirar hacia los <span className="underline decoration-2 decoration-indigo-400">{operator === '+' ? 'positivos (derecha)' : 'negativos (izquierda)'}</span>.
            </p>
          )}
          {step === 3 && (
            <p className="text-indigo-800 font-medium text-lg leading-snug">
              El desplazamiento final es hacia la {finalResult >= num1 ? 'derecha' : 'izquierda'}. Por lo tanto, el movimiento físico es <span className={`font-black italic px-2 py-0.5 rounded ${finalResult >= num1 ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>{finalResult >= num1 ? 'Avanzar' : 'Retroceder'}</span> {Math.abs(finalResult - num1)} pasos.<br/>
              ¡Llegamos al <span className="font-black text-xl text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded ml-1">{finalResult}</span>!
            </p>
          )}
        </div>

        {/* Interactive Number Line Canvas */}
        <div className="relative w-full h-48 select-none mt-8">
          {/* Base Line */}
          <div className="absolute top-1/2 left-0 w-full h-2 bg-slate-200 -translate-y-1/2 rounded-full" />
          
          {/* Ticks and Numbers */}
          {ticks.map((tick) => {
            const isZero = tick === 0;
            const isFirst = tick === num1 && step >= 1;
            const isFinal = tick === finalResult && step >= 3;
            const leftPerc = mapValueToPercentage(tick);
            return (
              <div 
                key={tick} 
                className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
                style={{ left: `${leftPerc}%`, transform: `translate(-50%, -50%)` }}
              >
                <div className={`w-0.5 ${isZero ? 'h-8 bg-slate-400' : 'h-4 bg-slate-300'}`} />
                <span className={`mt-6 text-sm font-bold ${
                    isFinal ? 'text-emerald-600 text-base' :
                    isFirst ? 'text-indigo-600' :
                    isZero ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                  {tick}
                </span>
              </div>
            );
          })}

          {/* Animations */}
          
          {/* Character */}
          {step >= 1 && (
            <motion.div
              initial={{ scale: 0, opacity: 0, x: "-50%", y: "-100%" }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                left: `${mapValueToPercentage(step >= 3 ? finalResult : num1)}%`,
                scaleX: step >= 3 ? (finalResult >= num1 ? 1 : -1) : (step >= 2 ? (operator === '+' ? 1 : -1) : 1),
                x: "-50%",
                y: "-100%"
              }}
              transition={{ 
                left: { duration: 1.5, ease: "easeInOut" },
                scaleX: { duration: 0.5, ease: "easeInOut" },
                scale: { duration: 0.3 }
              }}
              className="absolute top-1/2 flex items-center justify-center text-4xl z-30"
              style={{ transformOrigin: 'center bottom' }}
            >
              🚶
            </motion.div>
          )}

          {/* Path Arrow */}
          {step >= 3 && num2 !== 0 && (
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(Math.abs(finalResult - num1) / range) * 100}%` }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className={`absolute top-1/2 h-2 rounded-full ${num2 >= 0 ? 'bg-emerald-400' : 'bg-rose-400'} z-20 opacity-60`}
              style={{ 
                left: `${mapValueToPercentage(finalResult > num1 ? num1 : finalResult)}%`,
                transformOrigin: finalResult > num1 ? 'left' : 'right',
                top: `calc(50% + 16px)`,
              }}
            >
              <div className={`absolute top-1/2 w-4 h-4 border-t-4 border-r-4 ${num2 >= 0 ? 'border-emerald-400' : 'border-rose-400'} -translate-y-1/2 ${finalResult > num1 ? 'right-0 rotate-45' : 'left-0 -rotate-[135deg]'}`} 
                   style={{ transformOrigin: 'center' }}
              />
            </motion.div>
          )}

          {/* Final Result dot */}
          {step >= 3 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute top-1/2 w-6 h-6 bg-emerald-500 rounded-full z-10 shadow-lg shadow-emerald-200 ring-4 ring-white"
              style={{ left: `${mapValueToPercentage(finalResult)}%`, transform: `translate(-50%, -50%)` }}
            />
          )}

        </div>

      </div>
    </div>
  );
}
