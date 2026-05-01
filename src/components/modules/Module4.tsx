import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module4({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    if (num === 45) {
      onComplete();
    } else {
      onError('Recuerda el concepto: Si X + 25 = 70, entonces para encontrar X debes deshacer la suma: 70 - 25. Inténtalo de nuevo.');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">La Resta: Deshaciendo Caminos</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Ya sabes avanzar sumando. ¿Pero qué pasa si te equivocas y necesitas retroceder? 
              La <strong>Resta</strong> no es más que el proceso inverso de la suma.
            </p>
            <p>
              Imagina que tenías un montón de oro, le sumaste 10 monedas y ahora tienes 15. 
              Si quieres saber cuánto oro tenías al principio, debes "deshacer" esa suma.
            </p>
            <div className="bg-sky-50 border-2 border-sky-100 p-6 my-6 rounded-2xl flex flex-col items-center justify-center text-xl font-bold text-slate-800">
              <div className="mb-2">X + 10 = 15</div>
              <div className="text-indigo-500 mb-2">Deshacemos:</div>
              <div>X = 15 - 10</div>
            </div>
            <p>
              Pensar en la resta como "deshacer una suma" te ayudará a resolver ecuaciones mucho más complejas en el futuro.
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: Deshacer la Suma
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Hechizo Inverso</h2>
          <p className="text-lg text-slate-700 mb-6">
            Un mercader tenía una caja cerrada. Metió 25 gemas dentro, y luego alguien contó la caja entera y vio que había 70 gemas en total.
          </p>
          
          <div className="bg-sky-50 p-8 rounded-2xl border-2 border-sky-100 flex items-center justify-center mb-8">
            <div className="text-3xl font-bold text-slate-800 tracking-wider">
              <span className="text-amber-500">?</span> + 25 = 70
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              ¿Cuántas gemas había originalmente en la caja?
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-lg font-bold text-indigo-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-center"
                placeholder="Ej: 10"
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
