# Two Sum III - Data Structure Design (170)

## 1. Planteamiento y premisa

Diseñar la clase `TwoSum` con:
- `add(number)`: agrega un entero a la estructura.
- `find(value)`: devuelve `true` si existen dos elementos (posiciones distintas) cuya suma sea `value`.

Restricciones: valores en `[-10^5, 10^5]`, `value` en rango de 32 bits, hasta 10^4 llamadas entre `add` y `find`.

## 2. Enfoque

Mapa de conteos `valor -> cuántas veces aparece`.

- `add` es O(1): incrementa el contador.
- `find` recorre los valores distintos y busca el complemento `value - num`:
  - Si el complemento es distinto de `num`, basta con que exista en el mapa.
  - Si el complemento es igual a `num`, hace falta que aparezca al menos dos veces (dos posiciones distintas).

Así no se usa el mismo elemento dos veces y se cubren los pares repetidos (p. ej. `[3, 3]` con `value = 6`).

## 3. Código de referencia

```ts
export class TwoSum {
  private counts = new Map<number, number>();
  add(number: number): void {
    this.counts.set(number, (this.counts.get(number) ?? 0) + 1);
  }
  find(value: number): boolean {
    for (const [num, count] of this.counts) {
      const complement = value - num;
      if (complement === num) {
        if (count > 1) return true;
      } else if (this.counts.has(complement)) {
        return true;
      }
    }
    return false;
  }
}
```

## 4. Explicación línea por línea

1. Línea 1: define la clase `TwoSum`. El constructor es implícito: el mapa se inicializa en la línea 2.
2. Línea 2: mapa privado `valor -> frecuencia`.
3. Línea 3: firma de `add`.
4. Línea 4: lee la frecuencia actual (`?? 0` si no existe) y la incrementa en 1.
5. Línea 5: cierre de `add`.
6. Línea 6: firma de `find`.
7. Línea 7: itera los valores distintos del mapa con su frecuencia.
8. Línea 8: complemento necesario para llegar a `value`.
9. Línea 9: caso en que el complemento es el mismo valor (se necesitan dos posiciones).
10. Línea 10: si ese valor aparece al menos dos veces, hay par; si no, sigue buscando.
11. Línea 11: complemento distinto del valor actual; basta con que esté en el mapa.
12. Línea 12: par encontrado.
13. Línea 13: cierre de los condicionales.
14. Línea 14: cierre del bucle.
15. Línea 15: ningún par.
16. Línea 16: cierre de `find`.
17. Línea 17: cierre de la clase.

## 5. Paso a paso

Llamadas: `add(1)`, `add(3)`, `add(5)`, `find(4)`, `find(7)`.

| Operación | Estado `counts` | Cálculo | Resultado |
|---|---|---|---|
| add(1) | {1:1} | | |
| add(3) | {1:1, 3:1} | | |
| add(5) | {1:1, 3:1, 5:1} | | |
| find(4) | sin cambios | num=1, complemento=3 existe | true |
| find(7) | sin cambios | num=1 -> 6 no; num=3 -> 4 no; num=5 -> 2 no | false |

## 6. Complejidad

- `add`: O(1) tiempo.
- `find`: O(n) tiempo, con n = valores distintos almacenados.
- Espacio: O(n).
