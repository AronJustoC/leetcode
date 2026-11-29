import { validTree } from '../../../ejercicios/1.4-graphs/1.4.3-graph-valid-tree/solution';

describe('261. Graph Valid Tree', () => {
  it('Ejemplo 1', () => {
    expect(validTree(5, [[0, 1], [0, 2], [0, 3], [1, 4]])).toBe(true);
  });
  it('Ejemplo 2', () => {
    expect(validTree(5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]])).toBe(false);
  });
  it('un solo nodo es un árbol', () => {
    expect(validTree(1, [])).toBe(true);
  });
  it('grafo desconectado no es árbol', () => {
    expect(validTree(4, [[0, 1], [2, 3]])).toBe(false);
  });
  it('dos nodos sin aristas', () => {
    expect(validTree(2, [])).toBe(false);
  });
});
