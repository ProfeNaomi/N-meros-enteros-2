import random
import json

random.seed(42)

def generate_exercises():
    exercises = []
    
    # Levels:
    # 1. Suma básica de enteros (1-20)
    # 2. Resta básica de enteros (21-40)
    # 3. Suma y resta combinada (41-60)
    # 4. Multiplicación y división (61-80)
    # 5. Operatoria combinada PAPOMUDAS (81-100)

    for i in range(1, 101):
        question = ""
        steps = []
        answer = 0
        difficulty = ""

        if i <= 20:
            # Suma de enteros
            difficulty = "Nivel 1: Suma Básica"
            a = random.randint(-20, 20)
            b = random.randint(-20, 20)
            answer = a + b
            question = f"{a} + {'(' + str(b) + ')' if b < 0 else b}"
            if b < 0:
                steps.append(f"{a} + ({b})")
                steps.append(f"Regla de signos: + por - es -")
                steps.append(f"{a} - {abs(b)}")
            else:
                steps.append(f"{a} + {b}")
            steps.append(f"Resultado final: {answer}")

        elif i <= 40:
            # Resta de enteros
            difficulty = "Nivel 2: Resta Básica"
            a = random.randint(-20, 20)
            b = random.randint(-20, 20)
            answer = a - b
            question = f"{a} - {'(' + str(b) + ')' if b < 0 else b}"
            if b < 0:
                steps.append(f"{a} - ({b})")
                steps.append(f"Regla de signos: - por - es +")
                steps.append(f"{a} + {abs(b)}")
            else:
                steps.append(f"{a} - {b}")
            steps.append(f"Resultado final: {answer}")

        elif i <= 60:
            # Suma y resta combinada
            difficulty = "Nivel 3: Suma y Resta Combinada"
            a = random.randint(-15, 15)
            b = random.randint(-15, 15)
            c = random.randint(-15, 15)
            ops = random.choices(['+', '-'], k=2)
            question = f"{a} {ops[0]} {'(' + str(b) + ')' if b < 0 else b} {ops[1]} {'(' + str(c) + ')' if c < 0 else c}"
            
            step1_str = f"{a}"
            if ops[0] == '+' and b < 0: step1_str += f" - {abs(b)}"
            elif ops[0] == '-' and b < 0: step1_str += f" + {abs(b)}"
            elif ops[0] == '+' and b >= 0: step1_str += f" + {b}"
            elif ops[0] == '-' and b >= 0: step1_str += f" - {b}"
            
            if ops[1] == '+' and c < 0: step1_str += f" - {abs(c)}"
            elif ops[1] == '-' and c < 0: step1_str += f" + {abs(c)}"
            elif ops[1] == '+' and c >= 0: step1_str += f" + {c}"
            elif ops[1] == '-' and c >= 0: step1_str += f" - {c}"
            
            steps.append(question)
            steps.append(f"Resolviendo los signos: {step1_str}")
            
            val1 = a + b if ops[0] == '+' else a - b
            
            steps.append(f"De izquierda a derecha: {val1} {'-' if (ops[1] == '+' and c < 0) or (ops[1] == '-' and c >= 0) else '+'} {abs(c)}")
            
            answer = val1 + c if ops[1] == '+' else val1 - c
            steps.append(f"Resultado final: {answer}")

        elif i <= 80:
            # Multiplicación y división
            difficulty = "Nivel 4: Multiplicación y División"
            if random.choice([True, False]):
                a = random.randint(-12, 12)
                if a == 0: a = 2
                b = random.randint(-12, 12)
                answer = a * b
                question = f"{a} * {'(' + str(b) + ')' if b < 0 else b}"
                steps.append(question)
                steps.append(f"Multiplicamos los valores absolutos: {abs(a)} * {abs(b)} = {abs(answer)}")
                sign_rule = "positivo" if (a < 0 and b < 0) or (a > 0 and b > 0) else "negativo"
                if a == 0 or b == 0: sign_rule = "cero"
                steps.append(f"Regla de signos: {sign_rule}")
                steps.append(f"Resultado final: {answer}")
            else:
                b = random.randint(-10, 10)
                if b == 0: b = 3
                ans = random.randint(-10, 10)
                a = b * ans
                answer = ans
                question = f"{a} / {'(' + str(b) + ')' if b < 0 else b}"
                steps.append(question)
                steps.append(f"Dividimos los valores absolutos: {abs(a)} / {abs(b)} = {abs(answer)}")
                sign_rule = "positivo" if (a < 0 and b < 0) or (a > 0 and b > 0) else "negativo"
                if a == 0: sign_rule = "cero"
                steps.append(f"Regla de signos: {sign_rule}")
                steps.append(f"Resultado final: {answer}")

        else:
            # PAPOMUDAS
            difficulty = "Nivel 5: Operatoria Combinada (PAPOMUDAS)"
            # Generar algo como a + b * c - d
            a = random.randint(-10, 10)
            b = random.randint(-5, 5)
            c = random.randint(-5, 5)
            d = random.randint(-10, 10)
            
            b_str = f"({b})" if b < 0 else f"{b}"
            c_str = f"({c})" if c < 0 else f"{c}"
            d_str = f"({d})" if d < 0 else f"{d}"
            
            question = f"{a} + {b_str} * {c_str} - {d_str}"
            steps.append(question)
            steps.append("Prioridad PAPOMUDAS: Primero las multiplicaciones y divisiones.")
            mult_res = b * c
            steps.append(f"{b_str} * {c_str} = {mult_res}")
            
            mult_str = f"({mult_res})" if mult_res < 0 else str(mult_res)
            steps.append(f"La expresión queda: {a} + {mult_str} - {d_str}")
            
            # Suma y resta
            step_eval = a + mult_res
            steps.append(f"Resolvemos sumas y restas de izq a der: {a} + {mult_str} = {step_eval}")
            
            answer = step_eval - d
            steps.append(f"Finalmente: {step_eval} - {d_str}")
            
            if d < 0:
                steps.append(f"Regla de signos: - por - es + => {step_eval} + {abs(d)}")
                
            steps.append(f"Resultado final: {answer}")

        exercises.append({
            "id": i,
            "difficulty": difficulty,
            "question": question,
            "steps": steps,
            "answer": answer
        })

    # Escribir el archivo
    with open("src/data/exercises.ts", "w", encoding="utf-8") as f:
        f.write("export interface Exercise {\n")
        f.write("  id: number;\n")
        f.write("  difficulty: string;\n")
        f.write("  question: string;\n")
        f.write("  steps: string[];\n")
        f.write("  answer: number;\n")
        f.write("}\n\n")
        f.write("export const exercises: Exercise[] = ")
        json.dump(exercises, f, indent=2, ensure_ascii=False)
        f.write(";\n")

if __name__ == '__main__':
    generate_exercises()
