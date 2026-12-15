## Stacks: last in, first out

A **stack** is like a pile of plates: you add and remove from the top. Python lists make good stacks: `append` pushes, `pop` pops, both O(1).

Stacks appear everywhere: the browser back button, undo history, the call stack that tracks function calls, and parsing nested structures.

```python
def is_balanced(text: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

is_balanced("{[()]}")   # True
is_balanced("(]")       # False
```

### Monotonic stack

A stack kept in increasing or decreasing order solves "next greater element" style problems in O(n):

```python
def next_warmer_day(temps: list[int]) -> list[int]:
    answer = [0] * len(temps)
    stack: list[int] = []                    # indexes of days waiting for a warmer one
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer
```

## Queues: first in, first out

A **queue** is like a line at a shop: add at the back, remove from the front. Do not use `list.pop(0)` (it is O(n)). Use `collections.deque`:

```python
from collections import deque

queue: deque[str] = deque()
queue.append("job-1")
queue.append("job-2")
queue.popleft()      # 'job-1', O(1)
```

Queues model waiting work: print jobs, web requests, background tasks, and the breadth-first search you will meet in the graphs lesson.

## Priority queues

When the next item should be the most important rather than the oldest, use a **heap**. Python's `heapq` is a min-heap with O(log n) push and pop:

```python
import heapq

tasks: list[tuple[int, str]] = []
heapq.heappush(tasks, (2, "write tests"))
heapq.heappush(tasks, (1, "fix outage"))
heapq.heappop(tasks)   # (1, 'fix outage')

heapq.nlargest(3, [5, 1, 8, 3, 9])   # [9, 8, 5]
```

## Exercises

1. Implement an undo/redo system for a text editor using two stacks.
2. Evaluate a Reverse Polish Notation expression such as `["2", "1", "+", "3", "*"]` (answer 9).
3. Given a stream of numbers, keep track of the k largest seen so far using a heap of size k.
