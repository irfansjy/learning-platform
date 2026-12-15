## A process for any problem

Interviewers care as much about how you approach a problem as whether you finish. Use the same steps every time:

1. **Clarify**: restate the problem, ask about input size, edge cases, duplicates, negative numbers, empty input.
2. **Examples**: work one normal and one edge case by hand.
3. **Brute force**: describe the simplest correct solution and its complexity.
4. **Optimize**: look for a pattern below that removes repeated work.
5. **Code**: clean names, small helper functions, talk while you write.
6. **Test**: trace your examples through the code, then edge cases.

## Pattern: two pointers

Two indexes moving toward each other (or in the same direction) over sorted data:

```python
def pair_with_sum(sorted_nums: list[int], target: int) -> tuple[int, int] | None:
    lo, hi = 0, len(sorted_nums) - 1
    while lo < hi:
        s = sorted_nums[lo] + sorted_nums[hi]
        if s == target:
            return lo, hi
        if s < target:
            lo += 1
        else:
            hi -= 1
    return None
```

## Pattern: sliding window

Maintain a window over a sequence, growing the right edge and shrinking the left to keep a condition true:

```python
def longest_unique_substring(s: str) -> int:
    last_seen: dict[str, int] = {}
    start = best = 0
    for i, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= start:
            start = last_seen[ch] + 1
        last_seen[ch] = i
        best = max(best, i - start + 1)
    return best
```

## Pattern recognition cheat sheet

| Clue in the problem                                     | Try                         |
| ------------------------------------------------------- | --------------------------- |
| "Have I seen this before?", counts, pairs               | Hash map / set              |
| Sorted input, pairs, palindromes                        | Two pointers                |
| Contiguous subarray or substring                        | Sliding window, prefix sums |
| Nested structure, matching brackets, "next greater"     | Stack                       |
| Shortest path, levels, minimum steps                    | BFS                         |
| All combinations / permutations                         | Backtracking                |
| Top k, running median, scheduling                       | Heap                        |
| Overlapping subproblems, "number of ways", min/max cost | Dynamic programming         |
| Sorted data or monotonic yes/no question                | Binary search               |
| Dependencies, ordering                                  | Graph + topological sort    |

## Practicing well

- Solve by pattern, not by memorizing individual problems. Group practice by the table above.
- Time-box: if stuck for 25 minutes, read a hint, then re-solve from scratch the next day.
- Practice explaining out loud.
- Practice without AI assistance; interviews test unaided reasoning.

## Exercises

1. For each row of the cheat sheet, solve one problem on a practice site such as LeetCode or NeetCode.
2. Do one mock interview with a friend: 45 minutes, one medium problem, talk through all six steps.
3. Find the maximum sum of any contiguous subarray of size k (sliding window), then of any size (Kadane's algorithm).
