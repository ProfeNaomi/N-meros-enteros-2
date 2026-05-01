import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module8({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    if (num === -5) {
      onComplete();
    } else {
      onError('Recuerda que si el termómetro baja de cero, usamos el signo negativo. Si está a 0 y baja 5 grados, ¿qué número negativo indica?');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Nacimiento de los Enteros</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Hasta ahora, los Números Naturales han funcionado perfecto para contar ovejas y monedas.
              Pero el mundo es más complejo que solo "tener" cosas.
            </p>
            <p>
              ¿Qué pasa si tienes 10 monedas, pero debes 15? No puedes decir que tienes 5 monedas, 
              porque en realidad <strong>te faltan</strong> monedas.
            </p>
            <div className="grid md:grid-cols-3 gap-4 my-6">
              <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-xl text-center">
                <span className="text-4xl block mb-2">🌡️</span>
                <p className="font-bold text-blue-900 m-0">Temperaturas bajo cero</p>
              </div>
              <div className="bg-red-50 border-2 border-red-200 p-4 rounded-xl text-center">
                <span className="text-4xl block mb-2">📜</span>
                <p className="font-bold text-red-900 m-0">Deudas bancarias</p>
              </div>
              <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-xl text-center">
                <span className="text-4xl block mb-2">⚓</span>
                <p className="font-bold text-emerald-900 m-0">Profundidad del mar</p>
              </div>
            </div>
            <p>
              Para representar estas situaciones donde hay una "dirección" opuesta a la normal, 
              la humanidad inventó los <strong>Números Enteros (Z)</strong>. Estos incluyen los naturales positivos, el cero, ¡y los misteriosos números negativos!
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: El Termómetro Mágico
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Termómetro Mágico</h2>
          <p className="text-lg text-slate-700 mb-6">
            Te encuentras en las montañas heladas. El agua de tu cantimplora está exactamente a punto de congelarse (0 grados).
            De repente, cae una tormenta de nieve y la temperatura baja 5 grados.
          </p>
          
          <div className="bg-sky-100 p-8 rounded-2xl border-2 border-blue-200 flex items-center justify-center mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-500 opacity-10"></div>
            <div className="text-5xl font-bold text-blue-900 relative z-10 flex items-center gap-4">
              <span>0°C</span> <span>⬇️</span> <span>5°C</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              ¿Cuál es la temperatura exacta ahora? (Escribe el número y su signo)
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-center"
                placeholder="Ej: -2"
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
