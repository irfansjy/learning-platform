## Searching

```bash
grep -rn "TODO" src/            # find text in files, recursively, with line numbers
find . -name "*.py"             # find files by name
```

Many developers install [ripgrep](https://github.com/BurntSushi/ripgrep) (`rg`), a much faster `grep` that respects `.gitignore`.

## Pipes and redirection

The real power of the shell comes from combining small programs. A **pipe** `|` sends one command's output into another's input:

```bash
cat access.log | grep " 500 " | wc -l     # count server errors
history | grep git | tail -n 5            # last five git commands
```

**Redirection** sends output to a file:

```bash
python3 report.py > report.txt     # overwrite
python3 report.py >> report.txt    # append
python3 report.py 2> errors.txt    # standard error only
```

Programs have two output streams: **stdout** for normal output and **stderr** for errors. Keeping them separate lets you save results while still seeing problems.

## Environment variables

Environment variables are named values every program can read. They are how configuration and secrets are passed to applications:

```bash
echo $HOME
export API_BASE_URL="http://localhost:8000"
python3 -c "import os; print(os.environ['API_BASE_URL'])"
```

> **Warning:** Never hard-code API keys in source code. Read them from environment variables, often loaded from a `.env` file that is listed in `.gitignore`.

`PATH` is a special variable listing the folders the shell searches for commands. "Command not found" usually means the program's folder is not on your PATH.

## Processes

Every running program is a **process** with an ID (PID).

```bash
ps aux | grep python     # find running Python processes
kill 12345               # ask process 12345 to stop
```

In the terminal, `Ctrl+C` stops the current program and `Ctrl+Z` pauses it. Long-running servers are usually run in a separate terminal tab.

## Permissions and scripts

```bash
chmod +x deploy.sh    # make a script executable
./deploy.sh           # run it
```

A simple script saves you from retyping a sequence of commands:

```bash
#!/usr/bin/env bash
set -euo pipefail          # stop on errors and unset variables
python3 -m pytest
python3 build.py
echo "Build complete"
```

## Exercises

1. Count how many `.py` files are in a project folder using `find` and `wc -l`.
2. Write a script `backup.sh` that copies a folder into `backups/` with today's date in its name (hint: `$(date +%F)`).
3. Set an environment variable in your shell and read it from a Python program.
