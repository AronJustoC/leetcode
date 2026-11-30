# 1.9.7. Excel Sheet Column Number

## 1. Planteamiento y premisa

LeetCode #171. Dado un string `columnTitle` con el título de una columna de Excel, devuelve su número de columna. `A -> 1`, `Z -> 26`, `AA -> 27`, `AB -> 28`, `ZY -> 701`.

Restricciones: `1 <= length <= 7`, solo letras mayúsculas `A-Z`, y el valor está en el rango `["A", "FXSHRXW"]`.

## 2. Enfoque

Es un sistema numérico en base 26 con dígitos `A=1 … Z=26` (sin cero). Se recorre el string de izquierda a derecha y se aplica:

`resultado = resultado * 26 + valor(letra)`

Por qué funciona: igual que en base 10 `"123" = ((1)*10 + 2)*10 + 3`, cada letra nueva desplaza lo acumulado una posición (`* 26`) y suma su valor. Como no hay cero, `A` vale 1 y no 0; por eso `"AB"` es `1*26 + 2 = 28` y no `0*26 + 1`.

## 3. Código de referencia

`solution.ts` es un stub (`throw new Error('Not implemented')`), así que no se modificó; esta es la referencia.

```ts
export function titleToNumber(columnTitle: string): number {
  let result = 0;
  for (const ch of columnTitle) {
    const value = ch.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
    result = result * 26 + value;
  }
  return result;
}
```

## 4. Explicación línea por línea

1. **L1**: firma; recibe el título y devuelve el número.
2. **L2**: `result` acumula el valor, empieza en `0`.
3. **L3**: recorre cada carácter de izquierda a derecha (el más significativo primero).
4. **L4**: `charCodeAt(0)` da el código ASCII. Restar el de `'A'` y sumar 1 convierte `A -> 1`, `B -> 2`, … `Z -> 26`.
5. **L5**: desplaza `result` una posición en base 26 y suma el valor de la letra.
6. **L6**: cierre del bucle.
7. **L7**: devuelve el número acumulado.
8. **L8**: cierre de la función.

## 5. Paso a paso: `columnTitle = "ZY"`

| Carácter | `value` (L4) | `result` antes (L5) | `result * 26 + value` | `result` después |
|---|---|---|---|---|
| inicio | - | - | - | 0 |
| `Z` | 26 | 0 | `0 * 26 + 26` | 26 |
| `Y` | 25 | 26 | `26 * 26 + 25` | 701 |

Resultado: `701`.

## 6. Complejidad

- Tiempo: O(n), siendo `n` la longitud del título (máximo 7).
- Espacio: O(1).
