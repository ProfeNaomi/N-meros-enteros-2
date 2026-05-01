import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module1_2({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    if (num === 3) {
      onComplete();
    } else {
      onError('Observa bien la imagen. ¿Cuántas manzanas enteras ves? No cuentes las hojas, solo la fruta.');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Origen de los Números</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Imagina que vives hace miles de años. Eres un pastor y necesitas saber si todas tus ovejas
              han regresado al corral al final del día. No tienes palabras para "uno", "dos" o "tres".
              ¿Qué haces?
            </p>
            <p>
              Probablemente harías una marca en un palo por cada oveja que entra, o guardarías una piedra 
              por cada oveja. Así nació la necesidad humana de <strong>contar</strong>.
            </p>
            <p>
              A estos números que usamos naturalmente para contar objetos los llamamos <strong>Números Naturales (N)</strong>.
              Empiezan desde el 1 y nunca terminan: 1, 2, 3, 4, 5... ¡hasta el infinito!
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: Tu primera prueba
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Tu Primera Prueba</h2>
          <p className="text-lg text-slate-700 mb-6">
            Para dominar los números naturales, primero debes demostrar que puedes usarlos para contar 
            elementos en el mundo real.
          </p>
          
          <div className="bg-sky-50 p-8 rounded-2xl border-2 border-sky-100 flex items-center justify-center gap-4 text-6xl mb-8">
            🍎 🍎 🍎
          </div>

          <form onSubmit={handleSubmit} className="max-w-md">
            <label className="block text-sm font-bold text-slate-700 mb-2">
              ¿Cuántas manzanas hay en la imagen? Escribe el número natural:
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-lg font-bold text-indigo-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                placeholder="Ej: 5"
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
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
