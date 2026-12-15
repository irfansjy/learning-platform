## Sorting in practice

In real code you call the built-in sort, which is fast (O(n log n)) and **stable** (equal items keep their order):

```python
students = [("Ada", 92), ("Linus", 85), ("Grace", 92)]
sorted(students, key=lambda s: s[1], reverse=True)
# [('Ada', 92), ('Grace', 92), ('Linus', 85)]

students.sort(key=lambda s: (-s[1], s[0]))   # by score desc, then name
```

You should still understand how sorting works, because the ideas (divide and conquer, partitioning) appear everywhere.

## Merge sort

Split in half, sort each half recursively, merge the sorted halves. Always O(n log n), uses O(n) extra memory.

```python
def merge_sort(items: list[int]) -> list[int]:
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left, right = merge_sort(items[:mid]), merge_sort(items[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]
```

## Quicksort

Pick a pivot, partition into smaller and larger items, recurse. O(n log n) on average, O(n²) in the worst case, and very fast in practice because it sorts in place.

## Binary search

On **sorted** data, binary search finds an item in O(log n) by repeatedly halving the search range:

```python
def binary_search(items: list[int], target: int) -> int:
    lo, hi = 0, len(items) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```

Off-by-one errors are the classic bug here. Test with empty lists, one item, the first and last item, and a missing item. The standard library's `bisect` module does this for you.

### Binary search on the answer

Binary search works on any **monotonic** yes/no question, not just arrays. "What is the smallest capacity that ships all packages in D days?" Guess a capacity, check feasibility, halve the range.

## Exercises

1. Find the first and last position of a target in a sorted list with duplicates, in O(log n).
2. Find the integer square root of n using binary search.
3. Merge k sorted lists into one sorted list using a heap.
