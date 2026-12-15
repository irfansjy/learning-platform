## Arrays (Python lists)

An array stores items in one contiguous block of memory, so reading item `i` is instant: the computer calculates its address directly. Python's `list` is a **dynamic array**: it over-allocates space so `append` is O(1) on average, but inserting or deleting at the front shifts every element, O(n).

Use arrays when you need ordered data and access by position.

## Hash maps (Python dicts)

A hash map stores key-value pairs. A **hash function** turns each key into a number that decides where the pair is stored, so lookup, insert and delete are O(1) on average regardless of size. Collisions (two keys hashing to the same slot) are handled internally.

Keys must be **hashable**: immutable types such as `str`, `int` and `tuple`. Lists cannot be keys.

## Pattern: counting

```python
from collections import Counter

def is_anagram(a: str, b: str) -> bool:
    return Counter(a) == Counter(b)
```

## Pattern: lookup instead of search

The classic **two-sum** problem: given numbers and a target, return indexes of two numbers that add up to it.

```python
def two_sum(nums: list[int], target: int) -> tuple[int, int] | None:
    seen: dict[int, int] = {}            # value -> index
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return seen[need], i
        seen[n] = i
    return None
```

The naive solution checks every pair, O(n²). Remembering what we have seen in a dict makes it O(n).

## Pattern: grouping

```python
from collections import defaultdict

def group_anagrams(words: list[str]) -> list[list[str]]:
    groups: defaultdict[str, list[str]] = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())
```

## Pattern: prefix sums

To answer "sum of elements from i to j" many times, precompute running totals once:

```python
def prefix_sums(nums: list[int]) -> list[int]:
    out = [0]
    for n in nums:
        out.append(out[-1] + n)
    return out

ps = prefix_sums([3, 1, 4, 1, 5])
range_sum = ps[4] - ps[1]   # sum of nums[1:4] = 1 + 4 + 1 = 6
```

## Exercises

1. Return the first non-repeating character in a string, in O(n).
2. Given a list of integers, find the length of the longest run of consecutive numbers (for example `[100, 4, 200, 1, 3, 2]` gives 4) in O(n) using a set.
3. Count how many contiguous subarrays sum to a target `k` using prefix sums and a dict.
