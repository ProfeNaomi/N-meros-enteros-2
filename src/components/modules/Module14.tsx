import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module14({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    // Equation: -12 / (-4) + (-2) * 3
    // = 3 + (-6)
    // = -3
    if (num === -3) {
      onComplete();
    } else {
      onError('Desglosemos usando PAPOMUDAS: Primero las divisiones y multiplicaciones de izquierda a derecha. 1) Cuánto es -12 ÷ -4? (Recuerda - por -). 2) Cuánto es -2 × 3? 3) Suma ambos resultados.');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Maestría de Signos</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Estás a un paso de la Gran Batalla Final. Antes de enfrentarte al Jefe, 
              debes demostrar que dominas completamente las reglas de los signos y el orden de operaciones.
            </p>
            
            <div className="bg-indigo-50 p-6 rounded-2xl my-6">
              <h3 className="text-xl font-bold text-indigo-900 mb-4">El Juramento del Matemático:</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-2xl mt-1">⚔️</span>
                  <div>
                    <strong>En Multiplicación y División:</strong>
                    <p className="text-sm">Signos iguales dan (+). Signos distintos dan (-).</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl mt-1">🛤️</span>
                  <div>
                    <strong>En Suma y Resta:</strong>
                    <p className="text-sm">Moverse a la derecha (+) o a la izquierda (-) en la recta. Restar un negativo es sumar (+).</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl mt-1">📜</span>
                  <div>
                    <strong>Orden de Resolución (PAPOMUDAS):</strong>
                    <p className="text-sm">Paréntesis, luego multiplicaciones/divisiones, y al final sumas/restas.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: La Prueba de los Sabios
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">La Prueba de los Sabios</h2>
          <p className="text-lg text-slate-700 mb-6">
            Los Guardianes te presentan un acertijo tallado en hielo y fuego. 
            Resuélvelo para demostrar tu valía.
          </p>
          
          <div className="bg-slate-900 p-8 rounded-2xl border-4 border-indigo-500 mb-8 flex flex-col items-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <span className="text-4xl mb-4">🧙‍♂️ 📜</span>
            <div className="text-2xl md:text-3xl font-mono font-bold tracking-widest text-indigo-300 text-center">
              -12 ÷ (-4) + (-2) × 3 = ?
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              Revela la respuesta oculta:
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-center"
                placeholder="Ej: 5"
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
              >
                Responder
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
