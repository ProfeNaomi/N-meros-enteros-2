import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module9({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    if (num === -3) {
      onComplete();
    } else {
      onError('Recuerda: empezamos en -5. Sumar (+2) es moverse a la derecha. ¿Qué número está 2 pasos a la derecha del -5?');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Moviéndose en la Recta</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Sumar y restar con números enteros es como caminar por una calle que no tiene fin hacia adelante ni hacia atrás.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Sumar un positivo (+):</strong> Es caminar hacia adelante (derecha).</li>
              <li><strong>Sumar un negativo (-) o restar:</strong> Es caminar hacia atrás (izquierda).</li>
            </ul>
            <div className="my-8 overflow-x-auto pb-4">
              <div className="flex justify-center items-center gap-2 min-w-max px-4">
                {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((num) => (
                  <div key={num} className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700 mb-2 border-2 border-slate-300">
                      {num}
                    </div>
                    <div className="h-4 w-0.5 bg-slate-300"></div>
                  </div>
                ))}
              </div>
              <div className="h-1 bg-slate-800 w-full rounded-full"></div>
            </div>
            <p className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
              <strong>Ejemplo:</strong> Si estás en el -2 y sumas 5 (caminas 5 pasos a la derecha), llegarás al 3. <br/>
              (-2) + 5 = 3
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: El Viaje del Aventurero
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Viaje del Aventurero</h2>
          <p className="text-lg text-slate-700 mb-6">
            Te caíste a un pozo que tiene 5 metros de profundidad. Es decir, estás en la posición <strong>-5</strong>.
            Lanzas tu gancho y logras subir <strong>2 metros</strong>. 
          </p>
          
          <div className="bg-slate-800 p-8 rounded-2xl border-2 border-slate-700 mb-8 flex flex-col items-center text-white">
            <span className="text-4xl mb-4">🧗‍♂️</span>
            <div className="text-3xl font-mono tracking-widest bg-black/50 py-2 px-6 rounded-lg">
              -5 + 2 = ?
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              ¿A qué profundidad te encuentras ahora?
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-center"
                placeholder="Ej: -1"
              />
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-blue-200"
              >
                Comprobar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
