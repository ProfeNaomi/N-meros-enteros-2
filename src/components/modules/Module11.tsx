import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module11({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    if (num === -4) {
      onComplete();
    } else {
      if (num === 4) {
        onError('Recuerda la regla de los signos: Negativo dividido por Positivo da... ¡Negativo! (- / + = -)');
      } else {
        onError('Divide primero los números (20 / 5) y luego aplica la regla de los signos (- / +).');
      }
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Dividiendo Enteros</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              ¡La buena noticia es que la división funciona <strong>exactamente igual</strong> que la multiplicación en cuanto a los signos!
            </p>
            
            <div className="bg-white border-2 border-slate-200 rounded-2xl overflow-hidden my-6">
              <table className="w-full text-center">
                <thead className="bg-slate-100 border-b-2 border-slate-200">
                  <tr>
                    <th className="py-3">Operación</th>
                    <th className="py-3">Signo del Resultado</th>
                    <th className="py-3">Ejemplo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-4 font-mono font-bold text-emerald-600">(+) ÷ (+)</td>
                    <td className="py-4 font-bold text-emerald-600">POSITIVO (+)</td>
                    <td className="py-4 font-mono">10 ÷ 2 = 5</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="py-4 font-mono font-bold text-emerald-600">(-) ÷ (-)</td>
                    <td className="py-4 font-bold text-emerald-600">POSITIVO (+)</td>
                    <td className="py-4 font-mono">-10 ÷ -2 = 5</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-mono font-bold text-red-600">(+) ÷ (-)</td>
                    <td className="py-4 font-bold text-red-600">NEGATIVO (-)</td>
                    <td className="py-4 font-mono">10 ÷ -2 = -5</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="py-4 font-mono font-bold text-red-600">(-) ÷ (+)</td>
                    <td className="py-4 font-bold text-red-600">NEGATIVO (-)</td>
                    <td className="py-4 font-mono">-10 ÷ 2 = -5</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg font-bold">
              Regla de Oro: <br/>
              Signos IGUALES = Resultado POSITIVO (+)<br/>
              Signos DISTINTOS = Resultado NEGATIVO (-)
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: El Reparto de la Deuda
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Reparto de la Deuda</h2>
          <p className="text-lg text-slate-700 mb-6">
            Tu grupo de 5 aventureros accidentalmente destruyó una posada. 
            El grupo completo ha recibido una deuda total de <strong>-20 monedas de oro</strong>.
            Deciden repartir la deuda por igual entre los 5.
          </p>
          
          <div className="bg-red-50 p-8 rounded-2xl border-2 border-red-200 mb-8 flex flex-col items-center">
            <span className="text-4xl mb-4">🏚️ 🪙</span>
            <div className="text-3xl font-mono font-bold tracking-widest text-red-900">
              -20 ÷ 5 = ?
            </div>
            <p className="text-red-700 mt-2 text-sm">(Negativo dividido por Positivo = ...)</p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              ¿Cuánto es la deuda de cada aventurero? (No olvides el signo)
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
                Pagar Deuda
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
