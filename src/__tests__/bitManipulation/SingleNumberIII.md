# 1.8.4. Single Number III

**LeetCode:** [#260](https://leetcode.com/problems/single-number-iii/) · **Dificultad:** Media

## 1. Planteamiento y premisa

Dado `nums` en el que exactamente **dos** elementos aparecen una vez y el resto aparece dos veces. Devolver esos dos elementos en cualquier orden.

Restricciones: tiempo lineal `O(n)` y espacio extra constante `O(1)`. Valores int32.

## 2. Enfoque

1. El XOR de todo el arreglo da `a ^ b`, porque los pares se cancelan.
2. Como `a != b`, `a ^ b` tiene al menos un bit en 1. Ese bit es donde `a` y `b` difieren.
3. Se separa el arreglo en dos grupos según ese bit. Cada grupo contiene exactamente uno de los únicos, más pares que se cancelan.
4. Un XOR por grupo da `a` y `b`.

Se aísla el bit más bajo con `x & -x`, que deja solo el bit menos significativo de `x`.

## 3. Código de referencia

```ts
export function singleNumber(nums: number[]): number[] {
  let xorAll = 0;
  for (const num of nums) {
    xorAll ^= num;
  }
  const lowestBit = xorAll & -xorAll;
  let a = 0;
  let b = 0;
  for (const num of nums) {
    if ((num & lowestBit) !== 0) {
      a ^= num;
    } else {
      b ^= num;
    }
  }
  return [a, b];
}
```

## 4. Explicación línea por línea

1. **Línea 1:** firma de la función. Devuelve un arreglo con los dos únicos.
2. **Línea 2:** `xorAll` acumula el XOR de todos los elementos, inicia en `0`.
3. **Línea 3:** recorre el arreglo.
4. **Línea 4:** `xorAll ^= num`. Al final, `xorAll = a ^ b`.
5. **Línea 5:** cierre del bucle.
6. **Línea 6:** `lowestBit = xorAll & -xorAll` aísla el bit menos significativo que está en 1 en `a ^ b`. Ese bit distingue a `a` de `b`.
7. **Línea 7:** `a` = XOR del grupo con ese bit en 1. Inicia en `0`.
8. **Línea 8:** `b` = XOR del grupo con ese bit en 0. Inicia en `0`.
9. **Línea 9:** segunda pasada por el arreglo.
10. **Línea 10:** comprueba si `num` tiene el bit `lowestBit` en 1.
11. **Línea 11:** si lo tiene, `num` entra al grupo de `a`.
12. **Línea 12:** `else`, el número tiene ese bit en 0.
13. **Línea 13:** `num` entra al grupo de `b`.
14. **Línea 14:** cierre del `if`/`else`.
15. **Línea 15:** cierre del bucle.
16. **Línea 16:** devuelve `[a, b]`.
17. **Línea 17:** cierre de la función.

## 5. Paso a paso con un ejemplo

### Ejemplo: `singleNumber([1, 2, 1, 3, 2, 5])`

**Primera pasada (XOR total):**

| Paso | `num` | `xorAll` después |
|------|-------|------------------|
| Inicio | - | `000` |
| 1 | `1` (`001`) | `001` |
| 2 | `2` (`010`) | `011` |
| 3 | `1` (`001`) | `010` |
| 4 | `3` (`011`) | `001` |
| 5 | `2` (`010`) | `011` |
| 6 | `5` (`101`) | `110` (6) |

`xorAll = 6 = 110`, que es `3 ^ 5`.

**Bit distintivo:** `lowestBit = 6 & -6 = 010` (2).

**Segunda pasada (separar en grupos):**

| `num` | `num & 010` | Grupo | `a` después | `b` después |
|-------|-------------|-------|-------------|-------------|
| `1` (`001`) | `0` | b | `0` | `1` |
| `2` (`010`) | `2` | a | `2` | `1` |
| `1` (`001`) | `0` | b | `2` | `0` |
| `3` (`011`) | `2` | a | `1` | `0` |
| `2` (`010`) | `2` | a | `3` | `0` |
| `5` (`101`) | `0` | b | `3` | `5` |

**Resultado: `[3, 5]`.** Los pares `1,1` y `2,2` se cancelaron dentro de sus grupos.

## 6. Complejidad

- **Tiempo:** O(n). Dos pasadas por el arreglo.
- **Espacio:** O(1). Solo `xorAll`, `lowestBit`, `a` y `b`.
