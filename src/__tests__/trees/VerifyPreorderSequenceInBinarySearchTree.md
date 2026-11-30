# 1.3.35. Verify Preorder Sequence in Binary Search Tree

## 1. Planteamiento y premisa

Dado un arreglo de enteros únicos `preorder`, decidir si es la secuencia de recorrido en preorden de algún BST.

- Entrada: `preorder: number[]`, longitud en `[1, 10^4]`, valores en `[1, 10^4]`, únicos.
- Salida: `boolean`.
- Follow-up: resolver con espacio constante.

Ejemplos: `[5,2,1,3,6]` → `true`; `[5,2,6,1,3]` → `false`.

## 2. Enfoque

Simulación con pila y una cota inferior (`lowerBound`). En preorden de un BST, cada valor nuevo debe ser mayor que todo nodo que ya se "cerró" (ya se salió por la izquierda). Por eso:

- Si el valor es menor que `lowerBound`, está en un subárbol izquierdo de un nodo ya cerrado: inválido.
- Mientras el valor sea mayor que el tope de la pila, ese tope ya no tendrá más descendientes a la derecha: se saca y su valor sube la cota.
- Luego se apila el valor como nuevo nodo abierto.

Por qué funciona: la pila guarda la cadena de ancestros abiertos. Sacar los menores que el valor actual equivale a "subir" hasta el ancestro correcto, y la cota recuerda el último límite que no se puede cruzar.

Nota: la referencia usa O(n) de espacio. La versión de espacio constante del follow-up no se cubre aquí.

## 3. Código de referencia

```ts
export function verifyPreorder(preorder: number[]): boolean {
  const stack: number[] = [];
  let lowerBound = -Infinity;
  for (const value of preorder) {
    if (value < lowerBound) return false;
    while (stack.length > 0 && value > stack[stack.length - 1]) {
      lowerBound = stack.pop() as number;
    }
    stack.push(value);
  }
  return true;
}
```

## 4. Explicación línea por línea

1. **Línea 1**: firma exportada; recibe el preorden.
2. **Línea 2**: `stack` guarda los ancestros "abiertos" (aún pueden tener hijos derechos).
3. **Línea 3**: `lowerBound` es el mayor valor ya cerrado; ningún valor futuro puede ser menor.
4. **Línea 4**: procesa los valores en orden de preorden.
5. **Línea 5**: si el valor cae bajo la cota, viola la propiedad de BST; devuelve `false`.
6. **Línea 6**: mientras el valor supere al tope, ese tope está cerrado (el valor es su hijo derecho o está fuera de su subárbol).
7. **Línea 7**: saca el tope y sube la cota a ese valor.
8. **Línea 9**: el valor actual queda abierto como nuevo ancestro.
9. **Línea 11**: si nunca se violó la cota, la secuencia es válida.

## 5. Paso a paso con ejemplo

Entrada: `preorder = [5,2,6,1,3]`. Estado: `[pila] | cota`.

| Valor | Antes | ¿`value < cota`? | Pops (cota) | Después |
|---|---|---|---|---|
| 5 | `[] | -∞` | no | ninguno | `[5] | -∞` |
| 2 | `[5] | -∞` | no | 2 < 5, no se saca | `[5,2] | -∞` |
| 6 | `[5,2] | -∞` | no | 6 > 2 → pop 2 (cota 2); 6 > 5 → pop 5 (cota 5) | `[6] | 5` |
| 1 | `[6] | 5` | 1 < 5 → **false** | - | - |

Resultado: `false`. Con `[5,2,1,3,6]` la cota llega a 3 antes de procesar 6 y la secuencia es válida (`true`).

## 6. Complejidad

- Tiempo: O(n). Cada valor entra y sale de la pila una vez.
- Espacio: O(n) por la pila (peor caso, un árbol que solo crece hacia la izquierda).
