export interface ModuleDef {
  id: number;
  title: string;
  description: string;
  icon: string; // emoji for now, or lucide icon name
}

export const modulesData: ModuleDef[] = [
  {
    id: 1,
    title: "El Origen de los Números",
    description: "Conoce los Números Naturales y cómo nacieron de la necesidad de contar.",
    icon: "🌱"
  },
  {
    id: 2,
    title: "Contando el Mundo",
    description: "Practica tu intuición numérica contando elementos a tu alrededor.",
    icon: "🔢"
  },
  {
    id: 3,
    title: "La Suma y el Algoritmo",
    description: "Aprende qué es un algoritmo y supera el reto de la suma de 10 dígitos.",
    icon: "➕"
  },
  {
    id: 4,
    title: "La Resta: Deshaciendo Caminos",
    description: "Comprende la resta como el proceso inverso de la suma.",
    icon: "➖"
  },
  {
    id: 5,
    title: "Multiplicación Rápida",
    description: "Descubre cómo la multiplicación te salva de sumar muchas veces.",
    icon: "✖️"
  },
  {
    id: 6,
    title: "El Reparto Justo",
    description: "Aprende el algoritmo de la división para repartir cantidades equitativamente.",
    icon: "➗"
  },
  {
    id: 7,
    title: "Resolviendo la Vida Real",
    description: "Usa lo aprendido para resolver problemas de comercio y construcción.",
    icon: "🏗️"
  },
  {
    id: 8,
    title: "El Nacimiento de los Enteros",
    description: "¿Qué pasa si debemos dinero o hace mucho frío? Descubre los números negativos.",
    icon: "❄️"
  },
  {
    id: 9,
    title: "Suma y Resta en la Recta",
    description: "Domina el movimiento en la recta numérica hacia positivos y negativos.",
    icon: "🛤️"
  },
  {
    id: 10,
    title: "Multiplicando Enteros",
    description: "Aprende la regla de los signos para la multiplicación.",
    icon: "⚔️"
  },
  {
    id: 11,
    title: "Dividiendo Enteros",
    description: "Aplica la lógica de los signos también en la división.",
    icon: "🛡️"
  },
  {
    id: 12,
    title: "El Desafío PAPOMUDAS I",
    description: "Combina operaciones simples siguiendo el orden correcto.",
    icon: "🧩"
  },
  {
    id: 13,
    title: "El Desafío PAPOMUDAS II",
    description: "Enfrenta operaciones complejas con paréntesis y diferentes signos.",
    icon: "🔥"
  },
  {
    id: 14,
    title: "Maestría de Signos",
    description: "Ejercicios de alta complejidad para pulir tus habilidades.",
    icon: "👑"
  },
  {
    id: 15,
    title: "La Gran Batalla Final",
    description: "Demuestra que eres el maestro absoluto de los números enteros.",
    icon: "🐉"
  }
];
