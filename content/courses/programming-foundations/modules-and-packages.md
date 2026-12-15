## Modules

Any `.py` file is a **module**. As programs grow, split them into modules by responsibility:

```text
grades/
  main.py
  grading.py
```

```python
# grading.py
def letter_grade(score: int) -> str:
    if score >= 90:
        return "A"
    if score >= 80:
        return "B"
    return "C"
```

```python
# main.py
from grading import letter_grade

print(letter_grade(85))
```

### The `__main__` guard

Code at the top level of a module runs when the module is imported. To run code only when the file is executed directly, use:

```python
def main() -> None:
    print("running")

if __name__ == "__main__":
    main()
```

## The standard library

Python ships with a large standard library: `pathlib`, `json`, `csv`, `datetime`, `random`, `math`, `collections`, `itertools`, `re`, `unittest` and many more. Check it before installing anything.

```python
from datetime import date
from collections import Counter

print(date.today().isoformat())
print(Counter("mississippi").most_common(2))
```

## Third-party packages

Thousands more packages live on [PyPI](https://pypi.org/). You install them per project inside a **virtual environment**, an isolated folder of packages, so different projects do not conflict.

With uv (recommended):

```bash
uv init grades-app      # creates pyproject.toml
cd grades-app
uv add requests         # installs and records the dependency
uv run main.py          # runs inside the project's environment
```

With the built-in tools:

```bash
python3 -m venv .venv
source .venv/bin/activate       # Windows: .venv\Scripts\activate
pip install requests
```

`pyproject.toml` records your dependencies so anyone can recreate your environment. Commit it to Git; never commit the `.venv` folder.

## Packages

A folder of modules is a **package**. Import from it with dotted paths:

```text
app/
  __init__.py
  models.py
  services/
    __init__.py
    billing.py
```

```python
from app.services.billing import create_invoice
```

## Exercises

1. Split your to-do program into `storage.py` (load and save) and `main.py` (user interaction).
2. Create a project with uv, add the `rich` package, and use it to print a colored table of your to-dos.
3. Use `collections.Counter` to find the most common letter in a sentence.
