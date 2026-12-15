## Trees

A **tree** is a hierarchy of nodes: one root, and each node has children. File systems, the HTML DOM, org charts and JSON documents are all trees. A **binary tree** has at most two children per node.

```python
from dataclasses import dataclass

@dataclass
class TreeNode:
    value: int
    left: "TreeNode | None" = None
    right: "TreeNode | None" = None

#       8
#      / \
#     3   10
#    / \    \
#   1   6    14
root = TreeNode(8, TreeNode(3, TreeNode(1), TreeNode(6)), TreeNode(10, None, TreeNode(14)))
```

## Traversals

Depth-first traversals visit a whole branch before moving on:

```python
def inorder(node: TreeNode | None) -> list[int]:     # left, node, right
    if node is None:
        return []
    return inorder(node.left) + [node.value] + inorder(node.right)
```

Preorder (node first) and postorder (node last) differ only in where the node's value goes. **Breadth-first** (level order) uses a queue:

```python
from collections import deque

def level_order(root: TreeNode | None) -> list[list[int]]:
    if not root:
        return []
    levels, queue = [], deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.value)
            for child in (node.left, node.right):
                if child:
                    queue.append(child)
        levels.append(level)
    return levels
```

Most tree problems are a small twist on one of these.

```python
def height(node: TreeNode | None) -> int:
    return 0 if node is None else 1 + max(height(node.left), height(node.right))
```

## Binary search trees

A **BST** keeps an ordering rule: everything in a node's left subtree is smaller, everything in the right is larger. Searching discards half the tree at each step:

```python
def bst_contains(node: TreeNode | None, target: int) -> bool:
    while node:
        if target == node.value:
            return True
        node = node.left if target < node.value else node.right
    return False
```

Search, insert and delete are O(log n) when the tree is **balanced**, but degrade to O(n) if values arrive in sorted order and the tree becomes a chain. Self-balancing trees (red-black, AVL, B-trees) fix this; database indexes are B-trees.

An inorder traversal of a BST yields values in sorted order, a useful property.

## Heaps and tries, briefly

- A **heap** is a tree where each parent is smaller than its children; it powers `heapq` and priority queues.
- A **trie** (prefix tree) stores strings by character, making prefix search fast, as in autocomplete.

## Exercises

1. Check whether a binary tree is a valid BST.
2. Return the maximum depth and the list of leaf values of a tree.
3. Find the lowest common ancestor of two values in a BST.
