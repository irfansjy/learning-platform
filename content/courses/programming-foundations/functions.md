## Why functions?

A **function** is a named, reusable block of code. Functions let you:

- avoid repeating yourself,
- give a meaningful name to a piece of logic,
- test small pieces in isolation.

```python
def area_of_rectangle(width, height):
    return width * height

print(area_of_rectangle(3, 4))   # 12
```

`def` defines the function; `width` and `height` are **parameters**; `3` and `4` are the **arguments** passed in; `return` sends a value back to the caller. A function without `return` returns `None`.

## Parameters in depth

```python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

greet("Ada")                     # 'Hello, Ada!'
greet("Ada", "Welcome")          # positional
greet(greeting="Hi", name="Ada") # keyword arguments, any order
```

Default values make parameters optional. Keyword arguments make calls easier to read when there are several parameters.

## Type hints

Python lets you annotate the types a function expects and returns. They are not enforced at runtime, but editors and tools like `mypy` use them to catch mistakes:

```python
def average(numbers: list[float]) -> float:
    if not numbers:
        return 0.0
    return sum(numbers) / len(numbers)
```

Use type hints in everything you write from now on. They document intent and they become essential in larger codebases, and in TypeScript later.

## Scope

Variables created inside a function are **local**: they exist only while the function runs.

```python
def make_total():
    total = 10
    return total

make_total()
print(total)  # NameError: total is not defined
```

Prefer passing values in as parameters and returning results, rather than reading or changing variables defined outside the function. Functions that depend only on their inputs are called **pure** and are the easiest to test and reason about.

## Docstrings

Describe what a function does with a docstring, the first string in its body:

```python
def celsius_to_fahrenheit(celsius: float) -> float:
    """Convert a temperature from Celsius to Fahrenheit."""
    return celsius * 9 / 5 + 32
```

## Functions are values

In Python you can pass functions around like any other value. This is used constantly, for example to customize sorting:

```python
words = ["banana", "kiwi", "apple"]
sorted(words, key=len)   # ['kiwi', 'apple', 'banana']
```

## Exercises

1. Write `is_palindrome(text: str) -> bool` that ignores case and spaces ("Never odd or even" is a palindrome).
2. Write `count_vowels(text: str) -> int`.
3. Refactor your tip calculator from the first-program lesson into a function `calculate_tip(bill: float, percent: float) -> tuple[float, float]` returning the tip and total.
