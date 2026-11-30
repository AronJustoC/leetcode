# 1.8.2. Single Number

**LeetCode:** [#136](https://leetcode.com/problems/single-number/) · **Dificultad:** Fácil

## 1. Planteamiento y premisa

Dado un arreglo no vacío `nums`, todos los elementos aparecen **dos veces** excepto uno que aparece **una sola vez**. Devolver ese elemento.

Restricciones: tiempo lineal `O(n)` y espacio extra constante `O(1)`. Tamaño `1 <= n <= 3·10^4`.

## 2. Enfoque

XOR tiene tres propiedades: `x ^ x = 0`, `x ^ 0 = x`, y es conmutativo y asociativo. Al hacer XOR de todos los elementos, cada valor repetido se cancela consigo mismo y solo sobrevive el único. No hace falta un mapa de conteos.

## 3. Código de referencia

```ts
export function singleNumber(nums: number[]): number {
  let result = 0;
  for (const num of nums) {
    result ^= num;
  }
  return result;
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma de la función. Recibe `nums` y devuelve el elemento único.
2. **Línea 2:** `result` empieza en `0`, el neutro del XOR.
3. **Línea 3:** recorre cada elemento del arreglo.
4. **Línea 4:** `result ^= num` acumula el XOR. Los pares se cancelan.
5. **Línea 5:** cierre del bucle.
6. **Línea 6:** `result` contiene solo el valor que no se repitió.
7. **Línea 7:** cierre de la función.

## 5. Paso a paso con un ejemplo

### Ejemplo: `singleNumber([4, 1, 2, 1, 2])`

| Paso | `num` | `result` antes | Operación | `result` después |
|------|-------|----------------|-----------|------------------|
| Inicio | - | - | - | `0` |
| 1 | `4` | `0` | `0 ^ 4` | `4` |
| 2 | `1` | `4` | `4 ^ 1` | `5` (`101`) |
| 3 | `2` | `5` | `5 ^ 2` | `7` (`111`) |
| 4 | `1` | `7` | `7 ^ 1` | `6` (`110`) |
| 5 | `2` | `6` | `6 ^ 2` | `4` (`100`) |

El `1` y el `2` aparecen dos veces y se cancelaron. **Resultado: 4.**

## 6. Complejidad

- **Tiempo:** O(n). Una sola pasada por el arreglo.
- **Espacio:** O(1). Solo la variable `result`.
