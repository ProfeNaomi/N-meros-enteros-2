import React from 'react';
import { Layers, Map, Compass, ArrowRight, ArrowLeft, RefreshCw, Hand, ShieldAlert, CheckCircle2 } from 'lucide-react';

export type TheorySection = {
  id: string;
  title: string;
  content: React.ReactNode;
};

export const theorySections: TheorySection[] = [
  {
    id: "teoria-1",
    title: "1. Nociones Fundamentales y Conjuntos",
    content: (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="bg-gradient-to-br from-indigo-50 to-sky-50 p-6 sm:p-8 rounded-3xl border-2 border-indigo-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 text-indigo-100 opacity-50">
            <Map className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black text-indigo-900 mb-4 flex items-center gap-3">
              <Compass className="w-8 h-8 text-indigo-500" />
              La Visión del Explorador
            </h3>
            <p className="text-lg text-indigo-800 font-medium leading-relaxed mb-4">
              Antes de construir el conocimiento, todo explorador necesita un mapa. Toda la matemática que estudiarás se sostiene sobre tres pilares fundamentales:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-50 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 font-black text-xl mb-3">1</div>
                <h4 className="font-bold text-slate-800">Conjuntos</h4>
                <p className="text-sm text-slate-500">Nuestros ingredientes</p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-50 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 font-black text-xl mb-3">2</div>
                <h4 className="font-bold text-slate-800">Operaciones</h4>
                <p className="text-sm text-slate-500">Nuestras acciones</p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-50 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-black text-xl mb-3">3</div>
                <h4 className="font-bold text-slate-800">Orden (Jerarquía)</h4>
                <p className="text-sm text-slate-500">Nuestra receta</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Layers className="w-6 h-6 text-slate-500" />
            La Jerarquía de los Números (Las Muñecas Rusas)
          </h3>
          <p className="text-slate-600 font-medium text-lg">
            Los conjuntos numéricos están organizados uno dentro del otro. Para la prueba PAES nos enfocaremos hasta los Reales (ℝ).
          </p>

          <div className="relative py-8 flex flex-col gap-4">
            <div className="bg-white border-2 border-slate-200 p-4 rounded-2xl shadow-sm ml-0 sm:ml-0 z-50 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-indigo-500 w-12 text-center">ℕ</span>
                <div>
                  <h4 className="font-black text-slate-800 text-lg">Naturales (1, 2, 3...)</h4>
                  <p className="text-slate-500 text-sm">Los usamos para contar. OJO: El cero (0) NO es natural según el Mineduc.</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 border-2 border-indigo-200 p-4 rounded-2xl shadow-sm ml-4 sm:ml-8 z-40 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-indigo-600 w-12 text-center">ℤ</span>
                <div>
                  <h4 className="font-black text-indigo-900 text-lg">Enteros (... -2, -1, 0, 1, 2 ...)</h4>
                  <p className="text-indigo-700 text-sm">Incluyen a los naturales, el cero y los negativos (deudas, bajo nivel del mar).</p>
                </div>
              </div>
            </div>

            <div className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl shadow-sm ml-8 sm:ml-16 z-30 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-sky-600 w-12 text-center">ℚ</span>
                <div>
                  <h4 className="font-black text-sky-900 text-lg">Racionales (1/2, -0.5, 75%)</h4>
                  <p className="text-sky-700 text-sm">Cualquier número que se pueda escribir como fracción. Son de lo continuo, para medir partes.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl shadow-sm ml-12 sm:ml-24 z-20 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-emerald-600 w-12 text-center">ℝ</span>
                <div>
                  <h4 className="font-black text-emerald-900 text-lg">Reales (ℚ ∪ ℚ*)</h4>
                  <p className="text-emerald-700 text-sm">Racionales unidos con los Irracionales (como π o √2). Completan la recta sin dejar huecos.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "teoria-2",
    title: "2. Operatoria y PAPOMUDAS",
    content: (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <p className="text-lg text-slate-700 font-medium">
          Las operaciones son como <strong className="text-rose-600 bg-rose-100 px-2 rounded-md">VERBOS</strong>. Un mismo par de números puede representar ideas completamente distintas dependiendo del símbolo que los conecte.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-amber-50 p-6 rounded-3xl border-2 border-amber-200 flex items-start gap-4">
            <div className="bg-amber-200 p-3 rounded-xl text-amber-700 font-black text-xl shrink-0">+</div>
            <div>
              <h4 className="font-black text-amber-900 text-lg">Suma (Juntar)</h4>
              <p className="text-amber-800 text-sm mt-1">Si camino 15 pasos y luego 18, he avanzado 33.</p>
            </div>
          </div>
          
          <div className="bg-sky-50 p-6 rounded-3xl border-2 border-sky-200 flex items-start gap-4">
            <div className="bg-sky-200 p-3 rounded-xl text-sky-700 font-black text-xl shrink-0">×</div>
            <div>
              <h4 className="font-black text-sky-900 text-lg">Multiplicación (Repetir)</h4>
              <p className="text-sky-800 text-sm mt-1">Nació como una "Súper-Suma" para no sumar tantas veces y optimizar el tiempo.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 text-white p-8 rounded-3xl mt-8 shadow-xl">
          <h3 className="text-2xl font-black mb-6 flex items-center gap-3 text-amber-400">
            <ShieldAlert className="w-8 h-8" />
            PAPOMUDAS: La Jerarquía Oficial
          </h3>
          <p className="text-slate-300 font-medium mb-6">
            Para no obtener resultados distintos en un mismo problema, seguimos esta receta sagrada:
          </p>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4 bg-slate-700/50 p-4 rounded-xl border border-slate-600">
              <span className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center font-black">1</span>
              <div>
                <strong className="text-rose-400 text-lg">PA</strong>
                <span className="text-slate-300 ml-2">réntesis (De lo más interno hacia afuera)</span>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-700/50 p-4 rounded-xl border border-slate-600">
              <span className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-black">2</span>
              <div>
                <strong className="text-amber-400 text-lg">PO</strong>
                <span className="text-slate-300 ml-2">tencias y Raíces</span>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-700/50 p-4 rounded-xl border border-slate-600">
              <span className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-black">3</span>
              <div>
                <strong className="text-emerald-400 text-lg">MU & D</strong>
                <span className="text-slate-300 ml-2">ultiplicación y División <strong className="text-white bg-slate-800 px-2 py-1 rounded text-sm uppercase">(De Izquierda a Derecha)</strong></span>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-slate-700/50 p-4 rounded-xl border border-slate-600">
              <span className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center font-black">4</span>
              <div>
                <strong className="text-sky-400 text-lg">A & S</strong>
                <span className="text-slate-300 ml-2">dición y Sustracción</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 bg-rose-950/50 border border-rose-500/30 p-4 rounded-xl">
            <p className="text-rose-200 text-sm font-medium">
              <strong className="text-rose-400 uppercase tracking-widest block mb-1">Regla de Oro: El Empate</strong>
              Cuando hay multiplicaciones y divisiones juntas (ej: 20 ÷ 5 × 2), NO se hace primero la multiplicación. Se resuelve estrictamente de IZQUIERDA A DERECHA.
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "teoria-3",
    title: "3. La Resta y los Enteros",
    content: (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row gap-8 items-center bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm">
          <div className="flex-1">
            <h3 className="text-2xl font-black text-slate-800 mb-4 tracking-tight">El Misterio de la Resta</h3>
            <p className="text-lg text-slate-600 font-medium mb-4">
              La resta nació como la operación inversa de la suma. Su objetivo era responder: <em>"Si tengo 5 y llegué a 9, ¿cuánto agregué?"</em> (5 + ? = 9).
            </p>
            <p className="text-lg text-slate-600 font-medium">
              Visualmente, restar es la acción de <strong className="text-rose-600 bg-rose-50 px-2 rounded">retroceder</strong> en la recta numérica.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-64 flex flex-col items-center">
            <div className="text-4xl font-black text-slate-300 mb-2">9 - 5 = 4</div>
            <div className="flex gap-2">
              <ArrowLeft className="text-rose-500 w-8 h-8" />
              <ArrowLeft className="text-rose-500 w-8 h-8 opacity-50" />
            </div>
          </div>
        </div>

        <div className="bg-indigo-900 p-8 rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-1/2 w-px h-full bg-indigo-500/50 -translate-x-1/2"></div>
          
          <div className="relative z-10 text-center mb-8">
            <h4 className="text-2xl font-black text-white tracking-widest uppercase mb-2">El Espejo y el Cero</h4>
            <p className="text-indigo-200 font-medium">Un comerciante tiene 6 monedas pero debe pagar 8. Aterrizamos en territorio desconocido.</p>
          </div>

          <div className="flex justify-center items-center font-black text-xl sm:text-3xl gap-2 sm:gap-4 relative z-10">
            <div className="flex flex-col items-center text-rose-400">
              <span className="text-sm uppercase tracking-widest mb-2 opacity-80">Deudas</span>
              <div className="flex gap-2 sm:gap-4">
                <span>-3</span>
                <span>-2</span>
                <span>-1</span>
              </div>
            </div>
            
            <div className="mx-4 flex flex-col items-center">
              <span className="text-sm uppercase tracking-widest mb-2 text-indigo-300 opacity-80">Neutro</span>
              <span className="w-12 h-12 bg-white text-indigo-900 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3">0</span>
            </div>

            <div className="flex flex-col items-center text-emerald-400">
              <span className="text-sm uppercase tracking-widest mb-2 opacity-80">Fortunas</span>
              <div className="flex gap-2 sm:gap-4">
                <span>1</span>
                <span>2</span>
                <span>3</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 p-6 rounded-3xl border-2 border-amber-200">
          <h4 className="text-lg font-black text-amber-900 flex items-center gap-2 mb-2">
            <Hand className="w-5 h-5" /> Distinción Clave: Objeto vs Acción
          </h4>
          <ul className="space-y-3 text-amber-800 font-medium">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <span><strong>El Número Negativo (Sustantivo):</strong> Es un objeto (ej: -5, una deuda). Indica <em>quién es</em>.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <span><strong>La Resta (Verbo):</strong> Es una operación (ej: 8 - 3). Indica <em>qué hace</em> (la acción de quitar).</span>
            </li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: "teoria-4",
    title: "4. Regla de los Signos (La Lógica)",
    content: (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <p className="text-lg text-slate-700 font-medium">
          El cero marca el centro. Hacia la derecha tenemos los Positivos (+) que indican <strong className="text-emerald-600">Avanzar</strong>. 
          Hacia la izquierda los Negativos (-) que indican <strong className="text-rose-600">Retroceder</strong>.
        </p>

        <div className="bg-slate-100 p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-center text-center font-bold text-slate-700">
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm">Operación (+): Haz lo directo</div>
          <RefreshCw className="w-5 h-5 text-slate-400" />
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm">Operación (-): Haz lo contrario</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-emerald-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 font-black flex items-center justify-center mb-4">+ · +</div>
            <h4 className="font-black text-slate-800 mb-2">Sumar Positivo</h4>
            <p className="text-3xl font-black text-emerald-600 mb-4 font-mono">5 + 6 = 11</p>
            <p className="text-slate-600 text-sm">Me ubico en 5. La suma (+) dice "directo". El (+6) dice "Avanzar 6". <strong className="text-emerald-700">Avanzo 6.</strong></p>
          </div>
          
          <div className="bg-white border-2 border-rose-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 font-black flex items-center justify-center mb-4">+ · -</div>
            <h4 className="font-black text-slate-800 mb-2">Sumar Negativo</h4>
            <p className="text-3xl font-black text-rose-600 mb-4 font-mono">7 + (-6) = 1</p>
            <p className="text-slate-600 text-sm">Me ubico en 7. La suma (+) dice "directo". El (-6) dice "Retroceder 6". <strong className="text-rose-700">Retrocedo 6.</strong></p>
          </div>

          <div className="bg-white border-2 border-amber-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 font-black flex items-center justify-center mb-4">- · +</div>
            <h4 className="font-black text-slate-800 mb-2">Restar Positivo</h4>
            <p className="text-3xl font-black text-amber-600 mb-4 font-mono">8 - (+4) = 4</p>
            <p className="text-slate-600 text-sm">Me ubico en 8. La resta (-) dice "haz lo contrario". El (+4) dice "Avanzar 4". Lo contrario es <strong className="text-amber-700">Retroceder 4.</strong></p>
          </div>

          <div className="bg-indigo-600 border-2 border-indigo-700 p-6 rounded-3xl shadow-lg transform hover:-translate-y-1 transition-transform">
            <div className="w-10 h-10 rounded-xl bg-indigo-500 text-white font-black flex items-center justify-center mb-4">- · -</div>
            <h4 className="font-black text-white mb-2">Restar Negativo (El caso estrella)</h4>
            <p className="text-3xl font-black text-indigo-200 mb-4 font-mono">6 - (-3) = 9</p>
            <p className="text-indigo-100 text-sm">Me ubico en 6. La resta (-) dice "haz lo contrario". El (-3) dice "Retroceder 3". ¿Qué es lo contrario a retroceder? <strong className="bg-white text-indigo-900 px-2 py-0.5 rounded uppercase font-black ml-1">¡Avanzar 3!</strong></p>
          </div>
        </div>

        <div className="bg-slate-800 text-white p-6 rounded-3xl border-l-8 border-rose-500">
          <h4 className="text-xl font-black text-rose-400 mb-3 tracking-widest uppercase text-sm">La Lógica del Lenguaje</h4>
          <p className="text-slate-300 font-medium leading-relaxed">
            "Menos por menos es más" no es magia, es Lógica Proposicional. 
            Si dices: <em>"Tú <strong>NO</strong> eres <strong>IRRESPONSABLE</strong>"</em> (Doble negación).<br/>
            Se convierte en una afirmación positiva: <em>"Tú eres <strong>Responsable</strong>"</em>.
          </p>
        </div>
      </div>
    )
  }
];
