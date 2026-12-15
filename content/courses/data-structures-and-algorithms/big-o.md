## Why measure algorithms?

Two programs can give the same answer while one finishes in a millisecond and the other takes an hour. The difference rarely shows up on small test inputs; it appears when real data arrives. **Big-O notation** describes how an algorithm's running time (or memory) grows as the input size `n` grows, ignoring constant factors and hardware.

## The common growth rates

| Big-O      | Name         | Example                         | n = 1,000,000      |
| ---------- | ------------ | ------------------------------- | ------------------ |
| O(1)       | Constant     | Dict lookup, list index         | 1 step             |
| O(log n)   | Logarithmic  | Binary search                   | ~20 steps          |
| O(n)       | Linear       | Loop over a list                | 1,000,000 steps    |
| O(n log n) | Linearithmic | Efficient sorting               | ~20,000,000 steps  |
| O(n²)      | Quadratic    | Nested loops over the same list | 10¹² steps (hours) |
| O(2ⁿ)      | Exponential  | Trying every subset             | never finishes     |

## Reading complexity from code

```python
def contains(items: list[int], target: int) -> bool:
    for x in items:          # runs up to n times
        if x == target:
            return True
    return False             # O(n)

def has_duplicate(items: list[int]) -> bool:
    for i in range(len(items)):
        for j in range(i + 1, len(items)):   # nested: n * n / 2
            if items[i] == items[j]:
                return True
    return False             # O(n²)

def has_duplicate_fast(items: list[int]) -> bool:
    seen: set[int] = set()
    for x in items:          # n iterations, each O(1) on average
        if x in seen:
            return True
        seen.add(x)
    return False             # O(n) time, O(n) extra space
```

The last version trades memory for speed, the most common trade-off in algorithm design.

## Rules of thumb

- Drop constants: O(2n) is O(n).
- Keep the dominant term: O(n² + n) is O(n²).
- Sequential steps add; nested steps multiply.
- Halving the problem each step gives O(log n).
- Big-O usually describes the **worst case**. Some structures, like hash maps, are described by their **average** case.

## Space complexity

Memory counts too. Building a new list of size n is O(n) space; using a few variables is O(1). Recursion uses stack space proportional to its depth.

## Know your built-ins

| Python operation                             | Cost         |
| -------------------------------------------- | ------------ |
| `lst[i]`, `lst.append(x)`, `lst.pop()`       | O(1)         |
| `x in lst`, `lst.insert(0, x)`, `lst.pop(0)` | O(n)         |
| `x in my_set`, `my_dict[key]`                | O(1) average |
| `sorted(lst)`                                | O(n log n)   |

A surprising number of slow programs come from `x in some_list` inside a loop. Switch the list to a set.

## Exercises

1. Give the Big-O of: summing a list; printing every pair of items; finding the max of each row in an n by n grid.
2. Time `x in lst` versus `x in s` for a list and set of one million numbers using `time.perf_counter()`.
3. Rewrite a function that finds the common elements of two lists from O(n·m) to O(n + m).
