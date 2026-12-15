## Four built-in collections

| Collection | Syntax      | Ordered         | Mutable | Duplicates  | Best for                     |
| ---------- | ----------- | --------------- | ------- | ----------- | ---------------------------- |
| List       | `[1, 2, 3]` | yes             | yes     | yes         | Ordered sequences you change |
| Tuple      | `(1, 2, 3)` | yes             | no      | yes         | Fixed groups of values       |
| Dict       | `{"a": 1}`  | yes (insertion) | yes     | unique keys | Looking things up by key     |
| Set        | `{1, 2, 3}` | no              | yes     | no          | Membership and uniqueness    |

## Lists

```python
tasks = ["read", "code"]
tasks.append("test")          # add to the end
tasks.insert(0, "plan")       # add at a position
tasks.remove("read")          # remove by value
last = tasks.pop()            # remove and return the last item
tasks[0]                      # 'plan'
len(tasks)                    # 2
```

### List comprehensions

A compact way to build a list from another sequence:

```python
squares = [n * n for n in range(10)]
evens = [n for n in range(20) if n % 2 == 0]
```

## Tuples

Tuples are like lists that cannot change. Use them for values that belong together, and unpack them into variables:

```python
point = (3, 4)
x, y = point
```

## Dictionaries

A dict maps **keys** to **values**. Lookups by key are very fast, no matter how big the dict is.

```python
student = {"name": "Ada", "track": "ai-engineer", "completed": 4}
student["name"]                  # 'Ada'
student["completed"] += 1        # update
student.get("email", "unknown")  # safe lookup with a default

for key, value in student.items():
    print(key, value)
```

Counting things is a classic dict use:

```python
text = "the cat and the hat"
counts: dict[str, int] = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
# {'the': 2, 'cat': 1, 'and': 1, 'hat': 1}
```

## Sets

```python
seen = {"python", "sql"}
seen.add("python")         # no effect, already present
"sql" in seen              # True, and fast
{1, 2, 3} & {2, 3, 4}      # {2, 3} intersection
{1, 2, 3} | {3, 4}         # {1, 2, 3, 4} union
```

## Nesting

Real data is usually collections inside collections, like this list of dicts, which is exactly the shape of most JSON you will meet:

```python
courses = [
    {"slug": "python", "lessons": 11},
    {"slug": "sql", "lessons": 7},
]
total = sum(c["lessons"] for c in courses)
```

> **Warning:** Assigning a list to another name does not copy it. After `b = a`, changing `b` changes `a` too. Use `a.copy()` or `list(a)` when you need an independent copy.

## Exercises

1. Given a list of numbers, return a new list with duplicates removed but the original order kept.
2. Write `word_frequencies(text: str) -> dict[str, int]` and print the three most common words.
3. Given two lists of student names, print who is in both, and who is only in the first.
