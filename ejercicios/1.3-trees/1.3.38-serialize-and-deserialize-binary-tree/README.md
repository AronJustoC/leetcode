# 1.3.38. Serialize and Deserialize Binary Tree

**Sección:** Trees  
**LeetCode:** [#297](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

297. Serialize and Deserialize Binary Tree
Dificultad: Difícil

La serialización es el proceso de convertir una estructura de datos u objeto
en una secuencia de bits para que pueda almacenarse en un archivo o búfer de
memoria, o transmitirse a través de una red para ser reconstruida más tarde
en el mismo u otro entorno.

Diseña un algoritmo para serializar y deserializar un árbol binario. No hay
restricción sobre cómo debe funcionar tu algoritmo; solo debes asegurar que
un árbol binario pueda serializarse a una cadena y que esa cadena pueda
deserializarse a la estructura de árbol original.

Aclaración: El formato de entrada/salida es el mismo que usa LeetCode para
serializar un árbol binario. No estás obligado a seguir este formato; sé
creativo y encuentra otros enfoques.

Ejemplo 1:
  Input: root = [1,2,3,null,null,4,5]
  Output: [1,2,3,null,null,4,5]

Ejemplo 2:
  Input: root = []
  Output: []

Restricciones:
  - El número de nodos está en el rango [0, 10^4].
  - -1000 <= Node.val <= 1000

Uso:
  const ser = new Codec();
  const deser = new Codec();
  const ans = deser.deserialize(ser.serialize(root));

## Estructuras y funciones usadas

- `TreeNode`: [../../src/dataStructures/TreeNode.ts](../../../src/dataStructures/TreeNode.ts)

```ts
export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(val: number = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
```


## Enfoque

Preorden con marcador para null al serializar; al deserializar se consumen los tokens recursivamente en el mismo orden.

## Complejidad

O(n) tiempo, O(n) espacio
