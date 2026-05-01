import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module13({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    // Equation: 10 - (3 * -2)
    // = 10 - (-6)
    // = 10 + 6 = 16
    if (num === 16) {
      onComplete();
    } else {
      if (num === 4) {
        onError('Cuidado con los signos. 10 menos (-6) no es 4. Restar un número negativo es lo mismo que sumar un número positivo: 10 - (-6) = 10 + 6.');
      } else {
        onError('Sigue PAPOMUDAS: Primero resuelve el paréntesis (3 x -2). El resultado es -6. Luego, la ecuación queda: 10 - (-6). ¿Qué pasa cuando restas un número negativo?');
      }
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Poder de los Paréntesis ()</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              ¡Has subido de nivel! Ahora sabes que el orden <strong>PAPOMUDAS</strong> dicta qué hacer primero.
              Pero hay una herramienta que puede romper todas las reglas: <strong>Los Paréntesis ( )</strong>.
            </p>
            <p>
              La "PA" en PAPOMUDAS significa que TODO lo que esté dentro de un paréntesis debe resolverse antes que cualquier otra cosa en el universo.
            </p>
            
            <div className="bg-slate-800 text-white p-6 rounded-2xl my-6 font-mono shadow-xl">
              <p className="text-slate-400 mb-2">Ejemplo Mágico:</p>
              <p className="text-2xl mb-1">(2 + 3) × 4</p>
              <div className="pl-4 border-l-2 border-indigo-500 space-y-2 mt-4 text-indigo-200">
                <p>1. Primero el paréntesis: (2 + 3) = 5</p>
                <p>2. Ahora multiplicamos: 5 × 4</p>
                <p>3. Resultado: 20</p>
              </div>
            </div>

            <p className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              Compara esto con el nivel anterior: <strong>2 + 3 × 4 = 14</strong>. 
              ¡Un simple paréntesis cambia por completo el resultado!
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: El Escudo Protector
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Escudo Protector</h2>
          <p className="text-lg text-slate-700 mb-6">
            Te enfrentas a un gólem de piedra. Tienes 10 puntos de energía, y usas un hechizo para devolverle su ataque.
            Para calcular el daño final, debes resolver esta fórmula que mezcla paréntesis y signos negativos.
          </p>
          
          <div className="bg-slate-200 p-8 rounded-2xl border-2 border-slate-300 mb-8 flex flex-col items-center">
            <span className="text-4xl mb-4">🪨 🛡️</span>
            <div className="text-3xl font-mono font-bold tracking-widest text-slate-900">
              10 - (3 × -2) = ?
            </div>
            <p className="text-slate-600 mt-2 text-sm text-center">
              Pista: Resuelve el paréntesis primero.<br/> 
              Pista 2: Restar un número negativo es como sumar (- por - es +).
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              Ingresa el daño calculado:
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
                Atacar Gólem
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
