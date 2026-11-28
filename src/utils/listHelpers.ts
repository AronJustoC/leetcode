import { ListNode } from '../dataStructures/LinkedList';

/** Convierte un arreglo en una lista enlazada. */
export function arrayToList(arr: number[]): ListNode | null {
  const dummy = new ListNode(0);
  let cur = dummy;
  for (const v of arr) {
    cur.next = new ListNode(v);
    cur = cur.next;
  }
  return dummy.next;
}

/** Convierte una lista enlazada en arreglo (con límite para evitar bucles infinitos). */
export function listToArray(head: ListNode | null, limit = 100000): number[] {
  const out: number[] = [];
  let cur = head;
  while (cur && out.length < limit) {
    out.push(cur.val);
    cur = cur.next;
  }
  return out;
}

/** Devuelve el nodo en la posición index (0-indexado) o null. */
export function getNodeAt(head: ListNode | null, index: number): ListNode | null {
  let cur = head;
  for (let i = 0; i < index && cur; i++) cur = cur.next;
  return index < 0 ? null : cur;
}

/** Crea una lista con ciclo: la cola apunta al nodo en `pos` (-1 = sin ciclo). */
export function createCycleList(arr: number[], pos: number): ListNode | null {
  const head = arrayToList(arr);
  if (pos < 0 || !head) return head;
  let tail = head;
  while (tail.next) tail = tail.next;
  tail.next = getNodeAt(head, pos);
  return head;
}

/**
 * Crea dos listas que se intersectan: A = listA[0..skipA) + común, B = listB[0..skipB) + común,
 * donde común = listA.slice(skipA). Devuelve también el nodo de intersección.
 */
export function createIntersectingLists(
  listA: number[],
  listB: number[],
  skipA: number,
  skipB: number,
): { headA: ListNode | null; headB: ListNode | null; intersection: ListNode | null } {
  const common = arrayToList(listA.slice(skipA));
  const attach = (prefix: number[]): ListNode | null => {
    const h = arrayToList(prefix);
    if (!h) return common;
    let t = h;
    while (t.next) t = t.next;
    t.next = common;
    return h;
  };
  return {
    headA: attach(listA.slice(0, skipA)),
    headB: attach(listB.slice(0, skipB)),
    intersection: common,
  };
}
