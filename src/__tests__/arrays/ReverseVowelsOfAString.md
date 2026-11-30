# 1.6.21. Reverse Vowels of a String (LeetCode #345)

## 1. Planteamiento y premisa

Dada una cadena `s`, invertir solo la posición de sus vocales (`a e i o u`, mayúsculas y minúsculas) y devolver la cadena resultante. Las consonantes y demás caracteres se quedan en su sitio.

Restricciones: `1 <= s.length <= 3 * 10^5`, caracteres ASCII imprimibles.

Nota: `solution.ts` es un stub (`throw new Error('Not implemented')`). No se modificó. El código de abajo es la referencia.

## 2. Enfoque

Dos punteros, uno desde el inicio y otro desde el final, sobre un arreglo de caracteres (las cadenas son inmutables en JS/TS). Cada puntero salta lo que no sea vocal. Cuando ambos apuntan a vocales, se intercambian y se avanza los dos. Esto invierte el orden de las vocales sin tocar las demás posiciones.

## 3. Código de referencia

```ts
const VOWELS = new Set('aeiouAEIOU');
export function reverseVowels(s: string): string {
  const chars = s.split('');
  let i = 0;
  let j = chars.length - 1;
  while (i < j) {
    if (!VOWELS.has(chars[i])) {
      i++;
    } else if (!VOWELS.has(chars[j])) {
      j--;
    } else {
      [chars[i], chars[j]] = [chars[j], chars[i]];
      i++;
      j--;
    }
  }
  return chars.join('');
}
```

## 4. Explicación línea por línea

1. Línea 1: conjunto de vocales; búsqueda O(1).
2. Línea 2: firma; recibe y devuelve una cadena.
3. Línea 3: convierte la cadena en arreglo de caracteres mutable.
4. Línea 4: `i` arranca al inicio.
5. Línea 5: `j` arranca al final.
6. Línea 6: mientras los punteros no se crucen.
7. Línea 7: si `chars[i]` no es vocal...
8. Línea 8: ...avanza `i`.
9. Línea 9: si `chars[j]` no es vocal...
10. Línea 10: ...retrocede `j`.
11. Línea 11: ambos son vocales.
12. Línea 12: intercambio por desestructuración.
13. Línea 13: avanza `i` tras el intercambio.
14. Línea 14: retrocede `j` tras el intercambio.
15. Línea 15: cierra la cadena de `if`.
16. Línea 16: cierra el `while`.
17. Línea 17: une el arreglo en una cadena.
18. Línea 18: cierra la función.

## 5. Paso a paso con ejemplo

Entrada: `s = "IceCreAm"` → `chars = [I, c, e, C, r, e, A, m]`, `i=0`, `j=7`.

| Paso | `chars[i]` | `chars[j]` | Acción | `i` | `j` | Estado de `chars` |
|------|------------|------------|--------|-----|-----|-------------------|
| 1 | I (vocal) | m (no) | `j--` | 0 | 6 | `I c e C r e A m` |
| 2 | I (vocal) | A (vocal) | intercambio, `i++`, `j--` | 1 | 5 | `A c e C r e I m` |
| 3 | c (no) | e (vocal) | `i++` | 2 | 5 | `A c e C r e I m` |
| 4 | e (vocal) | e (vocal) | intercambio (sin cambio), `i++`, `j--` | 3 | 4 | `A c e C r e I m` |
| 5 | C (no) | r (no) | `i++` | 4 | 4 | `A c e C r e I m` |

Fin: `i = j`. Resultado: `"AceCreIm"`.

## 6. Complejidad

- Tiempo: O(n), cada puntero se mueve a lo sumo n veces.
- Espacio: O(n) por el arreglo de caracteres. Es el coste de convertir la cadena; el README indica lo mismo.
