import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module10({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    if (num === -15) {
      onComplete();
    } else {
      if (num === 15) {
        onError('¡Casi! Estás multiplicando un número positivo por uno negativo. Recuerda la regla de los signos: "El amigo de mi enemigo es mi enemigo".');
      } else {
        onError('Multiplica primero los números (3 x 5) y luego aplica la regla de los signos (+ x -).');
      }
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Multiplicando Enteros</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              ¿Qué pasa cuando multiplicas números negativos? ¡Es hora de conocer la famosa <strong>Regla de los Signos</strong>!
            </p>
            <p>
              Una forma fácil de recordarla es pensar en amigos (+) y enemigos (-):
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 my-6 font-medium">
              <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-xl flex items-center gap-3">
                <span className="text-2xl bg-emerald-200 text-emerald-800 w-10 h-10 flex items-center justify-center rounded-full">+</span>
                <span className="text-2xl">x</span>
                <span className="text-2xl bg-emerald-200 text-emerald-800 w-10 h-10 flex items-center justify-center rounded-full">+</span>
                <span className="text-2xl">=</span>
                <span className="text-2xl bg-emerald-500 text-white w-10 h-10 flex items-center justify-center rounded-full">+</span>
                <p className="ml-2 text-sm">El amigo de mi amigo es mi amigo.</p>
              </div>

              <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-xl flex items-center gap-3">
                <span className="text-2xl bg-red-200 text-red-800 w-10 h-10 flex items-center justify-center rounded-full">-</span>
                <span className="text-2xl">x</span>
                <span className="text-2xl bg-red-200 text-red-800 w-10 h-10 flex items-center justify-center rounded-full">-</span>
                <span className="text-2xl">=</span>
                <span className="text-2xl bg-emerald-500 text-white w-10 h-10 flex items-center justify-center rounded-full">+</span>
                <p className="ml-2 text-sm">El enemigo de mi enemigo es mi amigo.</p>
              </div>

              <div className="bg-red-50 border-2 border-red-200 p-4 rounded-xl flex items-center gap-3">
                <span className="text-2xl bg-emerald-200 text-emerald-800 w-10 h-10 flex items-center justify-center rounded-full">+</span>
                <span className="text-2xl">x</span>
                <span className="text-2xl bg-red-200 text-red-800 w-10 h-10 flex items-center justify-center rounded-full">-</span>
                <span className="text-2xl">=</span>
                <span className="text-2xl bg-red-500 text-white w-10 h-10 flex items-center justify-center rounded-full">-</span>
                <p className="ml-2 text-sm text-red-900">El amigo de mi enemigo es mi enemigo.</p>
              </div>

              <div className="bg-red-50 border-2 border-red-200 p-4 rounded-xl flex items-center gap-3">
                <span className="text-2xl bg-red-200 text-red-800 w-10 h-10 flex items-center justify-center rounded-full">-</span>
                <span className="text-2xl">x</span>
                <span className="text-2xl bg-emerald-200 text-emerald-800 w-10 h-10 flex items-center justify-center rounded-full">+</span>
                <span className="text-2xl">=</span>
                <span className="text-2xl bg-red-500 text-white w-10 h-10 flex items-center justify-center rounded-full">-</span>
                <p className="ml-2 text-sm text-red-900">El enemigo de mi amigo es mi enemigo.</p>
              </div>
            </div>

            <p className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg font-bold">
              En resumen:<br/>
              Signos IGUALES dan POSITIVO (+)<br/>
              Signos DISTINTOS dan NEGATIVO (-)
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: El Hechizo de Multiplicación
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Hechizo de Multiplicación</h2>
          <p className="text-lg text-slate-700 mb-6">
            Un mago te lanza una maldición que te hace perder 5 puntos de vida en cada turno.
            Han pasado 3 turnos. ¿Cuál es el cambio total en tus puntos de vida?
          </p>
          
          <div className="bg-purple-100 p-8 rounded-2xl border-2 border-purple-300 mb-8 flex flex-col items-center">
            <span className="text-4xl mb-4">🧙‍♂️ ✨</span>
            <div className="text-3xl font-mono font-bold tracking-widest text-purple-900">
              3 x (-5) = ?
            </div>
            <p className="text-purple-700 mt-2 text-sm">(Positivo por Negativo = ...)</p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              Ingresa el resultado final (recuerda el signo):
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-center"
                placeholder="Ej: -10"
              />
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-blue-200"
              >
                Atacar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
