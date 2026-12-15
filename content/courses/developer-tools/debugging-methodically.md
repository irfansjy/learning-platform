## Debugging is a process

Beginners debug by changing things until the bug goes away. Professionals use a loop:

1. **Reproduce** the bug reliably. If you cannot trigger it on demand, you cannot know whether you fixed it.
2. **Read** the error message and stack trace fully.
3. **Form a hypothesis**: "I think `total` is a string, not a number."
4. **Test the hypothesis** with the smallest experiment: a print, a breakpoint, a REPL check.
5. **Fix** the cause, not the symptom.
6. **Verify** the fix, and add a test so it never comes back.

## Reading stack traces

```text
Traceback (most recent call last):
  File "main.py", line 12, in <module>
    report(load("scores.json"))
  File "main.py", line 8, in report
    print(sum(scores) / len(scores))
ZeroDivisionError: division by zero
```

Start at the bottom (what happened), then walk up (how we got there). Here `scores` was empty. The real question is why `load` returned an empty list.

## Print debugging, done well

Prints are fine. Make them informative:

```python
print(f"DEBUG {scores=} {type(scores)=}")
```

The `=` inside an f-string prints both the expression and its value.

## Using a debugger

A debugger pauses your program so you can inspect everything. In Python, add `breakpoint()` where you want to stop:

```python
def report(scores):
    breakpoint()
    print(sum(scores) / len(scores))
```

Useful commands at the `(Pdb)` prompt: `p scores` (print), `n` (next line), `s` (step into), `c` (continue), `q` (quit). In VS Code, click left of a line number to set a breakpoint and run with the debugger for a visual version of the same thing. Browser DevTools offer the same for JavaScript.

## Narrowing it down

- **Binary search the code**: comment out or skip half the logic; does the bug persist?
- **Binary search history**: `git bisect` finds the commit that introduced a bug by testing halfway points.
- **Rubber duck**: explain the code line by line, out loud, to someone or something. You will often hear the bug yourself.
- **Simplify the input**: shrink the failing case to the smallest example that still fails.

> **Tip:** When you ask an AI assistant or a colleague for help, bring the reproduction steps, the full error and what you have already ruled out. The same discipline that finds bugs also gets you better help.

## Exercises

1. Take this function and find the bug using `breakpoint()`: `def average(xs): return sum(xs) / len(xs) if xs else sum(xs)`. What input breaks it, and what should it return?
2. Use `git bisect` on a practice repository where you introduce a bug several commits back.
3. Write down your debugging steps the next time you hit a bug, using the six-step loop above.
