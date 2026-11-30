# Valid Parentheses (LeetCode #20)

## 1. Planteamiento y premisa

Dada una cadena que contiene solo `()`, `[]` y `{}`, decidir si está bien formada: cada apertura se cierra con su tipo correspondiente y en el orden correcto.

Ejemplos: `"()[]{}"` → `true`. `"(]"` → `false`. `"([)]"` → `false` (los pares se cruzan). `"([])"` → `true`.

Restricciones: `1 <= longitud <= 10^4`, solo los 6 caracteres indicados.

## 2. Enfoque

Usar una pila. Al encontrar una apertura se apila. Al encontrar un cierre, el tope de la pila debe ser su apertura correspondiente; si no, es inválido. Al final la pila debe estar vacía (no sobran aperturas).

Por qué funciona: el cierre más reciente debe corresponder a la apertura más reciente sin cerrar. La pila modela exactamente ese orden LIFO, por eso detecta `([)]`.

## 3. Código de referencia

```ts
export function isValid(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];
  for (const c of s) {
    if (c in pairs) {
      if (stack.pop() !== pairs[c]) return false;
    } else {
      stack.push(c);
    }
  }
  return stack.length === 0;
}
```

## 4. Explicación línea por línea

1. **L1**: firma. Recibe la cadena y devuelve booleano.
2. **L2**: tabla cierre → apertura esperada. Ej.: `)` espera `(`.
3. **L3**: pila de aperturas pendientes.
4. **L4**: recorre cada carácter.
5. **L5**: si es un cierre (clave de `pairs`).
6. **L6**: saca el tope y lo compara con la apertura esperada. `pop()` sobre pila vacía devuelve `undefined`, que nunca coincide, así que `)` sin apertura da `false`.
7. **L7**: si no es cierre, es apertura.
8. **L8**: la apila para cerrarla más tarde.
9. **L9**: cierre del `if`/`else`.
10. **L10**: cierre del bucle.
11. **L11**: válido solo si no quedó ninguna apertura sin cerrar (ej.: `"(("` deja 2 en la pila).
12. **L12**: cierre de la función.

## 5. Paso a paso con ejemplo

Ejemplo de la lista: `s = "([)]"` (esperado: `false`).

| i | c | Acción                                   | Pila (base → tope) |
|---|---|------------------------------------------|--------------------|
| 0 | ( | Apertura, push                           | `(`                |
| 1 | [ | Apertura, push                           | `( [`              |
| 2 | ) | Cierre. pop → `[`, esperado `(` → `false` |                    |

Se detiene en i=2: el `[` debería cerrarse antes que el `(`, pero llegó `)`, así que el orden está mal.

Con `s = "([])"`: `(` push → `( [`; `]` pop `[` ✓ → `(`; `)` pop `(` ✓ → vacía. Fin con pila vacía → `true`.

## 6. Complejidad

- Tiempo: **O(n)**, un recorrido con operaciones O(1) por carácter.
- Espacio: **O(n)** en el peor caso (cadena con solo aperturas).
