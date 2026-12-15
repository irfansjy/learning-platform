## A tip calculator

Let's build a small but useful program: a tip calculator that asks for a bill amount and a tip percentage, then prints the tip and the total.

```python
# tip.py
bill = float(input("Bill amount: "))
percent = float(input("Tip percentage: "))

tip = bill * percent / 100
total = bill + tip

print(f"Tip: {tip:.2f}")
print(f"Total: {total:.2f}")
```

Run it with `python3 tip.py`:

```text
Bill amount: 48.50
Tip percentage: 15
Tip: 7.28
Total: 55.78
```

## Line by line

- `input("Bill amount: ")` shows a prompt and waits for the user to type. It always returns **text** (a string), even if the user typed digits.
- `float(...)` converts that text into a decimal number so we can do math with it.
- `bill = ...` stores the value in a **variable** named `bill`.
- `f"Tip: {tip:.2f}"` is an **f-string**. Anything inside `{}` is evaluated and inserted. The `:.2f` part formats the number with exactly two decimal places.
- Lines starting with `#` are **comments**. Python ignores them; they are notes for humans.

## When things go wrong

Try typing `abc` as the bill amount. Python stops with a traceback ending in:

```text
ValueError: could not convert string to float: 'abc'
```

Read tracebacks from the **bottom up**: the last line says what went wrong, the lines above say where. You will learn to handle this error gracefully in the errors lesson.

## Good habits from day one

- **Name things clearly.** `bill` and `tip` beat `x` and `y`.
- **Run often.** Write two or three lines, run, check, repeat. Small steps make bugs easy to find.
- **Read the error message.** It usually tells you exactly what is wrong.

## Exercises

1. Extend the calculator to split the total between a number of people the user enters.
2. Write `temperature.py` that converts Celsius to Fahrenheit (`F = C * 9 / 5 + 32`).
3. Deliberately break the program in three different ways (a typo, a missing quote, dividing by zero) and read each error message. Which line does each one point to?
