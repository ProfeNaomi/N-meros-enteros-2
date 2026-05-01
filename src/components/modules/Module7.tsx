import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module7({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    // Compras 3 objetos a 40 cada uno = 120. Tienes 200. Vuelto = 200 - 120 = 80.
    if (num === 80) {
      onComplete();
    } else {
      onError('Vamos paso a paso: 1) ¿Cuánto cuestan en total las 3 pociones? (Multiplica 3 x 40). 2) Si pagas con 200, ¿cuánto te sobra? (Resta el total a 200).');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Resolviendo la Vida Real</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Ya dominas las 4 operaciones básicas con Números Naturales: Sumar, Restar, Multiplicar y Dividir.
              Pero los números por sí solos no sirven de mucho si no los aplicamos al mundo real.
            </p>
            <p>
              A esto le llamamos <strong>Modelamiento Matemático</strong>. Significa tomar un problema del mundo real (como comprar cosas, construir algo, o medir el tiempo) y traducirlo al lenguaje de las matemáticas.
            </p>
            <div className="bg-sky-50 border-l-4 border-sky-500 p-4 my-6 rounded-r-lg">
              <h3 className="font-bold text-sky-900 mt-0">El Ciclo del Modelamiento:</h3>
              <ol className="mb-0 text-sky-800">
                <li>Lee el problema con atención.</li>
                <li>Identifica los datos (números).</li>
                <li>Decide qué operaciones necesitas (suma, resta, etc.).</li>
                <li>Resuelve la ecuación.</li>
              </ol>
            </div>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: Misión de Comercio
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Misión de Comercio</h2>
          <p className="text-lg text-slate-700 mb-6">
            Llegas al mercado de la aldea con <strong>200</strong> monedas de plata.
            Decides comprar <strong>3</strong> pociones curativas. 
            El mercader te dice que cada poción cuesta <strong>40</strong> monedas.
          </p>
          
          <div className="bg-rose-50 p-8 rounded-2xl border-2 border-rose-200 flex items-center justify-center mb-8">
            <div className="text-2xl font-bold text-slate-800 text-center">
              <span className="block mb-2">💰 Tienes: 200</span>
              <span className="block mb-2">🧪 Compras: 3 x 40</span>
              <span className="block text-rose-600">❓ ¿Cuánto te devuelven de vuelto?</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              ¿Cuántas monedas de plata te dará el mercader de vuelto?
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-center"
                placeholder="Vuelto..."
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
              >
                Comprar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
