## Exceptions

When Python hits a problem it cannot continue from, it **raises an exception**. If nothing handles it, the program stops and prints a traceback. Common ones:

| Exception           | Typical cause                         |
| ------------------- | ------------------------------------- |
| `ValueError`        | Right type, wrong value: `int("abc")` |
| `TypeError`         | Wrong type: `"a" + 1`                 |
| `KeyError`          | Missing dict key                      |
| `IndexError`        | List index out of range               |
| `FileNotFoundError` | Opening a file that does not exist    |
| `ZeroDivisionError` | Dividing by zero                      |

## Handling exceptions with `try`

```python
while True:
    raw = input("Enter your age: ")
    try:
        age = int(raw)
        break
    except ValueError:
        print("Please enter a whole number.")
```

The full form has four parts:

```python
try:
    result = risky_operation()
except (ValueError, KeyError) as error:
    print(f"Could not process: {error}")
else:
    print("Runs only if no exception happened")
finally:
    print("Always runs, useful for cleanup")
```

## Catch narrowly

> **Warning:** Avoid bare `except:` or `except Exception:` around large blocks. They hide bugs you did not anticipate, including typos. Catch the specific exceptions you expect and can actually handle.

A good rule: handle an exception only where you can do something useful about it (retry, ask again, use a default). Otherwise, let it propagate so the problem is visible.

## Raising your own exceptions

Functions should fail loudly when given bad input:

```python
def withdraw(balance: float, amount: float) -> float:
    if amount <= 0:
        raise ValueError("amount must be positive")
    if amount > balance:
        raise ValueError("insufficient funds")
    return balance - amount
```

For domain-specific errors, define your own class:

```python
class InsufficientFunds(Exception):
    pass
```

## Assertions

`assert` checks something you believe must be true. It is a debugging aid, not input validation:

```python
assert len(items) > 0, "items should never be empty here"
```

## Exercises

1. Make your tip calculator from earlier keep asking until it gets a valid number.
2. Write `safe_divide(a: float, b: float) -> float | None` that returns `None` instead of crashing when `b` is zero. Then discuss: when is returning `None` better than raising?
3. Write a function `parse_score(text: str) -> int` that raises `ValueError` with a helpful message if the score is not between 0 and 100.
