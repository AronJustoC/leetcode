// ListNode: ../../src/dataStructures/LinkedList.ts
// export class ListNode {
//   val: number;
//   next: ListNode | null;
//
//   constructor(val: number = 0, next: ListNode | null = null) {
//     this.val = val;
//     this.next = next;
//   }
// }
import { ListNode } from "../../../src/dataStructures/LinkedList";

/**
 * Problem: Reverse Linked List (LeetCode #206)
 * LeetCode: https://leetcode.com/problems/reverse-linked-list/
 *
 * Given the head of a singly linked list, reverse the list, and return the reversed list.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function reverseList(head: ListNode | null): ListNode | null {
  if (head === null) {
    return null;
  } else if (head !== null && head.next === null) {
    return head;
  } else {
    let temp = null;
    let next_node = null;
    while (head !== null) {
      next_node = head.next;
      head.next = temp;
      temp = head;
      head = next_node;
    }
    return temp;
  }
}

/**
 * Recursive approach
 * Time Complexity: O(n)
 * Space Complexity: O(n) - due to recursion stack
 */
export function reverseListRecursive(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null) {
    return head;
  }
  const newHead = reverseListRecursive(head.next);
  head.next.next = head;
  head.next = null;
  return newHead;
}
