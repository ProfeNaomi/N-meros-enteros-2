import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module12({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    if (num === 14) {
      onComplete();
    } else {
      if (num === 20) {
        onError('¡Cuidado! Sumaste primero (2 + 3 = 5) y luego multiplicaste por 4. Recuerda PAPOMUDAS: La multiplicación va ANTES que la suma.');
      } else {
        onError('Aplica PAPOMUDAS: Primero resuelve la multiplicación (3 x 4) y al final suma el 2.');
      }
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Hechizo PAPOMUDAS</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Cuando tienes una operación larga con sumas, restas, multiplicaciones y divisiones juntas, 
              no puedes simplemente resolverla de izquierda a derecha. ¡Sería un caos!
            </p>
            <p>
              Los matemáticos inventaron un hechizo mágico de orden llamado <strong>PAPOMUDAS</strong>. 
              Te dice exactamente qué hacer primero.
            </p>
            
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-2xl text-white my-6 shadow-lg shadow-purple-200">
              <ul className="space-y-3 font-bold text-lg">
                <li className="flex items-center gap-3"><span className="bg-white text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full">PA</span> Paréntesis ()</li>
                <li className="flex items-center gap-3"><span className="bg-white text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full opacity-50">PO</span> Potencias (Lo verás después)</li>
                <li className="flex items-center gap-3"><span className="bg-white text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full">MU</span> Multiplicación ×</li>
                <li className="flex items-center gap-3"><span className="bg-white text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full">D</span> División ÷</li>
                <li className="flex items-center gap-3"><span className="bg-white text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full">A</span> Adición (Suma) +</li>
                <li className="flex items-center gap-3"><span className="bg-white text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full">S</span> Sustracción (Resta) -</li>
              </ul>
            </div>

            <p className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
              <strong>Regla Importante:</strong> Multiplicación y División tienen la misma importancia. Si hay ambas, se resuelven de izquierda a derecha. Lo mismo con Suma y Resta.
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: Prueba del Hechizo
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Prueba del Hechizo</h2>
          <p className="text-lg text-slate-700 mb-6">
            Para abrir el cofre, debes resolver la siguiente inscripción usando PAPOMUDAS.
          </p>
          
          <div className="bg-amber-100 p-8 rounded-2xl border-2 border-amber-300 mb-8 flex flex-col items-center">
            <span className="text-4xl mb-4">🧰</span>
            <div className="text-3xl font-mono font-bold tracking-widest text-amber-900">
              2 + 3 × 4 = ?
            </div>
            <div className="flex gap-2 mt-4 text-xs font-bold text-amber-700">
              <span className="bg-amber-200 px-2 py-1 rounded">PA</span>
              <span className="bg-amber-200 px-2 py-1 rounded opacity-50">PO</span>
              <span className="bg-amber-400 px-2 py-1 rounded shadow-sm text-amber-900">MU</span>
              <span className="bg-amber-200 px-2 py-1 rounded">D</span>
              <span className="bg-amber-300 px-2 py-1 rounded shadow-sm text-amber-900">A</span>
              <span className="bg-amber-200 px-2 py-1 rounded">S</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              Ingresa el código correcto:
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-center"
                placeholder="Ej: 10"
              />
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-blue-200"
              >
                Abrir Cofre
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
