import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module6({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    // 250 / 5 = 50
    if (num === 50) {
      onComplete();
    } else {
      onError('Piénsalo así: ¿Qué número multiplicado por 5 te da 250? Recuerda que la división es la operación inversa de la multiplicación.');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">El Reparto Justo</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Ya sabes cómo agrupar grandes cantidades multiplicando. Pero, ¿qué pasa cuando tienes un gran botín
              y debes repartirlo en partes iguales entre los miembros de tu grupo?
            </p>
            <p>
              ¡Para eso existe la <strong>División</strong>!
            </p>
            <div className="bg-sky-50 border-2 border-sky-100 p-6 my-6 rounded-2xl flex flex-col md:flex-row items-center gap-6">
              <div className="text-4xl">🍕</div>
              <div>
                <p className="m-0">
                  Imagina que tienes 12 porciones de pizza y son 3 amigos. ¿Cuántas porciones le tocan a cada uno?
                  Estás buscando un número que multiplicado por 3, te dé 12. 
                </p>
                <p className="font-bold text-indigo-600 mt-2 mb-0">Ese número es 4. (4 x 3 = 12)</p>
              </div>
            </div>
            <p>
              La división te ayuda a asegurar que el reparto sea equitativo y exacto.
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: Repartir el Botín
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">Misión de Reparto</h2>
          <p className="text-lg text-slate-700 mb-6">
            Has encontrado un cofre con <strong>250</strong> gemas preciosas. Tú y tu equipo forman un total de <strong>5</strong> aventureros.
            Debes repartir las gemas en partes exactamente iguales.
          </p>
          
          <div className="bg-emerald-50 p-8 rounded-2xl border-2 border-emerald-200 flex flex-col items-center justify-center text-4xl mb-8 font-bold text-emerald-700 shadow-inner">
            <div className="flex gap-4 items-center">
              <span>250</span> <span>÷</span> <span>5</span> <span>=</span> <span>?</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              ¿Cuántas gemas recibirá cada aventurero?
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-center"
                placeholder="Cantidad justa..."
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
              >
                Repartir
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
