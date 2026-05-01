import random
import json

random.seed(42)

def generate_exercises():
    exercises = []
    
    for i in range(1, 101):
        question = ""
        steps = []
        answer = 0
        difficulty = ""
        type_str = random.choice(['input', 'multiple_choice'])
        options = []

        if i <= 20:
            difficulty = "Nivel 1: Números Naturales"
            a = random.randint(1, 20)
            b = random.randint(1, 20)
            op = random.choice(['+', '-'])
            if op == '-' and a < b:
                a, b = b, a # Ensure answer >= 0
            
            question = f"{a} {op} {b}"
            answer = a + b if op == '+' else a - b
            steps.append(f"Planteamos la operación: {question}")
            steps.append(f"Resolvemos directamente con números naturales.")
            steps.append(f"Resultado final: {answer}")
            
        elif i <= 40:
            difficulty = "Nivel 2: Números Enteros"
            a = random.randint(-15, 15)
            b = random.randint(-15, 15)
            c = random.randint(-15, 15)
            ops = random.choices(['+', '-'], k=2)
            
            # format values
            def fmt(val):
                return f"({val})" if val < 0 else str(val)
            
            question = f"{a} {ops[0]} {fmt(b)} {ops[1]} {fmt(c)}"
            steps.append(question)
            
            # Step 1: resolve signs
            val1 = a + b if ops[0] == '+' else a - b
            op1_sign = " + " if b >= 0 else " - "
            if ops[0] == '-': op1_sign = " - " if b >= 0 else " + "
            steps.append(f"Paso 1 (Signos): {a}{op1_sign}{abs(b)} {ops[1]} {fmt(c)}")
            
            # Step 2: resolve first two
            steps.append(f"Paso 2 (Izquierda a Derecha): {val1} {ops[1]} {fmt(c)}")
            
            answer = val1 + c if ops[1] == '+' else val1 - c
            steps.append(f"Resultado final: {answer}")
            
        elif i <= 60:
            difficulty = "Nivel 3: PAPOMUDAS (4 elementos)"
            # pattern: a + b * c - d or similar
            a = random.randint(-10, 10)
            b = random.randint(-5, 5)
            c = random.randint(-5, 5)
            d = random.randint(-10, 10)
            
            def fmt(val): return f"({val})" if val < 0 else str(val)
            
            question = f"{a} + {fmt(b)} * {fmt(c)} - {fmt(d)}"
            steps.append(question)
            steps.append("Prioridad PAPOMUDAS: Primero la multiplicación.")
            
            mult_res = b * c
            steps.append(f"{fmt(b)} * {fmt(c)} = {mult_res}")
            
            steps.append(f"La expresión queda: {a} + {fmt(mult_res)} - {fmt(d)}")
            
            step_eval = a + mult_res
            steps.append(f"Suma: {a} + {fmt(mult_res)} = {step_eval}")
            
            answer = step_eval - d
            steps.append(f"Resta final: {step_eval} - {fmt(d)} = {answer}")

        elif i <= 80:
            difficulty = "Nivel 4: Grandes Operaciones"
            # 10 to 12 elements. Let's make a simplified large expression
            nums = [random.randint(-5, 5) for _ in range(10)]
            ops = random.choices(['+', '-'], k=9)
            
            expr = str(nums[0])
            for j in range(9):
                val = nums[j+1]
                v_str = f"({val})" if val < 0 else str(val)
                expr += f" {ops[j]} {v_str}"
                
            question = expr
            steps.append(question)
            steps.append("Resolvemos de izquierda a derecha manejando los signos.")
            
            curr = nums[0]
            for j in range(9):
                nxt = nums[j+1]
                if ops[j] == '+':
                    curr += nxt
                else:
                    curr -= nxt
            
            answer = curr
            steps.append(f"Podemos sumar todos los positivos y restarle la suma de los negativos, o ir paso a paso.")
            steps.append(f"Resultado final: {answer}")

        else:
            difficulty = "Nivel 5: Problemas Contextualizados"
            templates = [
                ("Juan tenía {a} pesos en su cuenta. Luego depositó {b} pesos, pero el banco le cobró {c} pesos por mantenimiento. ¿Cuál es su saldo final?", lambda a, b, c: a + b - c),
                ("La temperatura a las 8 AM era de {a}°C. Al mediodía subió {b}°C, y en la noche bajó {c}°C. ¿Cuál fue la temperatura en la noche?", lambda a, b, c: a + b - c),
                ("Un submarino estaba a {a} metros de profundidad (negativo). Luego ascendió {b} metros y finalmente descendió {c} metros. ¿A qué profundidad se encuentra ahora?", lambda a, b, c: a + b - c)
            ]
            
            t_idx = random.randint(0, 2)
            template, logic = templates[t_idx]
            
            if t_idx == 0:
                a = random.randint(1000, 5000)
                b = random.randint(500, 2000)
                c = random.randint(100, 500)
                a = -a if random.choice([True, False]) else a # can have debt
            elif t_idx == 1:
                a = random.randint(-10, 5)
                b = random.randint(5, 15)
                c = random.randint(5, 20)
            else:
                a = random.randint(-500, -100)
                b = random.randint(50, 200)
                c = random.randint(50, 300)
            
            question = template.format(a=a, b=b, c=c)
            answer = logic(a, b, c)
            steps.append(question)
            steps.append(f"Identificamos los valores iniciales y los cambios (+ para aumentos/depósitos, - para descensos/cobros).")
            steps.append(f"Operación: {a} + {b} - {c}")
            steps.append(f"Resultado final: {answer}")

        if type_str == 'multiple_choice':
            # Generate 3 wrong options
            options = [answer]
            while len(options) < 4:
                wrong = answer + random.randint(-10, 10)
                if wrong not in options:
                    options.append(wrong)
            random.shuffle(options)
        else:
            options = []

        exercises.append({
            "id": i,
            "type": type_str,
            "options": options,
            "difficulty": difficulty,
            "question": question,
            "steps": steps,
            "answer": answer
        })

    with open("src/data/exercises.ts", "w", encoding="utf-8") as f:
        f.write("export interface Exercise {\n")
        f.write("  id: number;\n")
        f.write("  type: 'input' | 'multiple_choice';\n")
        f.write("  options?: number[];\n")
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
