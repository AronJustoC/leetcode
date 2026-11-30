# Isomorphic Strings (LeetCode #205)

## 1. Planteamiento y premisa

Dadas `s` y `t` de igual longitud, decidir si son isomorfas: existe un reemplazo de caracteres que convierte `s` en `t`, con dos reglas:

- Cada carácter de `s` se reemplaza siempre por el mismo carácter de `t`.
- Dos caracteres distintos de `s` no pueden mapearse al mismo carácter de `t`.

Un carácter puede mapearse a sí mismo.

Ejemplos: `"egg"` / `"add"` → `true` (e→a, g→d). `"foo"` / `"bar"` → `false` (o debería ser a y r a la vez). `"paper"` / `"title"` → `true`.

Restricciones: `1 <= longitud <= 5 * 10^4`, ASCII válido.

## 2. Enfoque

Igual que Word Pattern: dos mapas de consistencia en ambas direcciones.

- `sToT`: carácter de `s` → carácter de `t`. Impide que un mismo carácter de `s` apunte a dos destinos.
- `tToS`: carácter de `t` → carácter de `s`. Impide que dos caracteres de `s` apunten al mismo destino.

Por qué las dos direcciones: con una sola, `"ab"` / `"aa"` pasaría (a→a, b→a), pero `a` y `b` no pueden colapsar en el mismo carácter.

## 3. Código de referencia

```ts
export function isIsomorphic(s: string, t: string): boolean {
  const sToT = new Map<string, string>();
  const tToS = new Map<string, string>();
  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    const b = t[i];
    if (sToT.has(a) && sToT.get(a) !== b) return false;
    if (tToS.has(b) && tToS.get(b) !== a) return false;
    sToT.set(a, b);
    tToS.set(b, a);
  }
  return true;
}
```

## 4. Explicación línea por línea

1. **L1**: firma. Recibe dos cadenas y devuelve booleano.
2. **L2**: mapa de `s` a `t`.
3. **L3**: mapa de `t` a `s`, para la dirección inversa.
4. **L4**: recorre por posición (ambas tienen la misma longitud).
5. **L5**: carácter de `s` en la posición `i`.
6. **L6**: carácter de `t` en la posición `i`.
7. **L7**: si `a` ya apunta a otro destino distinto de `b`, falla.
8. **L8**: si `b` ya viene de otro origen distinto de `a`, falla (dos caracteres colapsan en uno).
9. **L9**: registra `a → b`.
10. **L10**: registra `b → a`.
11. **L11**: cierre del bucle.
12. **L12**: no hubo conflictos.
13. **L13**: cierre de la función.

## 5. Paso a paso con ejemplo

Ejemplo de la lista: `s = "foo"`, `t = "bar"` (esperado: `false`).

| i | a | b | sToT (antes)  | tToS (antes)  | Resultado                                  |
|---|---|---|---------------|---------------|--------------------------------------------|
| 0 | f | b | {}            | {}            | Registra f→b, b→f                          |
| 1 | o | a | {f:b}         | {b:f}         | Registra o→a, a→o                          |
| 2 | o | r | {f:b, o:a}    | {b:f, a:o}    | `sToT[o]=a` ≠ r → `false`                  |

Con `"egg"` / `"add"`: e→a, g→d; en i=2 `sToT[g]=d` ✓ y `tToS[d]=g` ✓ → `true`.

## 6. Complejidad

- Tiempo: **O(n)**, un recorrido con operaciones O(1) en mapas.
- Espacio: **O(1)** con alfabeto fijo (los mapas tienen como máximo tantas claves como caracteres distintos). En general, O(k) con k caracteres distintos.
