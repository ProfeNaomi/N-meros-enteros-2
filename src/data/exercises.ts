export interface Exercise {
  id: number;
  type: 'input' | 'multiple_choice';
  options?: number[];
  difficulty: string;
  question: string;
  steps: string[];
  answer: number;
}

export const exercises: Exercise[] = [
  {
    "id": 1,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "1 + 9",
    "steps": [
      "Planteamos la operación: 1 + 9",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 10"
    ],
    "answer": 10
  },
  {
    "id": 2,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "5 + 4",
    "steps": [
      "Planteamos la operación: 5 + 4",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 9"
    ],
    "answer": 9
  },
  {
    "id": 3,
    "type": "multiple_choice",
    "options": [
      -1,
      9,
      0,
      3
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "2 + 1",
    "steps": [
      "Planteamos la operación: 2 + 1",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 3"
    ],
    "answer": 3
  },
  {
    "id": 4,
    "type": "multiple_choice",
    "options": [
      10,
      7,
      -3,
      2
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "15 - 8",
    "steps": [
      "Planteamos la operación: 15 - 8",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 7"
    ],
    "answer": 7
  },
  {
    "id": 5,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "11 + 4",
    "steps": [
      "Planteamos la operación: 11 + 4",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 15"
    ],
    "answer": 15
  },
  {
    "id": 6,
    "type": "multiple_choice",
    "options": [
      17,
      8,
      6,
      -1
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "12 - 4",
    "steps": [
      "Planteamos la operación: 12 - 4",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 8"
    ],
    "answer": 8
  },
  {
    "id": 7,
    "type": "multiple_choice",
    "options": [
      16,
      15,
      24,
      25
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "18 - 3",
    "steps": [
      "Planteamos la operación: 18 - 3",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 15"
    ],
    "answer": 15
  },
  {
    "id": 8,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "8 + 10",
    "steps": [
      "Planteamos la operación: 8 + 10",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 18"
    ],
    "answer": 18
  },
  {
    "id": 9,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "13 - 4",
    "steps": [
      "Planteamos la operación: 13 - 4",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 9"
    ],
    "answer": 9
  },
  {
    "id": 10,
    "type": "multiple_choice",
    "options": [
      7,
      4,
      2,
      6
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "12 - 6",
    "steps": [
      "Planteamos la operación: 12 - 6",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 6"
    ],
    "answer": 6
  },
  {
    "id": 11,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "15 - 6",
    "steps": [
      "Planteamos la operación: 15 - 6",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 9"
    ],
    "answer": 9
  },
  {
    "id": 12,
    "type": "multiple_choice",
    "options": [
      1,
      12,
      10,
      7
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "18 - 8",
    "steps": [
      "Planteamos la operación: 18 - 8",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 10"
    ],
    "answer": 10
  },
  {
    "id": 13,
    "type": "multiple_choice",
    "options": [
      19,
      3,
      9,
      13
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "16 - 7",
    "steps": [
      "Planteamos la operación: 16 - 7",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 9"
    ],
    "answer": 9
  },
  {
    "id": 14,
    "type": "multiple_choice",
    "options": [
      6,
      2,
      5,
      -1
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "19 - 14",
    "steps": [
      "Planteamos la operación: 19 - 14",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 5"
    ],
    "answer": 5
  },
  {
    "id": 15,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "6 - 5",
    "steps": [
      "Planteamos la operación: 6 - 5",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 1"
    ],
    "answer": 1
  },
  {
    "id": 16,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "13 - 13",
    "steps": [
      "Planteamos la operación: 13 - 13",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 0"
    ],
    "answer": 0
  },
  {
    "id": 17,
    "type": "multiple_choice",
    "options": [
      29,
      26,
      19,
      17
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "18 + 1",
    "steps": [
      "Planteamos la operación: 18 + 1",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 19"
    ],
    "answer": 19
  },
  {
    "id": 18,
    "type": "multiple_choice",
    "options": [
      16,
      19,
      27,
      21
    ],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "6 + 15",
    "steps": [
      "Planteamos la operación: 6 + 15",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 21"
    ],
    "answer": 21
  },
  {
    "id": 19,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "5 + 12",
    "steps": [
      "Planteamos la operación: 5 + 12",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 17"
    ],
    "answer": 17
  },
  {
    "id": 20,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 1: Números Naturales",
    "question": "20 - 11",
    "steps": [
      "Planteamos la operación: 20 - 11",
      "Resolvemos directamente con números naturales.",
      "Resultado final: 9"
    ],
    "answer": 9
  },
  {
    "id": 21,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-12 - 14 - (-4)",
    "steps": [
      "-12 - 14 - (-4)",
      "Paso 1 (Signos): -12 - 14 - (-4)",
      "Paso 2 (Izquierda a Derecha): -26 - (-4)",
      "Resultado final: -22"
    ],
    "answer": -22
  },
  {
    "id": 22,
    "type": "multiple_choice",
    "options": [
      19,
      21,
      14,
      6
    ],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-8 - (-14) - (-8)",
    "steps": [
      "-8 - (-14) - (-8)",
      "Paso 1 (Signos): -8 + 14 - (-8)",
      "Paso 2 (Izquierda a Derecha): 6 - (-8)",
      "Resultado final: 14"
    ],
    "answer": 14
  },
  {
    "id": 23,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-7 - 1 - 12",
    "steps": [
      "-7 - 1 - 12",
      "Paso 1 (Signos): -7 - 1 - 12",
      "Paso 2 (Izquierda a Derecha): -8 - 12",
      "Resultado final: -20"
    ],
    "answer": -20
  },
  {
    "id": 24,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "7 - (-6) - (-3)",
    "steps": [
      "7 - (-6) - (-3)",
      "Paso 1 (Signos): 7 + 6 - (-3)",
      "Paso 2 (Izquierda a Derecha): 13 - (-3)",
      "Resultado final: 16"
    ],
    "answer": 16
  },
  {
    "id": 25,
    "type": "multiple_choice",
    "options": [
      20,
      13,
      21,
      3
    ],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "13 + 1 + (-1)",
    "steps": [
      "13 + 1 + (-1)",
      "Paso 1 (Signos): 13 + 1 + (-1)",
      "Paso 2 (Izquierda a Derecha): 14 + (-1)",
      "Resultado final: 13"
    ],
    "answer": 13
  },
  {
    "id": 26,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-13 + 7 + 5",
    "steps": [
      "-13 + 7 + 5",
      "Paso 1 (Signos): -13 + 7 + 5",
      "Paso 2 (Izquierda a Derecha): -6 + 5",
      "Resultado final: -1"
    ],
    "answer": -1
  },
  {
    "id": 27,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "12 - (-5) + (-13)",
    "steps": [
      "12 - (-5) + (-13)",
      "Paso 1 (Signos): 12 + 5 + (-13)",
      "Paso 2 (Izquierda a Derecha): 17 + (-13)",
      "Resultado final: 4"
    ],
    "answer": 4
  },
  {
    "id": 28,
    "type": "multiple_choice",
    "options": [
      5,
      0,
      8,
      -3
    ],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-9 - 2 - (-11)",
    "steps": [
      "-9 - 2 - (-11)",
      "Paso 1 (Signos): -9 - 2 - (-11)",
      "Paso 2 (Izquierda a Derecha): -11 - (-11)",
      "Resultado final: 0"
    ],
    "answer": 0
  },
  {
    "id": 29,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-12 + 6 + (-2)",
    "steps": [
      "-12 + 6 + (-2)",
      "Paso 1 (Signos): -12 + 6 + (-2)",
      "Paso 2 (Izquierda a Derecha): -6 + (-2)",
      "Resultado final: -8"
    ],
    "answer": -8
  },
  {
    "id": 30,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "6 + 5 + 5",
    "steps": [
      "6 + 5 + 5",
      "Paso 1 (Signos): 6 + 5 + 5",
      "Paso 2 (Izquierda a Derecha): 11 + 5",
      "Resultado final: 16"
    ],
    "answer": 16
  },
  {
    "id": 31,
    "type": "multiple_choice",
    "options": [
      10,
      4,
      13,
      14
    ],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "10 + 12 + (-12)",
    "steps": [
      "10 + 12 + (-12)",
      "Paso 1 (Signos): 10 + 12 + (-12)",
      "Paso 2 (Izquierda a Derecha): 22 + (-12)",
      "Resultado final: 10"
    ],
    "answer": 10
  },
  {
    "id": 32,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "12 + 14 - (-13)",
    "steps": [
      "12 + 14 - (-13)",
      "Paso 1 (Signos): 12 + 14 - (-13)",
      "Paso 2 (Izquierda a Derecha): 26 - (-13)",
      "Resultado final: 39"
    ],
    "answer": 39
  },
  {
    "id": 33,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-14 - 5 - 2",
    "steps": [
      "-14 - 5 - 2",
      "Paso 1 (Signos): -14 - 5 - 2",
      "Paso 2 (Izquierda a Derecha): -19 - 2",
      "Resultado final: -21"
    ],
    "answer": -21
  },
  {
    "id": 34,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-10 + (-2) - 0",
    "steps": [
      "-10 + (-2) - 0",
      "Paso 1 (Signos): -10 - 2 - 0",
      "Paso 2 (Izquierda a Derecha): -12 - 0",
      "Resultado final: -12"
    ],
    "answer": -12
  },
  {
    "id": 35,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-10 - (-3) + (-15)",
    "steps": [
      "-10 - (-3) + (-15)",
      "Paso 1 (Signos): -10 + 3 + (-15)",
      "Paso 2 (Izquierda a Derecha): -7 + (-15)",
      "Resultado final: -22"
    ],
    "answer": -22
  },
  {
    "id": 36,
    "type": "multiple_choice",
    "options": [
      -6,
      -11,
      -17,
      -4
    ],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "-6 - (-2) - 7",
    "steps": [
      "-6 - (-2) - 7",
      "Paso 1 (Signos): -6 + 2 - 7",
      "Paso 2 (Izquierda a Derecha): -4 - 7",
      "Resultado final: -11"
    ],
    "answer": -11
  },
  {
    "id": 37,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "3 + 8 + 2",
    "steps": [
      "3 + 8 + 2",
      "Paso 1 (Signos): 3 + 8 + 2",
      "Paso 2 (Izquierda a Derecha): 11 + 2",
      "Resultado final: 13"
    ],
    "answer": 13
  },
  {
    "id": 38,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "3 - 0 - 1",
    "steps": [
      "3 - 0 - 1",
      "Paso 1 (Signos): 3 - 0 - 1",
      "Paso 2 (Izquierda a Derecha): 3 - 1",
      "Resultado final: 2"
    ],
    "answer": 2
  },
  {
    "id": 39,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "15 - 1 + (-13)",
    "steps": [
      "15 - 1 + (-13)",
      "Paso 1 (Signos): 15 - 1 + (-13)",
      "Paso 2 (Izquierda a Derecha): 14 + (-13)",
      "Resultado final: 1"
    ],
    "answer": 1
  },
  {
    "id": 40,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 2: Números Enteros",
    "question": "6 + 12 - (-8)",
    "steps": [
      "6 + 12 - (-8)",
      "Paso 1 (Signos): 6 + 12 - (-8)",
      "Paso 2 (Izquierda a Derecha): 18 - (-8)",
      "Resultado final: 26"
    ],
    "answer": 26
  },
  {
    "id": 41,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "8 + 4 * (-5) - 9",
    "steps": [
      "8 + 4 * (-5) - 9",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "4 * (-5) = -20",
      "La expresión queda: 8 + (-20) - 9",
      "Suma: 8 + (-20) = -12",
      "Resta final: -12 - 9 = -21"
    ],
    "answer": -21
  },
  {
    "id": 42,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "3 + 5 * 4 - 8",
    "steps": [
      "3 + 5 * 4 - 8",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "5 * 4 = 20",
      "La expresión queda: 3 + 20 - 8",
      "Suma: 3 + 20 = 23",
      "Resta final: 23 - 8 = 15"
    ],
    "answer": 15
  },
  {
    "id": 43,
    "type": "multiple_choice",
    "options": [
      -12,
      -10,
      -14,
      -15
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-2 + (-2) * 5 - 0",
    "steps": [
      "-2 + (-2) * 5 - 0",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-2) * 5 = -10",
      "La expresión queda: -2 + (-10) - 0",
      "Suma: -2 + (-10) = -12",
      "Resta final: -12 - 0 = -12"
    ],
    "answer": -12
  },
  {
    "id": 44,
    "type": "multiple_choice",
    "options": [
      25,
      9,
      24,
      16
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "0 + (-4) * (-5) - 4",
    "steps": [
      "0 + (-4) * (-5) - 4",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-4) * (-5) = 20",
      "La expresión queda: 0 + 20 - 4",
      "Suma: 0 + 20 = 20",
      "Resta final: 20 - 4 = 16"
    ],
    "answer": 16
  },
  {
    "id": 45,
    "type": "multiple_choice",
    "options": [
      -3,
      -2,
      -4,
      -8
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-6 + 0 * (-4) - (-3)",
    "steps": [
      "-6 + 0 * (-4) - (-3)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "0 * (-4) = 0",
      "La expresión queda: -6 + 0 - (-3)",
      "Suma: -6 + 0 = -6",
      "Resta final: -6 - (-3) = -3"
    ],
    "answer": -3
  },
  {
    "id": 46,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "7 + (-1) * 5 - (-7)",
    "steps": [
      "7 + (-1) * 5 - (-7)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-1) * 5 = -5",
      "La expresión queda: 7 + (-5) - (-7)",
      "Suma: 7 + (-5) = 2",
      "Resta final: 2 - (-7) = 9"
    ],
    "answer": 9
  },
  {
    "id": 47,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-2 + (-4) * (-4) - 7",
    "steps": [
      "-2 + (-4) * (-4) - 7",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-4) * (-4) = 16",
      "La expresión queda: -2 + 16 - 7",
      "Suma: -2 + 16 = 14",
      "Resta final: 14 - 7 = 7"
    ],
    "answer": 7
  },
  {
    "id": 48,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-2 + (-1) * 4 - (-4)",
    "steps": [
      "-2 + (-1) * 4 - (-4)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-1) * 4 = -4",
      "La expresión queda: -2 + (-4) - (-4)",
      "Suma: -2 + (-4) = -6",
      "Resta final: -6 - (-4) = -2"
    ],
    "answer": -2
  },
  {
    "id": 49,
    "type": "multiple_choice",
    "options": [
      28,
      29,
      21,
      23
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-4 + 5 * 5 - (-2)",
    "steps": [
      "-4 + 5 * 5 - (-2)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "5 * 5 = 25",
      "La expresión queda: -4 + 25 - (-2)",
      "Suma: -4 + 25 = 21",
      "Resta final: 21 - (-2) = 23"
    ],
    "answer": 23
  },
  {
    "id": 50,
    "type": "multiple_choice",
    "options": [
      -3,
      7,
      -5,
      -8
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-9 + (-5) * 0 - (-6)",
    "steps": [
      "-9 + (-5) * 0 - (-6)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-5) * 0 = 0",
      "La expresión queda: -9 + 0 - (-6)",
      "Suma: -9 + 0 = -9",
      "Resta final: -9 - (-6) = -3"
    ],
    "answer": -3
  },
  {
    "id": 51,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-7 + (-4) * (-3) - 7",
    "steps": [
      "-7 + (-4) * (-3) - 7",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-4) * (-3) = 12",
      "La expresión queda: -7 + 12 - 7",
      "Suma: -7 + 12 = 5",
      "Resta final: 5 - 7 = -2"
    ],
    "answer": -2
  },
  {
    "id": 52,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "1 + 4 * 3 - (-6)",
    "steps": [
      "1 + 4 * 3 - (-6)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "4 * 3 = 12",
      "La expresión queda: 1 + 12 - (-6)",
      "Suma: 1 + 12 = 13",
      "Resta final: 13 - (-6) = 19"
    ],
    "answer": 19
  },
  {
    "id": 53,
    "type": "multiple_choice",
    "options": [
      -6,
      -2,
      -1,
      -11
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-6 + (-5) * (-1) - 1",
    "steps": [
      "-6 + (-5) * (-1) - 1",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-5) * (-1) = 5",
      "La expresión queda: -6 + 5 - 1",
      "Suma: -6 + 5 = -1",
      "Resta final: -1 - 1 = -2"
    ],
    "answer": -2
  },
  {
    "id": 54,
    "type": "multiple_choice",
    "options": [
      12,
      14,
      20,
      17
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "7 + 1 * 4 - (-6)",
    "steps": [
      "7 + 1 * 4 - (-6)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "1 * 4 = 4",
      "La expresión queda: 7 + 4 - (-6)",
      "Suma: 7 + 4 = 11",
      "Resta final: 11 - (-6) = 17"
    ],
    "answer": 17
  },
  {
    "id": 55,
    "type": "multiple_choice",
    "options": [
      -2,
      12,
      7,
      9
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-3 + (-1) * (-3) - (-7)",
    "steps": [
      "-3 + (-1) * (-3) - (-7)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-1) * (-3) = 3",
      "La expresión queda: -3 + 3 - (-7)",
      "Suma: -3 + 3 = 0",
      "Resta final: 0 - (-7) = 7"
    ],
    "answer": 7
  },
  {
    "id": 56,
    "type": "multiple_choice",
    "options": [
      11,
      15,
      9,
      13
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-1 + (-2) * (-2) - (-10)",
    "steps": [
      "-1 + (-2) * (-2) - (-10)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "(-2) * (-2) = 4",
      "La expresión queda: -1 + 4 - (-10)",
      "Suma: -1 + 4 = 3",
      "Resta final: 3 - (-10) = 13"
    ],
    "answer": 13
  },
  {
    "id": 57,
    "type": "multiple_choice",
    "options": [
      12,
      22,
      14,
      9
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "7 + 0 * (-5) - (-7)",
    "steps": [
      "7 + 0 * (-5) - (-7)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "0 * (-5) = 0",
      "La expresión queda: 7 + 0 - (-7)",
      "Suma: 7 + 0 = 7",
      "Resta final: 7 - (-7) = 14"
    ],
    "answer": 14
  },
  {
    "id": 58,
    "type": "multiple_choice",
    "options": [
      -15,
      -8,
      -6,
      -2
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "1 + 0 * 1 - 9",
    "steps": [
      "1 + 0 * 1 - 9",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "0 * 1 = 0",
      "La expresión queda: 1 + 0 - 9",
      "Suma: 1 + 0 = 1",
      "Resta final: 1 - 9 = -8"
    ],
    "answer": -8
  },
  {
    "id": 59,
    "type": "multiple_choice",
    "options": [
      3,
      4,
      -5,
      6
    ],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-10 + 3 * 3 - (-4)",
    "steps": [
      "-10 + 3 * 3 - (-4)",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "3 * 3 = 9",
      "La expresión queda: -10 + 9 - (-4)",
      "Suma: -10 + 9 = -1",
      "Resta final: -1 - (-4) = 3"
    ],
    "answer": 3
  },
  {
    "id": 60,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 3: PAPOMUDAS (4 elementos)",
    "question": "-1 + 3 * (-1) - 3",
    "steps": [
      "-1 + 3 * (-1) - 3",
      "Prioridad PAPOMUDAS: Primero la multiplicación.",
      "3 * (-1) = -3",
      "La expresión queda: -1 + (-3) - 3",
      "Suma: -1 + (-3) = -4",
      "Resta final: -4 - 3 = -7"
    ],
    "answer": -7
  },
  {
    "id": 61,
    "type": "multiple_choice",
    "options": [
      7,
      3,
      -1,
      9
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "1 - (-1) + 3 - (-3) + (-2) + 1 + 5 - 1 - 5 + (-3)",
    "steps": [
      "1 - (-1) + 3 - (-3) + (-2) + 1 + 5 - 1 - 5 + (-3)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 3"
    ],
    "answer": 3
  },
  {
    "id": 62,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-1 + 3 + 5 + 5 + 4 + 0 - (-4) + (-2) + 5 - (-1)",
    "steps": [
      "-1 + 3 + 5 + 5 + 4 + 0 - (-4) + (-2) + 5 - (-1)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 24"
    ],
    "answer": 24
  },
  {
    "id": 63,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "1 + 2 - 1 - (-2) + (-3) + 5 - (-5) + (-4) - 1 - (-2)",
    "steps": [
      "1 + 2 - 1 - (-2) + (-3) + 5 - (-5) + (-4) - 1 - (-2)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 8"
    ],
    "answer": 8
  },
  {
    "id": 64,
    "type": "multiple_choice",
    "options": [
      -17,
      -15,
      -9,
      -2
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "2 - 4 - 3 + 1 - 3 + 2 + (-3) + 2 - 2 + (-1)",
    "steps": [
      "2 - 4 - 3 + 1 - 3 + 2 + (-3) + 2 - 2 + (-1)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -9"
    ],
    "answer": -9
  },
  {
    "id": 65,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-2 - (-4) + 1 - 1 - 0 + 3 - 2 - 1 + (-5) - (-2)",
    "steps": [
      "-2 - (-4) + 1 - 1 - 0 + 3 - 2 - 1 + (-5) - (-2)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -1"
    ],
    "answer": -1
  },
  {
    "id": 66,
    "type": "multiple_choice",
    "options": [
      -10,
      2,
      8,
      0
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "1 + 1 + 3 - 3 - 4 - (-2) - 2 - (-2) - (-1) - 1",
    "steps": [
      "1 + 1 + 3 - 3 - 4 - (-2) - 2 - (-2) - (-1) - 1",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 0"
    ],
    "answer": 0
  },
  {
    "id": 67,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "2 - (-3) + (-5) - (-1) - 1 + 0 + (-2) + 2 - 0 - 0",
    "steps": [
      "2 - (-3) + (-5) - (-1) - 1 + 0 + (-2) + 2 - 0 - 0",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 0"
    ],
    "answer": 0
  },
  {
    "id": 68,
    "type": "multiple_choice",
    "options": [
      -18,
      -12,
      -16,
      -11
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-2 + 5 + (-4) - 5 - (-5) + (-5) - (-2) - (-2) + (-5) - 4",
    "steps": [
      "-2 + 5 + (-4) - 5 - (-5) + (-5) - (-2) - (-2) + (-5) - 4",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -11"
    ],
    "answer": -11
  },
  {
    "id": 69,
    "type": "multiple_choice",
    "options": [
      22,
      4,
      12,
      18
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "4 - 5 + 1 - 1 - (-2) - (-4) - 4 + 5 - (-2) - (-4)",
    "steps": [
      "4 - 5 + 1 - 1 - (-2) - (-4) - 4 + 5 - (-2) - (-4)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 12"
    ],
    "answer": 12
  },
  {
    "id": 70,
    "type": "multiple_choice",
    "options": [
      -21,
      -23,
      -17,
      -29
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-4 + 1 - 0 - 5 + 2 + (-3) - 1 + (-3) - 3 - 5",
    "steps": [
      "-4 + 1 - 0 - 5 + 2 + (-3) - 1 + (-3) - 3 - 5",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -21"
    ],
    "answer": -21
  },
  {
    "id": 71,
    "type": "multiple_choice",
    "options": [
      6,
      1,
      0,
      -4
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-5 - 2 - 0 + (-3) + 2 - (-2) + 0 - (-1) + 0 - (-1)",
    "steps": [
      "-5 - 2 - 0 + (-3) + 2 - (-2) + 0 - (-1) + 0 - (-1)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -4"
    ],
    "answer": -4
  },
  {
    "id": 72,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "1 + (-2) - (-1) + 5 - 4 + 0 + 2 + 3 + 3 + 0",
    "steps": [
      "1 + (-2) - (-1) + 5 - 4 + 0 + 2 + 3 + 3 + 0",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 9"
    ],
    "answer": 9
  },
  {
    "id": 73,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-2 + (-2) + 2 + (-1) - 4 + 3 + 4 + (-1) + (-4) - (-2)",
    "steps": [
      "-2 + (-2) + 2 + (-1) - 4 + 3 + 4 + (-1) + (-4) - (-2)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -3"
    ],
    "answer": -3
  },
  {
    "id": 74,
    "type": "multiple_choice",
    "options": [
      -13,
      -11,
      -18,
      -10
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-4 + (-5) - 4 + (-1) + 2 + 2 - 2 - 0 + (-3) - (-5)",
    "steps": [
      "-4 + (-5) - 4 + (-1) + 2 + 2 - 2 - 0 + (-3) - (-5)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -10"
    ],
    "answer": -10
  },
  {
    "id": 75,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "3 + 1 - 2 + 2 - (-1) - 4 + 1 + (-1) + 4 - 4",
    "steps": [
      "3 + 1 - 2 + 2 - (-1) - 4 + 1 + (-1) + 4 - 4",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 1"
    ],
    "answer": 1
  },
  {
    "id": 76,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "-5 - 1 + 2 - 4 - 2 - (-1) - (-5) - (-2) - (-1) + (-1)",
    "steps": [
      "-5 - 1 + 2 - 4 - 2 - (-1) - (-5) - (-2) - (-1) + (-1)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -2"
    ],
    "answer": -2
  },
  {
    "id": 77,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "5 - (-3) + (-1) + (-3) + (-4) + (-5) + (-3) - (-1) + 4 - 4",
    "steps": [
      "5 - (-3) + (-1) + (-3) + (-4) + (-5) + (-3) - (-1) + 4 - 4",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -7"
    ],
    "answer": -7
  },
  {
    "id": 78,
    "type": "multiple_choice",
    "options": [
      -15,
      -10,
      -18,
      -8
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "0 - 4 - (-1) + (-5) + (-4) - (-2) + 5 - 4 - 4 + (-5)",
    "steps": [
      "0 - 4 - (-1) + (-5) + (-4) - (-2) + 5 - 4 - 4 + (-5)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -18"
    ],
    "answer": -18
  },
  {
    "id": 79,
    "type": "multiple_choice",
    "options": [
      -21,
      -4,
      -11,
      -7
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "1 - 0 + 0 - 5 + (-4) + (-3) + 0 + 1 - 2 - (-1)",
    "steps": [
      "1 - 0 + 0 - 5 + (-4) + (-3) + 0 + 1 - 2 - (-1)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: -11"
    ],
    "answer": -11
  },
  {
    "id": 80,
    "type": "multiple_choice",
    "options": [
      8,
      13,
      16,
      9
    ],
    "difficulty": "Nivel 4: Grandes Operaciones",
    "question": "4 + 2 - 5 + 2 - (-5) - (-2) + (-1) + 3 - (-3) - (-1)",
    "steps": [
      "4 + 2 - 5 + 2 - (-5) - (-2) + (-1) + 3 - (-3) - (-1)",
      "Resolvemos de izquierda a derecha manejando los signos.",
      "Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.",
      "Resultado final: 16"
    ],
    "answer": 16
  },
  {
    "id": 81,
    "type": "multiple_choice",
    "options": [
      -398,
      -403,
      -401,
      -396
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Un submarino estaba a -351 metros de profundidad (negativo). Luego ascendió 180 metros y finalmente descendió 230 metros. ¿A qué profundidad se encuentra ahora?",
    "steps": [
      "Un submarino estaba a -351 metros de profundidad (negativo). Luego ascendió 180 metros y finalmente descendió 230 metros. ¿A qué profundidad se encuentra ahora?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -351 + 180 - 230",
      "Resultado final: -401"
    ],
    "answer": -401
  },
  {
    "id": 82,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de -4°C. Al mediodía subió 14°C, y en la noche bajó 9°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de -4°C. Al mediodía subió 14°C, y en la noche bajó 9°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -4 + 14 - 9",
      "Resultado final: 1"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de 3°C. Al mediodía subió 10°C, y en la noche bajó 13°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de 3°C. Al mediodía subió 10°C, y en la noche bajó 13°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 3 + 10 - 13",
      "Resultado final: 0"
    ],
    "answer": 0
  },
  {
    "id": 84,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de -1°C. Al mediodía subió 14°C, y en la noche bajó 20°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de -1°C. Al mediodía subió 14°C, y en la noche bajó 20°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -1 + 14 - 20",
      "Resultado final: -7"
    ],
    "answer": -7
  },
  {
    "id": 85,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de 5°C. Al mediodía subió 10°C, y en la noche bajó 15°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de 5°C. Al mediodía subió 10°C, y en la noche bajó 15°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 5 + 10 - 15",
      "Resultado final: 0"
    ],
    "answer": 0
  },
  {
    "id": 86,
    "type": "multiple_choice",
    "options": [
      -2,
      4,
      -4,
      -7
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de 0°C. Al mediodía subió 8°C, y en la noche bajó 12°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de 0°C. Al mediodía subió 8°C, y en la noche bajó 12°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 0 + 8 - 12",
      "Resultado final: -4"
    ],
    "answer": -4
  },
  {
    "id": 87,
    "type": "multiple_choice",
    "options": [
      -382,
      -366,
      -371,
      -376
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Un submarino estaba a -305 metros de profundidad (negativo). Luego ascendió 148 metros y finalmente descendió 219 metros. ¿A qué profundidad se encuentra ahora?",
    "steps": [
      "Un submarino estaba a -305 metros de profundidad (negativo). Luego ascendió 148 metros y finalmente descendió 219 metros. ¿A qué profundidad se encuentra ahora?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -305 + 148 - 219",
      "Resultado final: -376"
    ],
    "answer": -376
  },
  {
    "id": 88,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de -7°C. Al mediodía subió 13°C, y en la noche bajó 19°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de -7°C. Al mediodía subió 13°C, y en la noche bajó 19°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -7 + 13 - 19",
      "Resultado final: -13"
    ],
    "answer": -13
  },
  {
    "id": 89,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Un submarino estaba a -427 metros de profundidad (negativo). Luego ascendió 154 metros y finalmente descendió 272 metros. ¿A qué profundidad se encuentra ahora?",
    "steps": [
      "Un submarino estaba a -427 metros de profundidad (negativo). Luego ascendió 154 metros y finalmente descendió 272 metros. ¿A qué profundidad se encuentra ahora?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -427 + 154 - 272",
      "Resultado final: -545"
    ],
    "answer": -545
  },
  {
    "id": 90,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Juan tenía 2923 pesos en su cuenta. Luego depositó 1042 pesos, pero el banco le cobró 273 pesos por mantenimiento. ¿Cuál es su saldo final?",
    "steps": [
      "Juan tenía 2923 pesos en su cuenta. Luego depositó 1042 pesos, pero el banco le cobró 273 pesos por mantenimiento. ¿Cuál es su saldo final?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 2923 + 1042 - 273",
      "Resultado final: 3692"
    ],
    "answer": 3692
  },
  {
    "id": 91,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de 2°C. Al mediodía subió 10°C, y en la noche bajó 20°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de 2°C. Al mediodía subió 10°C, y en la noche bajó 20°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 2 + 10 - 20",
      "Resultado final: -8"
    ],
    "answer": -8
  },
  {
    "id": 92,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Un submarino estaba a -465 metros de profundidad (negativo). Luego ascendió 110 metros y finalmente descendió 211 metros. ¿A qué profundidad se encuentra ahora?",
    "steps": [
      "Un submarino estaba a -465 metros de profundidad (negativo). Luego ascendió 110 metros y finalmente descendió 211 metros. ¿A qué profundidad se encuentra ahora?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -465 + 110 - 211",
      "Resultado final: -566"
    ],
    "answer": -566
  },
  {
    "id": 93,
    "type": "multiple_choice",
    "options": [
      -3695,
      -3691,
      -3702,
      -3685
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Juan tenía -4058 pesos en su cuenta. Luego depositó 685 pesos, pero el banco le cobró 322 pesos por mantenimiento. ¿Cuál es su saldo final?",
    "steps": [
      "Juan tenía -4058 pesos en su cuenta. Luego depositó 685 pesos, pero el banco le cobró 322 pesos por mantenimiento. ¿Cuál es su saldo final?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -4058 + 685 - 322",
      "Resultado final: -3695"
    ],
    "answer": -3695
  },
  {
    "id": 94,
    "type": "input",
    "options": [],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Juan tenía 2328 pesos en su cuenta. Luego depositó 614 pesos, pero el banco le cobró 250 pesos por mantenimiento. ¿Cuál es su saldo final?",
    "steps": [
      "Juan tenía 2328 pesos en su cuenta. Luego depositó 614 pesos, pero el banco le cobró 250 pesos por mantenimiento. ¿Cuál es su saldo final?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 2328 + 614 - 250",
      "Resultado final: 2692"
    ],
    "answer": 2692
  },
  {
    "id": 95,
    "type": "multiple_choice",
    "options": [
      -8,
      -16,
      -21,
      -24
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de -6°C. Al mediodía subió 8°C, y en la noche bajó 18°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de -6°C. Al mediodía subió 8°C, y en la noche bajó 18°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -6 + 8 - 18",
      "Resultado final: -16"
    ],
    "answer": -16
  },
  {
    "id": 96,
    "type": "multiple_choice",
    "options": [
      -476,
      -486,
      -482,
      -488
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Un submarino estaba a -427 metros de profundidad (negativo). Luego ascendió 109 metros y finalmente descendió 168 metros. ¿A qué profundidad se encuentra ahora?",
    "steps": [
      "Un submarino estaba a -427 metros de profundidad (negativo). Luego ascendió 109 metros y finalmente descendió 168 metros. ¿A qué profundidad se encuentra ahora?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -427 + 109 - 168",
      "Resultado final: -486"
    ],
    "answer": -486
  },
  {
    "id": 97,
    "type": "multiple_choice",
    "options": [
      -18,
      -17,
      -10,
      -19
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de -5°C. Al mediodía subió 6°C, y en la noche bajó 19°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de -5°C. Al mediodía subió 6°C, y en la noche bajó 19°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -5 + 6 - 19",
      "Resultado final: -18"
    ],
    "answer": -18
  },
  {
    "id": 98,
    "type": "multiple_choice",
    "options": [
      -13,
      -20,
      -11,
      -16
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "La temperatura a las 8 AM era de -4°C. Al mediodía subió 11°C, y en la noche bajó 20°C. ¿Cuál fue la temperatura en la noche?",
    "steps": [
      "La temperatura a las 8 AM era de -4°C. Al mediodía subió 11°C, y en la noche bajó 20°C. ¿Cuál fue la temperatura en la noche?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: -4 + 11 - 20",
      "Resultado final: -13"
    ],
    "answer": -13
  },
  {
    "id": 99,
    "type": "multiple_choice",
    "options": [
      5953,
      5945,
      5935,
      5936
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Juan tenía 4399 pesos en su cuenta. Luego depositó 1848 pesos, pero el banco le cobró 302 pesos por mantenimiento. ¿Cuál es su saldo final?",
    "steps": [
      "Juan tenía 4399 pesos en su cuenta. Luego depositó 1848 pesos, pero el banco le cobró 302 pesos por mantenimiento. ¿Cuál es su saldo final?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 4399 + 1848 - 302",
      "Resultado final: 5945"
    ],
    "answer": 5945
  },
  {
    "id": 100,
    "type": "multiple_choice",
    "options": [
      4072,
      4089,
      4073,
      4079
    ],
    "difficulty": "Nivel 5: Problemas Contextualizados",
    "question": "Juan tenía 3607 pesos en su cuenta. Luego depositó 889 pesos, pero el banco le cobró 417 pesos por mantenimiento. ¿Cuál es su saldo final?",
    "steps": [
      "Juan tenía 3607 pesos en su cuenta. Luego depositó 889 pesos, pero el banco le cobró 417 pesos por mantenimiento. ¿Cuál es su saldo final?",
      "Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).",
      "Operación: 3607 + 889 - 417",
      "Resultado final: 4079"
    ],
    "answer": 4079
  }
];
