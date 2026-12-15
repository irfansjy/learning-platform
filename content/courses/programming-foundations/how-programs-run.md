## What is a program?

A program is a precise list of instructions that a computer follows. Computers are fast but literal: they do exactly what you write, not what you meant. Learning to program is mostly learning to describe a solution so precisely that a machine can carry it out.

Every program, from a calculator to a chatbot, does three things:

1. **Takes input**: text typed by a user, a file, a web request, a sensor reading.
2. **Processes it**: calculates, compares, transforms, decides.
3. **Produces output**: text on a screen, a saved file, a response sent over the network.

Keep this input, process, output picture in mind. When you get stuck later, asking "what is my input, and what output do I want?" is often enough to get moving again.

## From source code to running program

You write programs as **source code**: plain text in a programming language such as Python, TypeScript or Go. The processor in your computer cannot read Python directly; it only understands **machine code**, very simple numeric instructions. Something has to translate.

There are two broad strategies:

| Strategy    | How it works                                                                                        | Examples                                                             |
| ----------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Compiled    | A compiler translates the whole program to machine code ahead of time, producing an executable file | C, Rust, Go                                                          |
| Interpreted | An interpreter reads your program and carries it out as it goes                                     | Python, JavaScript (with just-in-time compilation behind the scenes) |

Python is interpreted. When you run `python hello.py`, the Python interpreter reads your file, converts it to an internal form called bytecode, and executes it line by line. This is why you can change one line and rerun immediately, which makes Python great for learning and for experimentation.

> **Note:** Modern languages blur the line. JavaScript engines compile hot code to machine code while running, and TypeScript is compiled to JavaScript before it runs. The useful idea is simply: your text is translated into something the machine can execute.

## Memory, the CPU and storage

Three parts of the computer matter most to a programmer:

- **CPU (processor)**: executes instructions, billions per second.
- **Memory (RAM)**: fast, temporary storage for the data your program is using right now. It is cleared when the program ends.
- **Storage (disk/SSD)**: slow but permanent. Files live here.

When you create a variable in Python, its value lives in memory. If you want to keep data after the program exits, you must write it to storage, for example as a file or in a database. You will do both in this course.

## Bugs are normal

A **bug** is any difference between what your program does and what you wanted. Every engineer writes bugs daily; the skill is in finding them quickly. Bugs come in three flavors:

- **Syntax errors**: the code is not valid Python, so it will not even start (a missing bracket, for example).
- **Runtime errors**: the code starts but crashes partway, such as dividing by zero.
- **Logic errors**: the code runs fine but gives the wrong answer. These are the hardest because nothing tells you about them. Tests, covered later in the curriculum, exist largely to catch these.

## A first look at Python

Here is a tiny but complete program. Do not worry about running it yet; you will set up Python in the next lesson.

```python
name = input("What is your name? ")   # input
greeting = f"Hello, {name}!"           # process
print(greeting)                        # output
```

Even three lines show the input, process, output shape.

## Exercises

1. Pick an app you use daily (a maps app, a music player). Write down one input, one processing step and one output it has.
2. In your own words, explain the difference between memory and storage, and give an example of data that belongs in each.
3. Classify each bug as syntax, runtime or logic: (a) a shopping cart total that ignores the discount; (b) a program that crashes when a file is missing; (c) a forgotten closing parenthesis.

## Further reading

- [Python's official tutorial](https://docs.python.org/3/tutorial/), sections 1 and 2.
