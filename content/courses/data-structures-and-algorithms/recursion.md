## A function that calls itself

**Recursion** solves a problem by solving smaller versions of the same problem. Every recursive function needs:

1. A **base case** that is answered directly.
2. A **recursive case** that moves toward the base case.

```python
def factorial(n: int) -> int:
    if n <= 1:          # base case
        return 1
    return n * factorial(n - 1)   # recursive case
```

Without a reachable base case, the function calls itself until Python raises `RecursionError` (the default limit is about 1000 calls deep).

## Thinking recursively

Trust that the recursive call works for the smaller input, then ask "how do I use that answer?" For the sum of a nested list:

```python
def nested_sum(items: list) -> int:
    total = 0
    for item in items:
        if isinstance(item, list):
            total += nested_sum(item)   # trust it
        else:
            total += item
    return total

nested_sum([1, [2, [3, 4]], 5])   # 15
```

Recursion fits naturally whenever data is nested: folders, JSON, HTML, trees and graphs.

## Memoization

Naive recursive Fibonacci recomputes the same values exponentially many times:

```python
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)   # O(2^n)
```

Caching results (**memoization**) makes it O(n):

```python
from functools import cache

@cache
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

This is the doorway to **dynamic programming**: break a problem into overlapping subproblems, and compute each once.

## Backtracking

Backtracking explores choices recursively and undoes each choice after exploring it. It generates permutations, subsets and solves puzzles:

```python
def subsets(items: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    current: list[int] = []

    def explore(i: int) -> None:
        if i == len(items):
            result.append(current.copy())
            return
        current.append(items[i])      # choose
        explore(i + 1)
        current.pop()                 # un-choose
        explore(i + 1)

    explore(0)
    return result
```

## Recursion vs loops

Any recursion can be written with a loop and an explicit stack. Prefer loops for simple linear processing (Python has no tail-call optimization), and recursion for naturally nested problems where it is clearer.

## Exercises

1. Write a recursive function that returns all file paths under a folder (use `pathlib.Path.iterdir`).
2. Count the ways to climb a staircase of n steps taking 1 or 2 steps at a time, with memoization.
3. Generate all permutations of a string using backtracking.
