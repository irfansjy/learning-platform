## What Git does

**Git** records snapshots of your project over time. With it you can see what changed and why, undo mistakes, work on several things in parallel, and collaborate without overwriting each other's work. Every professional codebase uses version control, and almost all use Git.

## One-time setup

```bash
git config --global user.name "Ada Lovelace"
git config --global user.email "ada@example.com"
git config --global init.defaultBranch main
```

## The three areas

Git moves changes through three places:

1. **Working directory**: your files as you edit them.
2. **Staging area** (index): the changes you have chosen for the next snapshot.
3. **Repository**: the history of committed snapshots.

```bash
git init                      # start tracking a folder
git status                    # what changed?
git add app.py                # stage a file
git add .                     # stage everything
git commit -m "Add tip calculator"
git log --oneline             # view history
```

## Seeing changes

```bash
git diff              # unstaged changes
git diff --staged     # what you are about to commit
git show HEAD         # the latest commit
```

Make a habit of reading `git diff --staged` before each commit. It catches debug prints, secrets and accidental changes.

## Good commits

- **Small and focused**: one logical change per commit.
- **Clear messages**: a short summary in the imperative mood ("Add login form", not "added stuff"), optionally followed by a blank line and an explanation of why.

## Ignoring files

Create `.gitignore` to keep generated files and secrets out of the repository:

```text
.venv/
node_modules/
__pycache__/
.env
dist/
```

## Undoing things

```bash
git restore app.py            # discard unstaged changes to a file
git restore --staged app.py   # unstage, keep the changes
git commit --amend            # fix the last commit (only if not pushed yet)
git revert <commit>           # make a new commit that undoes an old one
```

> **Warning:** Avoid rewriting history that others already have (for example `git push --force` on a shared branch). `git revert` is the safe way to undo published commits.

## Remotes

A **remote** is a copy of the repository on a server such as GitHub.

```bash
git clone https://github.com/user/repo.git
git push origin main     # send your commits
git pull                # fetch and merge others' commits
```

## Exercises

1. Turn your Python study tracker into a Git repository with a `.gitignore` and at least three meaningful commits.
2. Make a change, stage it, then unstage it. Make another change and discard it.
3. Create a repository on GitHub and push your project to it.
