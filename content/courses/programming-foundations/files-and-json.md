## Reading and writing text files

Use `with open(...)` so the file is always closed, even if an error happens:

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("First line\n")
    f.write("Second line\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())
```

Modes: `"r"` read (default), `"w"` write (overwrites!), `"a"` append.

> **Tip:** Always pass `encoding="utf-8"`. Without it, the default encoding varies by operating system, which causes bugs with non-English text.

## Paths with `pathlib`

`pathlib` handles file paths portably across Windows, macOS and Linux:

```python
from pathlib import Path

data_dir = Path("data")
data_dir.mkdir(exist_ok=True)
notes = data_dir / "notes.txt"
notes.write_text("hello", encoding="utf-8")
print(notes.read_text(encoding="utf-8"))
print(notes.exists(), notes.suffix)   # True .txt
```

## JSON

**JSON** is the most common format for exchanging data between programs and over the web. It maps naturally onto Python:

| JSON             | Python           |
| ---------------- | ---------------- |
| object `{}`      | `dict`           |
| array `[]`       | `list`           |
| string           | `str`            |
| number           | `int` / `float`  |
| `true` / `false` | `True` / `False` |
| `null`           | `None`           |

```python
import json
from pathlib import Path

progress = {"student": "Ada", "completed": ["setup-python", "first-program"]}

Path("progress.json").write_text(json.dumps(progress, indent=2), encoding="utf-8")

loaded = json.loads(Path("progress.json").read_text(encoding="utf-8"))
print(loaded["completed"][0])  # setup-python
```

`json.dumps` turns Python data into a JSON string; `json.loads` parses a string back.

## CSV in one minute

For spreadsheet-like data, use the `csv` module:

```python
import csv

with open("scores.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"], int(row["score"]))
```

## Exercises

1. Write a to-do list program that loads tasks from `todo.json` at start (or an empty list if the file does not exist) and saves them on exit.
2. Read a text file and write a new file with the lines in reverse order.
3. Given a CSV of names and scores, write a JSON file containing the average score and the top student.
