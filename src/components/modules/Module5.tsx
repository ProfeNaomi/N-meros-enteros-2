import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module5({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    // 15 * 12 = 180
    if (num === 180) {
      onComplete();
    } else {
      onError('Intenta usar el algoritmo: (15 x 10) + (15 x 2). O multiplica por partes y suma los resultados.');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Multiplicación: El Atajo Maestro</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Imagina que tienes 12 cajas, y en cada caja hay 15 pociones mágicas. ¿Vas a sumar 
              15 + 15 + 15... doce veces? ¡Por supuesto que no!
            </p>
            <p>
              La <strong>Multiplicación</strong> es un algoritmo avanzado, un "atajo", que nos permite sumar 
              la misma cantidad varias veces de forma ultrarrápida.
            </p>
            <div className="bg-sky-50 border-2 border-sky-100 p-6 my-6 rounded-2xl">
              <h3 className="font-bold text-slate-800 mt-0">El Algoritmo de Multiplicación</h3>
              <p>
                Consiste en descomponer los números. Si quieres multiplicar 15 x 12, puedes pensar en:
              </p>
              <ul className="list-disc pl-5 font-mono text-indigo-900 font-bold mt-2">
                <li>Primero: 15 x 10 (que es fácil, le agregas un cero = 150)</li>
                <li>Segundo: 15 x 2 (que es el doble de 15 = 30)</li>
                <li>Finalmente sumas: 150 + 30</li>
              </ul>
            </div>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: Calcula el Botín
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Calcula el Botín</h2>
          <p className="text-lg text-slate-700 mb-6">
            Usa la lógica que acabas de aprender. Tienes 12 cofres y cada uno tiene 15 monedas de oro.
          </p>
          
          <div className="bg-amber-50 p-8 rounded-2xl border-2 border-amber-200 flex flex-col items-center justify-center text-4xl mb-8 font-bold text-amber-700 shadow-inner">
            <div className="flex gap-4 items-center">
              <span>15</span> <span>×</span> <span>12</span> <span>=</span> <span>?</span>
            </div>
            <div className="text-sm font-normal text-amber-600 mt-4">monedas de oro</div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              ¿Cuántas monedas de oro tienes en total?
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-center"
                placeholder="Total..."
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
              >
                Cobrar Botín
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
