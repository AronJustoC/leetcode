/**
 * 146. LRU Cache
 * LeetCode: https://leetcode.com/problems/lru-cache/
 * Dificultad: Media
 *
 * Diseña una estructura de datos que cumpla las restricciones de una caché
 * LRU (Least Recently Used, menos usado recientemente).
 *
 * Implementa la clase `LRUCache`:
 *   - `LRUCache(capacity: number)` Inicializa la caché LRU con tamaño positivo `capacity`.
 *   - `get(key: number): number` Devuelve el valor de `key` si existe; en caso contrario
 *     devuelve -1.
 *   - `put(key: number, value: number): void` Actualiza el valor de `key` si existe. Si no,
 *     agrega el par key-value a la caché. Si el número de claves excede `capacity` con
 *     esta operación, expulsa la clave usada menos recientemente.
 *
 * Las funciones `get` y `put` deben ejecutarse en complejidad de tiempo promedio O(1).
 *
 * Ejemplo 1:
 *   Input:
 *     ["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
 *     [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
 *   Output:
 *     [null, null, null, 1, null, -1, null, -1, 3, 4]
 *   Explicación:
 *     LRUCache lRUCache = new LRUCache(2);
 *     lRUCache.put(1, 1); // caché: {1=1}
 *     lRUCache.put(2, 2); // caché: {1=1, 2=2}
 *     lRUCache.get(1);    // devuelve 1
 *     lRUCache.put(3, 3); // la clave 2 se expulsa, caché: {1=1, 3=3}
 *     lRUCache.get(2);    // devuelve -1 (no encontrada)
 *     lRUCache.put(4, 4); // la clave 1 se expulsa, caché: {4=4, 3=3}
 *     lRUCache.get(1);    // devuelve -1 (no encontrada)
 *     lRUCache.get(3);    // devuelve 3
 *     lRUCache.get(4);    // devuelve 4
 *
 * Restricciones:
 *   - 1 <= capacity <= 3000
 *   - 0 <= key <= 10^4
 *   - 0 <= value <= 10^5
 *   - Se harán como máximo 2 * 10^5 llamadas a get y put.
 */
export class LRUCache {
  constructor(capacity: number) {
    // TODO: escribe tu solución aquí
    void [capacity];
    throw new Error('Not implemented');
  }

  get(key: number): number {
    // TODO: escribe tu solución aquí
    void [key];
    throw new Error('Not implemented');
  }

  put(key: number, value: number): void {
    // TODO: escribe tu solución aquí
    void [key, value];
    throw new Error('Not implemented');
  }
}
