## Bundling data and behavior

A **class** is a blueprint for creating **objects** that hold data (attributes) together with the functions that work on it (methods).

```python
class BankAccount:
    def __init__(self, owner: str, balance: float = 0.0) -> None:
        self.owner = owner
        self.balance = balance

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self.balance += amount

    def __repr__(self) -> str:
        return f"BankAccount(owner={self.owner!r}, balance={self.balance})"

account = BankAccount("Ada")
account.deposit(50)
print(account)  # BankAccount(owner='Ada', balance=50)
```

- `__init__` runs when an object is created and sets its starting state.
- `self` is the object the method is called on.
- `__repr__` controls how the object prints, which helps enormously when debugging.

## Dataclasses

For classes that mostly hold data, `dataclasses` writes the boilerplate for you:

```python
from dataclasses import dataclass, field

@dataclass
class Lesson:
    slug: str
    title: str
    minutes: int
    tags: list[str] = field(default_factory=list)

lesson = Lesson("functions", "Functions", 30)
print(lesson)   # Lesson(slug='functions', title='Functions', minutes=30, tags=[])
```

You get `__init__`, `__repr__` and `__eq__` automatically. Most modern Python code models data this way, and libraries like Pydantic (used later for LLM structured output) follow the same style.

## Inheritance and composition

A class can **inherit** from another to reuse and specialize behavior:

```python
class SavingsAccount(BankAccount):
    def add_interest(self, rate: float) -> None:
        self.balance *= 1 + rate
```

> **Tip:** Prefer **composition** (an object that holds other objects) over deep inheritance trees. "A course has lessons" is usually a better model than "a course is a special kind of lesson".

```python
@dataclass
class Course:
    title: str
    lessons: list[Lesson]

    def total_minutes(self) -> int:
        return sum(l.minutes for l in self.lessons)
```

## When to use a class

Use a class when you have data plus rules that must stay consistent (an account balance that must never go negative). Use plain functions and dicts for simple transformations. Not everything needs to be an object.

## Exercises

1. Add `withdraw` to `BankAccount` that refuses to go below zero, and a `history` list that records every transaction.
2. Model a `Course` with `Module` and `Lesson` dataclasses and write a method that returns total course minutes.
3. Load a course from a JSON file into those dataclasses.

## Project: command-line study tracker

Combine everything from this course: build a program that stores courses and completed lessons in a JSON file, lets the user mark lessons done from a menu, and prints percent complete per course. Use modules, dataclasses, exception handling and `pathlib`.
