import { TreeNode } from '../dataStructures/TreeNode';

/** Construye un árbol desde el formato level-order de LeetCode, p.ej. [1,null,2,3]. */
export function arrayToTree(arr: Array<number | null>): TreeNode | null {
  if (arr.length === 0 || arr[0] === null || arr[0] === undefined) return null;
  const root = new TreeNode(arr[0]);
  const queue: TreeNode[] = [root];
  let i = 1;
  let head = 0;
  while (head < queue.length && i < arr.length) {
    const node = queue[head++];
    const l = arr[i++];
    if (l !== null && l !== undefined) {
      node.left = new TreeNode(l);
      queue.push(node.left);
    }
    if (i < arr.length) {
      const r = arr[i++];
      if (r !== null && r !== undefined) {
        node.right = new TreeNode(r);
        queue.push(node.right);
      }
    }
  }
  return root;
}

/** Serializa un árbol al formato level-order de LeetCode (sin nulls finales). */
export function treeToArray(root: TreeNode | null): Array<number | null> {
  const result: Array<number | null> = [];
  const queue: Array<TreeNode | null> = [root];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    if (node === null) {
      result.push(null);
    } else {
      result.push(node.val);
      queue.push(node.left, node.right);
    }
  }
  while (result.length > 0 && result[result.length - 1] === null) result.pop();
  return result;
}

/** Busca el primer nodo (preorden) con el valor dado. */
export function findNode(root: TreeNode | null, val: number): TreeNode | null {
  if (root === null) return null;
  if (root.val === val) return root;
  return findNode(root.left, val) ?? findNode(root.right, val);
}

/** Recorrido inorden (útil para verificar BSTs). */
export function inorderValues(root: TreeNode | null): number[] {
  const out: number[] = [];
  const walk = (n: TreeNode | null): void => {
    if (!n) return;
    walk(n.left);
    out.push(n.val);
    walk(n.right);
  };
  walk(root);
  return out;
}

/** Altura del árbol (número de nodos en el camino más largo). */
export function treeHeight(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(treeHeight(root.left), treeHeight(root.right));
}

/** Verifica si un árbol es BST válido (estricto). */
export function isValidBSTHelper(root: TreeNode | null): boolean {
  const vals = inorderValues(root);
  for (let i = 1; i < vals.length; i++) if (vals[i] <= vals[i - 1]) return false;
  return true;
}
