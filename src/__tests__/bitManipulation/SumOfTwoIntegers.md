# 1.8.1. Sum of Two Integers

**LeetCode:** [#371](https://leetcode.com/problems/sum-of-two-integers/) · **Dificultad:** Media

## 1. Planteamiento y premisa

Dados dos enteros `a` y `b`, devolver `a + b` **sin usar los operadores `+` ni `-`**.

Restricciones: `-1000 <= a, b <= 1000`.

## 2. Enfoque

Sumar en binario es hacer dos cosas por separado:

- **Suma sin acarreo:** `a ^ b` (XOR). Cada bit se suma módulo 2.
- **Acarreo:** `(a & b) << 1`. Un 1 se genera solo cuando ambos bits son 1, y el acarreo pasa a la posición siguiente.

Se repite el proceso con `a = suma sin acarreo` y `b = acarreo` hasta que el acarreo sea `0`. Entonces `a` es el resultado. Termina porque cada iteración desplaza el acarreo a la izquierda, y en 32 bits solo puede hacerlo un número limitado de veces.

## 3. Código de referencia

```ts
export function getSum(a: number, b: number): number {
  while (b !== 0) {
    const carry = (a & b) << 1;
    a = a ^ b;
    b = carry;
  }
  return a;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma de la función. Recibe `a` y `b` y devuelve un `number`.
2. **Línea 2:** bucle mientras haya acarreo pendiente (`b !== 0`).
3. **Línea 3:** `carry = (a & b) << 1`. Calcula los bits que llevan acarreo y los desplaza una posición a la izquierda.
4. **Línea 4:** `a = a ^ b`. Guarda la suma de los bits sin acarreo.
5. **Línea 5:** `b = carry`. El acarreo se convierte en el nuevo sumando.
6. **Línea 6:** cierre del bucle.
7. **Línea 7:** cuando `b` es `0` no queda acarreo, así que `a` contiene la suma final.
8. **Línea 8:** cierre de la función.

## 5. Paso a paso con ejemplos

### Ejemplo 1: `getSum(1, 2)`

| Paso | `a` (binario) | `b` (binario) | `a & b` | `carry` | Nuevo `a = a ^ b` | Nuevo `b` |
|------|---------------|---------------|---------|---------|-------------------|-----------|
| Inicio | `01` (1) | `10` (2) | - | - | - | - |
| Iter 1 | `01` | `10` | `00` | `0` | `11` (3) | `0` |

`b = 0`, fin del bucle. **Resultado: 3.**

### Ejemplo 2: `getSum(2, 3)`

| Paso | `a` (binario) | `b` (binario) | `a & b` | `carry` | Nuevo `a = a ^ b` | Nuevo `b` |
|------|---------------|---------------|---------|---------|-------------------|-----------|
| Inicio | `010` (2) | `011` (3) | - | - | - | - |
| Iter 1 | `010` | `011` | `010` | `100` (4) | `001` (1) | `100` (4) |
| Iter 2 | `001` | `100` | `000` | `000` | `101` (5) | `0` |

`b = 0`, fin del bucle. **Resultado: 5.**

Nota: en JavaScript los operadores bit a bit trabajan con enteros de 32 bits con signo. Esto también cubre negativos (complemento a dos), así que el mismo bucle sirve para `a` o `b` negativos.

## 6. Complejidad

- **Tiempo:** O(1). Con enteros de 32 bits, el acarreo llega a 0 en como máximo ~32 iteraciones. (En general, O(bits).)
- **Espacio:** O(1). Solo se usan `a`, `b` y `carry`.
