import React, { useState } from 'react';

interface ModuleProps {
  onComplete: () => void;
  onError: (hint: string) => void;
}

export function Module3({ onComplete, onError }: ModuleProps) {
  const [step, setStep] = useState(1);
  const [answer, setAnswer] = useState('');

  // 1234567890 + 9876543210 = 11111111100
  const num1 = "1234567890";
  const num2 = "9876543210";
  const expectedAnswer = "11111111100";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAnswer = answer.replace(/\D/g, ''); // Remove spaces/dots
    
    if (!cleanAnswer) {
      onError('Debes ingresar un número.');
      return;
    }

    if (cleanAnswer === expectedAnswer) {
      onComplete();
    } else {
      onError('Esa no es la suma correcta. Recuerda sumar columna por columna, de derecha a izquierda, llevando las reservas (el "1" que te sobra) a la siguiente columna.');
    }
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">La Suma y el Poder del Algoritmo</h2>
          <div className="prose prose-lg text-slate-700">
            <p>
              Ahora que sabes contar, imagina que tienes un rebaño de 1,500 ovejas y compras 2,345 más.
              ¿Vas a contar 2,345 veces desde el 1,500? ¡Eso tomaría horas!
            </p>
            <p>
              Aquí es donde entra la magia de las matemáticas: <strong>La Suma</strong> y los <strong>Algoritmos</strong>.
            </p>
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 my-6 rounded-r-lg">
              <h3 className="font-bold text-indigo-900 mt-0">¿Qué es un Algoritmo?</h3>
              <p className="mb-0">
                Es simplemente una serie de instrucciones paso a paso para resolver un problema. 
                Es como una receta de cocina.
              </p>
            </div>
            <p>
              El <strong>algoritmo de la suma</strong> nos dice: "Alinea los números a la derecha. Suma columna por columna. Si te pasas de 9, deja las unidades y <em>lévate</em> las decenas a la siguiente columna."
            </p>
            <p>
              Si aprendes esta receta, ¡puedes sumar números del tamaño que sea!
            </p>
          </div>
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
          >
            Siguiente: El Reto de los 10 Dígitos
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8">
          <h2 className="text-3xl font-black text-indigo-900 mb-4">¿Te crees capaz de sumar cualquier tamaño?</h2>
          <p className="text-lg text-slate-700 mb-6">
            Aplica el algoritmo de la suma que acabas de aprender. ¡No uses calculadora! Confía en el proceso.
          </p>
          
          <div className="bg-sky-50 p-8 rounded-2xl border-2 border-sky-100 flex flex-col items-center justify-center font-mono text-3xl mb-8 tracking-widest text-slate-800">
            <div className="text-right">
              <div>&nbsp;1 2 3 4 5 6 7 8 9 0</div>
              <div className="border-b-4 border-slate-400 pb-2">+ 9 8 7 6 5 4 3 2 1 0</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <label className="block text-center text-sm font-bold text-slate-700 mb-2">
              Escribe tu respuesta final (puedes usar números sin espacios):
            </label>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="text" 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full sm:w-64 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-indigo-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-center tracking-widest"
                placeholder="Respuesta..."
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-200"
              >
                Atacar Problema
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
