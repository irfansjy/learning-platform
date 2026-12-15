## What is a linked list?

A linked list stores items in **nodes**, each holding a value and a reference to the next node. Unlike arrays, nodes can live anywhere in memory.

```python
from dataclasses import dataclass

@dataclass
class Node:
    value: int
    next: "Node | None" = None

# 1 -> 2 -> 3
head = Node(1, Node(2, Node(3)))
```

| Operation                        | Array | Linked list |
| -------------------------------- | ----- | ----------- |
| Access item i                    | O(1)  | O(n)        |
| Insert/delete at front           | O(n)  | O(1)        |
| Insert/delete after a known node | O(n)  | O(1)        |

In everyday Python you will rarely build linked lists, but they underlie `deque`, LRU caches and many interview questions, and they are the best way to practice pointer manipulation.

## Traversal

```python
def to_list(head: Node | None) -> list[int]:
    out = []
    node = head
    while node:
        out.append(node.value)
        node = node.next
    return out
```

## Reversing a list

The classic exercise. Walk the list, flipping each pointer:

```python
def reverse(head: Node | None) -> Node | None:
    prev = None
    current = head
    while current:
        nxt = current.next
        current.next = prev
        prev = current
        current = nxt
    return prev
```

Draw the boxes and arrows on paper the first time. Pointer problems are much easier to reason about visually.

## Fast and slow pointers

Two pointers moving at different speeds find the middle of a list, or detect a cycle, in one pass with O(1) memory:

```python
def has_cycle(head: Node | None) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

## Dummy head nodes

When the head itself may change (deleting the first item, merging lists), start with a dummy node to avoid special cases:

```python
def merge_sorted(a: Node | None, b: Node | None) -> Node | None:
    dummy = tail = Node(0)
    while a and b:
        if a.value <= b.value:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next
```

## Exercises

1. Return the middle node of a linked list in one pass.
2. Remove the n-th node from the end in one pass (hint: two pointers n apart).
3. Implement an LRU cache with `get` and `put` in O(1) using a dict plus a doubly linked list (or, after trying it, compare with `collections.OrderedDict`).
