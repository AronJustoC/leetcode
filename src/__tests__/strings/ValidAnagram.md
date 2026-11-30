# Valid Anagram (LeetCode #242)

## 1. Planteamiento y premisa

Dadas dos cadenas `s` y `t`, devolver `true` si `t` es un anagrama de `s` (misma cantidad de cada letra, en cualquier orden), y `false` si no.

Restricciones: `1 <= longitud <= 5 * 10^4`, solo letras minúsculas `a-z`.

Follow-up: si hubiera Unicode, el array fijo de 26 deja de servir; habría que usar un `Map<string, number>`.

## 2. Enfoque

Contar letras. Se recorre `s` sumando 1 a cada letra y `t` restando 1. Si ambas cadenas son anagramas, todos los contadores terminan en 0.

Por qué funciona: cada letra de `s` "consume" una de `t` y viceversa. Si algún contador queda distinto de 0, hay una letra sobrante o faltante.

Se usa un array de 26 posiciones (no un objeto) porque el alfabeto es fijo y el acceso es O(1) directo por índice.

## 3. Código de referencia

```ts
export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const count = new Array<number>(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  return count.every((c) => c === 0);
}
```

## 4. Explicación línea por línea

1. **L1**: firma. Recibe dos strings y devuelve booleano.
2. **L2**: atajo. Si las longitudes difieren no pueden ser anagramas; evita trabajo innecesario.
3. **L3**: crea un array de 26 ceros, uno por letra `a` a `z`.
4. **L4**: recorre índices de `s` (ambas tienen la misma longitud gracias a L2).
5. **L5**: `charCodeAt(i) - 97` convierte la letra en índice (`'a'` es 97, así `'a'` → 0). Suma 1 a la letra de `s`.
6. **L6**: misma conversión para `t`, pero resta 1.
7. **L7**: cierre del bucle.
8. **L8**: `every` comprueba que todos los contadores sean 0. Cualquier diferencia hace devolver `false`.
9. **L9**: cierre de la función.

## 5. Paso a paso con ejemplo

Ejemplo de la lista: `s = "rat"`, `t = "car"` (esperado: `false`).

Inicio: `count = {a:0, c:0, r:0, t:0, ...}` (todo 0).

| i | s[i] | t[i] | Cambio                      | Estado no nulo tras el paso |
|---|------|------|-----------------------------|-----------------------------|
| 0 | r    | c    | r+1, c-1                    | r=1, c=-1                   |
| 1 | a    | a    | a+1, a-1                    | r=1, c=-1 (a=0)             |
| 2 | t    | r    | t+1, r-1                    | t=1, c=-1 (r=0)             |

Fin del bucle. `every(c => c === 0)` encuentra `c=-1` y `t=1`, así que devuelve `false`. Correcto.

Con `s = "anagram"`, `t = "nagaram"` todos los contadores terminan en 0 y devuelve `true`.

## 6. Complejidad

- Tiempo: **O(n)**, un recorrido de `s` y `t`, más 26 comprobaciones finales.
- Espacio: **O(1)**, el array tiene tamaño fijo de 26.
