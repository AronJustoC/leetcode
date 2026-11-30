# 1.8.3. Single Number II

**LeetCode:** [#137](https://leetcode.com/problems/single-number-ii/) · **Dificultad:** Media

## 1. Planteamiento y premisa

Dado un arreglo `nums` en el que cada elemento aparece **tres veces** excepto uno que aparece **una sola vez**. Devolver ese elemento.

Restricciones: tiempo lineal `O(n)` y espacio extra constante `O(1)`. Los valores son int32 (`-2^31 <= nums[i] <= 2^31 - 1`).

## 2. Enfoque

El XOR ya no sirve, porque `x ^ x ^ x = x` no se cancela. La idea es contar, por cada bit, cuántos números tienen ese bit en 1. Para los valores que aparecen tres veces, ese conteo es múltiplo de 3. Solo el único aporta el resto.

Se implementa con dos máscaras de estado, en lugar de contar por bit:

- `ones`: bits que han aparecido 1 vez (mod 3).
- `twos`: bits que han aparecido 2 veces (mod 3).

Un bit que llega a 3 vuelve a `0` en ambas máscaras. Al final, `ones` contiene los bits del único elemento.

## 3. Código de referencia

```ts
export function singleNumber(nums: number[]): number {
  let ones = 0;
  let twos = 0;
  for (const num of nums) {
    ones = (ones ^ num) & ~twos;
    twos = (twos ^ num) & ~ones;
  }
  return ones;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma de la función.
2. **Línea 2:** `ones` = bits vistos una vez (mod 3), inicia en `0`.
3. **Línea 3:** `twos` = bits vistos dos veces (mod 3), inicia en `0`.
4. **Línea 4:** recorre cada elemento.
5. **Línea 5:** `ones = (ones ^ num) & ~twos`. Alterna el bit en `ones` cuando aparece en `num`. Si el bit ya estaba en `twos` (van 2 y llega un tercero), se limpia de `ones`, que vuelve a 0 (mod 3).
6. **Línea 6:** `twos = (twos ^ num) & ~ones`. Alterna el bit en `twos` cuando aparece en `num`. Usa el `ones` ya actualizado de la línea 5: un bit que está en `ones` no puede estar también en `twos`, así que se limpia.
7. **Línea 7:** cierre del bucle.
8. **Línea 8:** los bits de `ones` son exactamente los del elemento único, porque los demás suman múltiplos de 3.
9. **Línea 9:** cierre de la función.

## 5. Paso a paso con un ejemplo

### Ejemplo: `singleNumber([2, 2, 3, 2])`

Se muestran los valores en binario de 2 bits para mayor claridad.

| Paso | `num` | `ones` (antes → después) | `twos` (antes → después) | Nota |
|------|-------|--------------------------|--------------------------|------|
| Inicio | - | `00` | `00` | - |
| 1 | `2` (`10`) | `00` → `10` | `00` → `00` | Bit 1 visto una vez |
| 2 | `2` (`10`) | `10` → `00` | `00` → `10` | Bit 1 visto dos veces |
| 3 | `3` (`11`) | `00` → `01` | `10` → `00` | Bit 1 llegó a 3 (mod 3 = 0); bit 0 visto una vez |
| 4 | `2` (`10`) | `01` → `11` | `00` → `00` | Bit 1 visto una vez más; el bit 0 sigue en 1 |

Resultado final: `ones = 11` (binario) = **3**.

Verificación por bits: el bit 1 está encendido en `2, 2, 2, 3` (4 veces), y `4 mod 3 = 1`, así que queda en `ones`. El bit 0 solo está en `3` (1 vez), `1 mod 3 = 1`. Resultado `11` = 3.

## 6. Complejidad

- **Tiempo:** O(n). Una pasada por el arreglo, con operaciones de bits O(1).
- **Espacio:** O(1). Solo `ones` y `twos`.
