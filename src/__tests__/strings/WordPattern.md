# Word Pattern (LeetCode #290)

## 1. Planteamiento y premisa

Dados un `pattern` (letras) y una cadena `s` (palabras separadas por un espacio), decidir si `s` sigue el patrón. Debe existir una **biyección**: cada letra se asocia a una única palabra y cada palabra a una única letra.

Ejemplo: `pattern = "abba"`, `s = "dog cat cat dog"` → `true` (a→dog, b→cat). Con `s = "dog cat cat fish"` → `false`. Con `pattern = "aaaa"`, `s = "dog cat cat dog"` → `false`.

Restricciones: `1 <= pattern.length <= 300`, `1 <= s.length <= 3000`, palabras separadas por un solo espacio, sin espacios al inicio ni al final.

## 2. Enfoque

Dividir `s` en palabras y recorrer ambas secuencias en paralelo. Mantener dos mapas:

- `charToWord`: letra → palabra.
- `wordToChar`: palabra → letra.

Para cada par `(c, w)`, la asociación es válida solo si ambos mapas son consistentes con lo visto antes. Un mapa solo no basta: `"abba"` con `"dog dog dog dog"` pasaría si se usa una única dirección.

Por qué funciona: la exigencia de biyección se cumple exactamente cuando las dos direcciones son consistentes.

## 3. Código de referencia

```ts
export function wordPattern(pattern: string, s: string): boolean {
  const words = s.split(' ');
  if (pattern.length !== words.length) return false;
  const charToWord = new Map<string, string>();
  const wordToChar = new Map<string, string>();
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    const w = words[i];
    if (charToWord.has(c) && charToWord.get(c) !== w) return false;
    if (wordToChar.has(w) && wordToChar.get(w) !== c) return false;
    charToWord.set(c, w);
    wordToChar.set(w, c);
  }
  return true;
}
```

## 4. Explicación línea por línea

1. **L1**: firma. Recibe el patrón y la cadena, devuelve booleano.
2. **L2**: separa `s` en un array de palabras.
3. **L3**: si la cantidad de letras y palabras difiere, no hay correspondencia posible.
4. **L4**: mapa letra → palabra.
5. **L5**: mapa palabra → letra (la dirección inversa que impone la biyección).
6. **L6**: recorre el patrón por posición.
7. **L7**: letra actual del patrón.
8. **L8**: palabra en la misma posición.
9. **L9**: si la letra ya tiene palabra asociada y no es esta, falla. Ej.: `a` ya es `dog` y aparece `fish`.
10. **L10**: si la palabra ya tiene letra asociada y no es esta, falla. Ej.: `cat` ya es `b` y aparece con `a`.
11. **L11**: registra la asociación letra → palabra.
12. **L12**: registra la asociación palabra → letra.
13. **L13**: cierre del bucle.
14. **L14**: todas las posiciones fueron consistentes.
15. **L15**: cierre de la función.

## 5. Paso a paso con ejemplo

Ejemplo de la lista: `pattern = "abba"`, `s = "dog cat cat fish"` (esperado: `false`). `words = [dog, cat, cat, fish]`.

| i | c | w    | charToWord (antes) | wordToChar (antes) | Resultado                          |
|---|---|------|--------------------|--------------------|------------------------------------|
| 0 | a | dog  | {}                 | {}                 | Registra a→dog, dog→a              |
| 1 | b | cat  | {a:dog}            | {dog:a}            | Registra b→cat, cat→b              |
| 2 | b | cat  | {a:dog, b:cat}     | {dog:a, cat:b}     | Consistente, sin cambios           |
| 3 | a | fish | {a:dog, b:cat}     | {dog:a, cat:b}     | `charToWord[a]=dog` ≠ fish → `false` |

Con el ejemplo válido `"dog cat cat dog"` la posición 3 cumple `charToWord[a]=dog` y devuelve `true`.

## 6. Complejidad

- Tiempo: **O(n + m)**, donde `n` es la longitud de `s` (el `split`) y `m` la de `pattern`. Con las restricciones, es O(n).
- Espacio: **O(n)**, por el array de palabras y los dos mapas.
