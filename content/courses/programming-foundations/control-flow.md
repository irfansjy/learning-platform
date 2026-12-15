## Making decisions with `if`

Programs become useful when they react differently to different input. `if`, `elif` and `else` choose which block of code runs:

```python
score = 82

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(grade)  # B
```

Python uses **indentation** (four spaces by convention) to mark which lines belong to a block. Python checks the conditions top to bottom and runs only the first block whose condition is true.

### Truthiness

Any value can be used as a condition. Empty or zero values count as false: `0`, `0.0`, `""`, `[]`, `{}`, `None`. Everything else counts as true.

```python
name = input("Name: ")
if not name:
    print("You did not enter a name.")
```

## Repeating work with loops

### `for` loops

A `for` loop runs once for each item in a sequence:

```python
for language in ["Python", "TypeScript", "SQL"]:
    print(f"I am learning {language}")

for i in range(5):        # 0, 1, 2, 3, 4
    print(i * i)
```

`range(start, stop, step)` produces numbers up to but not including `stop`.

### `while` loops

A `while` loop repeats as long as a condition stays true. Use it when you do not know in advance how many times to repeat:

```python
balance = 1000
years = 0
while balance < 2000:
    balance *= 1.07
    years += 1
print(f"Doubled after {years} years")
```

> **Warning:** If the condition never becomes false, the loop runs forever. Press `Ctrl+C` in the terminal to stop it.

### `break` and `continue`

- `break` exits the loop immediately.
- `continue` skips to the next iteration.

```python
while True:
    answer = input("Type 'quit' to exit: ")
    if answer == "quit":
        break
    if answer == "":
        continue
    print(f"You typed {answer}")
```

## Putting it together: FizzBuzz

FizzBuzz is a classic warm-up: print 1 to 15, but print "Fizz" for multiples of 3, "Buzz" for multiples of 5 and "FizzBuzz" for multiples of both.

```python
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
```

Notice that the `% 15` check must come first. Order matters in `if`/`elif` chains.

## Exercises

1. Write a number guessing game: pick a secret number, let the user guess repeatedly, and print "higher" or "lower" until they get it. Count the guesses.
2. Print every year from 2000 to 2050 that is a leap year (divisible by 4, except centuries not divisible by 400).
3. Ask the user for numbers until they enter a blank line, then print the sum and the average.
