import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module15({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(answer, 10);
    
    if (isNaN(num)) {
      onError('Debes ingresar un número válido.');
      return;
    }

    // Equation: -5 * (4 - 6) + 12 / -3
    // = -5 * (-2) + (-4)
    // = 10 - 4
    // = 6
    if (num === 6) {
      onComplete();
    } else {
      if (num === 14) {
        onError('Cuidado, 12 dividido en -3 es -4, no +4. Positivo por negativo da negativo.');
      } else if (num === -14) {
        onError('Revisa la multiplicación inicial. -5 multiplicado por el resultado de (4 - 6) que es -2. Negativo por negativo da POSITIVO (+10).');
      } else {
        onError('Sigue la estrategia de batalla (PAPOMUDAS): 1) Resuelve el paréntesis (4 - 6). 2) Multiplica ese resultado por -5. 3) Divide 12 entre -3. 4) Suma ambos resultados.');
      }
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-4xl font-black text-rose-600 mb-4 uppercase tracking-wider text-center">La Guarida del Dragón</h2>
          <div className="bg-slate-900 text-slate-300 p-8 rounded-2xl border-2 border-rose-900 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-red-900/20 z-0"></div>
            <div className="relative z-10">
              <div className="text-center mb-6">
                <span className="text-6xl">🐉</span>
              </div>
              <p className="text-lg text-center mb-6">
                Has llegado al final de tu viaje. Frente a ti se alza el <strong>Dragón del Caos Matemático</strong>. 
                Para derrotarlo y restaurar el orden en el Reino de Z (Los Enteros), debes lanzar el Hechizo Maestro definitivo.
              </p>
              <div className="bg-black/50 p-6 rounded-xl border border-rose-900/50">
                <h3 className="text-rose-500 font-bold mb-2">Advertencia del Sistema:</h3>
                <p className="text-sm">
                  Este hechizo requiere que uses <strong>todas</strong> las habilidades que has aprendido: 
                  la regla de los signos, el movimiento en la recta numérica y el orden de PAPOMUDAS.
                  Un solo error de cálculo y el hechizo rebotará.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-8">
            <button 
              onClick={() => setStep(2)}
              className="bg-rose-600 hover:bg-rose-700 text-white font-black text-xl py-4 px-12 rounded-xl transition-all hover:scale-110 active:scale-95 shadow-[0_0_20px_rgba(225,29,72,0.6)] uppercase tracking-wider animate-pulse"
            >
              ¡Entrar a la Batalla!
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-bottom-8">
          <div className="flex justify-between items-center mb-4 px-4">
            <div className="text-rose-600 font-bold">Jefe Final</div>
            <div className="text-emerald-500 font-bold">Tú (HP: 100)</div>
          </div>
          
          <div className="bg-slate-900 p-8 rounded-3xl border-4 border-rose-600 mb-8 flex flex-col items-center relative overflow-hidden shadow-[0_0_30px_rgba(225,29,72,0.4)]">
            <div className="absolute inset-0 bg-gradient-to-b from-rose-900/20 to-black pointer-events-none"></div>
            
            <span className="text-6xl mb-6 relative z-10 animate-bounce">🐉</span>
            
            <div className="bg-black/60 px-8 py-6 rounded-2xl border border-rose-500/30 relative z-10 w-full max-w-lg">
              <div className="text-2xl md:text-4xl font-mono font-bold tracking-wider text-rose-400 text-center">
                -5 × (4 - 6) + 12 ÷ -3
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto relative z-10">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              Ingresa el poder exacto para derrotar al dragón:
            </label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="flex-1 bg-white border-4 border-slate-300 rounded-xl px-4 py-3 text-2xl font-black text-center text-rose-700 focus:border-rose-500 focus:ring-4 focus:ring-rose-200 outline-none transition-all shadow-inner"
                placeholder="?"
              />
              <button 
                type="submit"
                className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-black text-xl py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(225,29,72,0.4)]"
              >
                🔥 ¡ATACAR! 🔥
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
