## Why the terminal still matters

Graphical interfaces are great for browsing, but engineers live in the terminal because it is **precise, scriptable and universal**. Servers usually have no graphical interface at all, Git and most developer tools are command-line first, and a command you type once can be saved in a script and repeated forever. AI coding agents also work largely through the terminal, so reading what they run is part of supervising them.

A **shell** (bash, zsh, PowerShell) reads the commands you type and runs programs. The **terminal** is the window the shell runs in. On macOS and Linux the default is zsh or bash; on Windows, use PowerShell or install WSL (Windows Subsystem for Linux) to get a Linux shell, which matches what most servers run.

## Anatomy of a command

```bash
ls -la ~/projects
```

- `ls` is the **command** (list directory contents).
- `-la` are **options** (flags): `-l` long format, `-a` include hidden files.
- `~/projects` is an **argument**: what to act on. `~` means your home folder.

Most commands accept `--help`, and `man ls` opens the manual on macOS and Linux.

## Moving around

```bash
pwd                 # print working directory: where am I?
ls                  # what is here?
cd projects         # move into a folder
cd ..               # up one level
cd ~                # home
cd -                # back to the previous folder
```

Paths are either **absolute** (start from the root, `/Users/ada/projects`) or **relative** (start from where you are, `projects/app`). `.` means the current folder and `..` its parent.

> **Tip:** Press `Tab` to autocomplete file and folder names, and the up arrow to recall previous commands. `Ctrl+R` searches your command history. These three shortcuts save hours.

## Creating, copying, moving, deleting

```bash
mkdir -p app/src        # make folders (-p creates parents too)
touch app/README.md     # create an empty file
cp README.md notes.md   # copy
mv notes.md docs/       # move or rename
rm notes.md             # delete a file
rm -r old-folder        # delete a folder and its contents
```

> **Warning:** `rm` does not use the trash. Deleted files are gone. Double-check before running `rm -r`, and never run commands you do not understand from the internet, especially with `sudo`.

## Looking inside files

```bash
cat README.md            # print a whole file
less big.log             # scroll through a long file (q to quit)
head -n 20 data.csv      # first 20 lines
tail -f server.log       # follow a log as it grows
```

## Exercises

1. Using only the terminal, create a folder `terminal-practice` with subfolders `notes` and `code`, create a file in each, then rename one file.
2. Find out what the `-h` flag does for `ls` and `du` by reading their help.
3. Use `Ctrl+R` to find and rerun a command you typed earlier.
