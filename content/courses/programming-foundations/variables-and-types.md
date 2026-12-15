## Variables are names for values

A variable is a name that refers to a value stored in memory. You create one with `=`, which means "assign", not "equals":

```python
course = "Python"
lessons = 11
progress = 0.25
```

You can reassign a variable at any time, even to a different type. Python is **dynamically typed**: the type belongs to the value, not to the name.

## The core types

| Type       | Example         | Used for        |
| ---------- | --------------- | --------------- |
| `int`      | `42`, `-7`      | Whole numbers   |
| `float`    | `3.14`, `0.1`   | Decimal numbers |
| `str`      | `"hello"`       | Text            |
| `bool`     | `True`, `False` | Yes/no facts    |
| `NoneType` | `None`          | "No value yet"  |

Check any value's type with `type()`:

```python
>>> type(42)
<class 'int'>
>>> type("42")
<class 'str'>
```

`42` and `"42"` are different things. `"42" + 1` fails, while `int("42") + 1` gives `43`. Converting between types with `int()`, `float()`, `str()` and `bool()` is called **casting**.

## Working with numbers

```python
7 + 2    # 9
7 - 2    # 5
7 * 2    # 14
7 / 2    # 3.5  (always a float)
7 // 2   # 3    (floor division)
7 % 2    # 1    (remainder, "modulo")
7 ** 2   # 49   (power)
```

> **Warning:** Floats are approximations. `0.1 + 0.2` gives `0.30000000000000004`. For money, use whole cents as `int` or Python's `decimal.Decimal`.

## Working with strings

```python
title = "learning platform"
title.upper()          # 'LEARNING PLATFORM'
title.title()          # 'Learning Platform'
len(title)             # 17
title[0]               # 'l'   (indexes start at 0)
title[-1]              # 'm'   (negative counts from the end)
title[0:8]             # 'learning'  (slice: start up to, not including, end)
"plat" in title        # True
title.replace(" ", "-")  # 'learning-platform'
```

Strings are **immutable**: methods like `upper()` return a new string rather than changing the original.

## Booleans and comparisons

Comparisons produce booleans: `==`, `!=`, `<`, `<=`, `>`, `>=`. Combine them with `and`, `or`, `not`:

```python
age = 20
has_ticket = True
can_enter = age >= 18 and has_ticket   # True
```

## Naming rules

Use `snake_case` for variables (`total_price`), start with a letter or underscore, and avoid Python keywords like `class` or `for`. Choose names that explain meaning: `days_until_deadline` beats `d`.

## Exercises

1. Store your name, age and favorite language in variables and print a sentence using an f-string.
2. Given `email = "  Ada@Example.COM "`, produce `"ada@example.com"` using string methods.
3. Predict, then check in the REPL: `10 / 4`, `10 // 4`, `10 % 4`, `"3" * 3`, `bool("")`, `bool("0")`.
