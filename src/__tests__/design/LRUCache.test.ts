import { LRUCache } from '../../../ejercicios/1.11-design/1.11.1-lru-cache/solution';

/** Ejecuta una secuencia de operaciones estilo LeetCode y devuelve las salidas. */
function runOps(ops: string[], args: number[][]): (number | null)[] {
  let cache: LRUCache | null = null;
  return ops.map((op, i) => {
    const a = args[i];
    switch (op) {
      case 'LRUCache':
        cache = new LRUCache(a[0]);
        return null;
      case 'get':
        return (cache as unknown as LRUCache).get(a[0]);
      case 'put':
        (cache as unknown as LRUCache).put(a[0], a[1]);
        return null;
      default:
        throw new Error(`Operación desconocida: ${op}`);
    }
  });
}

describe('146. LRU Cache', () => {
  it('Ejemplo 1', () => {
    expect(
      runOps(
        ['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'],
        [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]],
      ),
    ).toEqual([null, null, null, 1, null, -1, null, -1, 3, 4]);
  });
  it('capacidad 1', () => {
    expect(
      runOps(['LRUCache', 'put', 'put', 'get', 'get'], [[1], [1, 1], [2, 2], [1], [2]]),
    ).toEqual([null, null, null, -1, 2]);
  });
  it('put sobre clave existente actualiza el valor y su uso', () => {
    expect(
      runOps(
        ['LRUCache', 'put', 'put', 'put', 'put', 'get', 'get'],
        [[2], [2, 1], [1, 1], [2, 3], [4, 1], [1], [2]],
      ),
    ).toEqual([null, null, null, null, null, -1, 3]);
  });
  it('get sobre caché vacía', () => {
    expect(runOps(['LRUCache', 'get'], [[3], [5]])).toEqual([null, -1]);
  });
});
