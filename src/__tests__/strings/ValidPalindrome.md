# Valid Palindrome (LeetCode #125)

## 1. Planteamiento y premisa

Dada una cadena `s`, devolver `true` si es palíndromo considerando solo caracteres alfanuméricos (letras y dígitos) y sin distinguir mayúsculas/minúsculas. Si tras filtrar no queda nada, es palíndromo.

Ejemplos: `"A man, a plan, a canal: Panama"` → `true`. `"race a car"` → `false`. `" "` → `true`.

Restricciones: `1 <= longitud <= 2 * 10^5`, caracteres ASCII imprimibles.

## 2. Enfoque

Dos punteros, uno desde el inicio (`l`) y otro desde el final (`r`).

- Si un extremo no es alfanumérico, se salta.
- Si ambos son alfanuméricos, se comparan en minúsculas. Si difieren, no es palíndromo.
- Si coinciden, se avanza `l` y se retrocede `r`.

Por qué funciona: un palíndromo se verifica comparando pares simétricos de fuera hacia dentro. Saltar los no alfanuméricos aplica el filtro sin construir una cadena nueva, así que el espacio es O(1).

## 3. Código de referencia

```ts
export function isPalindrome(s: string): boolean {
  const isAlnum = (c: string) => /[a-zA-Z0-9]/.test(c);
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    while (l < r && !isAlnum(s[l])) l++;
    while (l < r && !isAlnum(s[r])) r--;
    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
    l++;
    r--;
  }
  return true;
}
```

## 4. Explicación línea por línea

1. **L1**: firma. Recibe la cadena y devuelve booleano.
2. **L2**: helper local. Devuelve `true` si el carácter es letra o dígito ASCII.
3. **L3**: puntero izquierdo al inicio.
4. **L4**: puntero derecho al final.
5. **L5**: continúa mientras `l` no haya cruzado a `r`.
6. **L6**: avanza `l` mientras el carácter izquierdo no sea alfanumérico. La condición `l < r` evita salirse.
7. **L7**: igual que L6, pero retrocede `r`.
8. **L8**: compara ambos alfanuméricos en minúsculas. Si difieren, la cadena no es palíndromo.
9. **L9**: mueve el puntero izquierdo hacia la derecha tras un par válido.
10. **L10**: mueve el puntero derecho hacia la izquierda tras un par válido.
11. **L11**: cierre del bucle. Si se cruzaron, todos los pares coincidieron.
12. **L12**: devuelve `true`. Cubre también el caso de cadena vacía tras filtrar (el bucle nunca entra).
13. **L13**: cierre de la función.

## 5. Paso a paso con ejemplo

Ejemplo de la lista: `s = "race a car"` (esperado: `false`). Índices: `r0 a1 c2 e3 _4 a5 _6 c7 a8 r9`.

| Paso | l | r | s[l] | s[r] | Acción                                          |
|------|---|---|------|------|-------------------------------------------------|
| 1    | 0 | 9 | r    | r    | Coinciden. l=1, r=8                             |
| 2    | 1 | 8 | a    | a    | Coinciden. l=2, r=7                             |
| 3    | 2 | 7 | c    | c    | Coinciden. l=3, r=6                             |
| 4    | 3 | 6 | e    | _    | r no es alfanumérico, r baja a 5 (s[5]=a)       |
| 5    | 3 | 5 | e    | a    | No coinciden → `false`                          |

Con `" "`: `l=0`, `r=0`, la condición `l < r` es falsa y devuelve `true` sin entrar al bucle.

## 6. Complejidad

- Tiempo: **O(n)**. Cada puntero recorre la cadena a lo sumo una vez.
- Espacio: **O(1)**. Solo dos índices y un helper; no se construye una cadena filtrada.
