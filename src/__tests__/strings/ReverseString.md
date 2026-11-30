# Reverse String (LeetCode #344)

## 1. Planteamiento y premisa

Dado un arreglo de caracteres `s`, invertirlo **in-place** (modificando el arreglo original, sin devolver uno nuevo) usando O(1) de memoria extra.

Ejemplo: `["h","e","l","l","o"]` → `["o","l","l","e","h"]`.

Restricciones: `1 <= longitud <= 10^5`, caracteres ASCII imprimibles.

## 2. Enfoque

Dos punteros, uno al inicio y otro al final. Intercambian sus elementos y se acercan hasta cruzarse.

Por qué funciona: invertir es intercambiar el par simétrico `(i, n-1-i)` para cada `i` de la primera mitad. Recorrer solo hasta el centro evita intercambiar dos veces y deshacer el trabajo.

## 3. Código de referencia

```ts
export function reverseString(s: string[]): void {
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    [s[l], s[r]] = [s[r], s[l]];
    l++;
    r--;
  }
}
```

## 4. Explicación línea por línea

1. **L1**: firma. Recibe el arreglo y no devuelve nada (modifica in-place).
2. **L2**: puntero izquierdo al inicio.
3. **L3**: puntero derecho al final.
4. **L4**: continúa mientras no se hayan cruzado. Cuando son iguales (centro en longitud impar) no hay nada que intercambiar.
5. **L5**: intercambio por desestructuración, sin variable temporal.
6. **L6**: avanza el izquierdo.
7. **L7**: retrocede el derecho.
8. **L8**: cierre del bucle.
9. **L9**: cierre de la función.

## 5. Paso a paso con ejemplo

Ejemplo de la lista: `s = ["h","e","l","l","o"]` (longitud 5, `r` inicia en 4).

| Paso | l | r | Antes                  | Intercambio      | Después                |
|------|---|---|------------------------|------------------|------------------------|
| 1    | 0 | 4 | h e l l o              | s[0] ↔ s[4]      | o e l l h              |
| 2    | 1 | 3 | o e l l h              | s[1] ↔ s[3]      | o l l e h              |
| 3    | 2 | 2 | o l l e h              | (l < r falso)    | o l l e h, fin         |

Resultado: `["o","l","l","e","h"]`.

## 6. Complejidad

- Tiempo: **O(n)**, se hacen n/2 intercambios.
- Espacio: **O(1)**, solo dos punteros y el intercambio sin array auxiliar.
