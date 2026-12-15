## Branches

A **branch** is a movable label pointing at a commit. Branches let you develop a feature in isolation and merge it when it is ready, while `main` stays working.

```bash
git switch -c add-search      # create and switch to a new branch
# ...edit and commit...
git switch main               # go back
git branch                    # list branches
```

## Merging

When the feature is done, bring it into `main`:

```bash
git switch main
git pull                      # get the latest main first
git merge add-search
git branch -d add-search      # delete the merged branch
```

If `main` has not changed since you branched, Git does a **fast-forward**: it just moves the `main` label forward. Otherwise it creates a **merge commit** with two parents.

## Merge conflicts

A conflict happens when both branches changed the same lines. Git stops and marks the file:

```text
<<<<<<< HEAD
print("Welcome back!")
=======
print("Hello again!")
>>>>>>> add-greeting
```

To resolve:

1. Edit the file to the version you want and delete the markers.
2. `git add` the file.
3. `git commit` (or `git merge --continue`).

Conflicts are normal, not a sign that you did something wrong. Keeping branches short-lived and pulling `main` often keeps them small.

## Rebasing

`git rebase main` replays your branch's commits on top of the latest `main`, giving a straight-line history:

```bash
git switch add-search
git rebase main
```

> **Warning:** Only rebase branches that nobody else is working on. Rebasing rewrites commit history.

## A typical workflow

1. `git switch main && git pull`
2. `git switch -c short-descriptive-name`
3. Commit small steps.
4. Push the branch and open a pull request (next lesson).
5. After it merges, delete the branch and start again from step 1.

## Exercises

1. Create two branches that edit the same line of a file differently, merge both into `main`, and resolve the conflict.
2. Use `git log --oneline --graph --all` to visualize your branches before and after merging.
3. Try a rebase on a practice repository and compare the resulting history with a merge.
