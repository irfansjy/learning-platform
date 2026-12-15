## What you will install

To write and run Python you need three things:

1. **Python itself** (version 3.12 or newer).
2. **A code editor**. We recommend [Visual Studio Code](https://code.visualstudio.com/) with the official Python extension, but any editor works.
3. **A terminal**, which is already on your computer: Terminal on macOS, Windows Terminal or PowerShell on Windows, or your Linux distribution's terminal.

## Installing Python

A modern, fast way to install and manage Python is [uv](https://docs.astral.sh/uv/), a single tool that installs Python versions, creates virtual environments and manages packages.

```bash
# macOS and Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows (PowerShell)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"

# then install Python
uv python install 3.13
```

If you prefer, download the installer from [python.org](https://www.python.org/downloads/) instead. On Windows, tick **Add python.exe to PATH** during installation.

Check that it worked:

```bash
python3 --version   # macOS/Linux
python --version    # Windows
```

You should see something like `Python 3.13.1`.

> **Tip:** If your terminal says "command not found", close and reopen it. Installers change your PATH, the list of folders the terminal searches for programs, and an already-open terminal will not see the change.

## The interactive interpreter (REPL)

Type `python3` (or `python` on Windows) with no file name to open the **REPL** (read, evaluate, print loop):

```python
>>> 2 + 3
5
>>> "ha" * 3
'hahaha'
>>> exit()
```

The REPL is perfect for quick experiments. Use it whenever you wonder "what does this do?".

## Setting up VS Code

1. Install VS Code, then open the Extensions panel and install **Python** (published by Microsoft).
2. Create a folder called `learning-python` and open it with **File > Open Folder**.
3. Create a file called `hello.py` containing `print("Hello from a file!")`.
4. Press the run button in the top right, or open the integrated terminal (**View > Terminal**) and run `python3 hello.py`.

## Exercises

1. Install Python and confirm the version from your terminal.
2. In the REPL, calculate how many seconds are in a week.
3. Create `hello.py` in a new project folder and run it both from the editor's run button and from the terminal.
