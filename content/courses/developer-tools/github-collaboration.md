## Pull requests

A **pull request** (PR) asks for the changes on your branch to be merged into another branch, usually `main`. It is where teammates discuss, review and test changes before they land. Most teams require at least one approving review and passing automated checks before merging.

```bash
git switch -c fix-login-error
# ...commit...
git push -u origin fix-login-error
```

GitHub then offers a button to open a PR. You can also use the GitHub CLI: `gh pr create`.

## Writing a good PR description

Reviewers are busy. Make their job easy:

```markdown
## What

Show a clear error message when login fails instead of a blank page.

## Why

Users reported being stuck with no feedback (issue #42).

## How to test

1. Run `npm run dev`
2. Log in with a wrong password
3. You should see "Email or password is incorrect"

## Screenshots

(before / after)
```

Keep PRs small: a 100-line PR gets a careful review, a 2,000-line PR gets a rubber stamp.

## Reviewing code

When reviewing, look for, roughly in order of importance:

1. **Correctness**: does it do what it claims? What about edge cases and errors?
2. **Security and data**: user input validated? Secrets kept out? Permissions checked?
3. **Design**: does it fit the existing structure? Is anything over-complicated?
4. **Tests**: are the important behaviors covered?
5. **Readability**: clear names, no dead code.

Phrase feedback as questions or suggestions about the code, not the person: "What happens here if `user` is `None`?" Mark minor style points as non-blocking ("nit:").

## Responding to reviews

Push new commits to the same branch to address feedback; the PR updates automatically. Reply to each comment so reviewers know what changed. Disagreement is fine. Explain your reasoning and be willing to be convinced.

## Issues and project hygiene

- **Issues** track bugs and feature requests. Reference them in commits or PRs (`Fixes #42`) to close them automatically on merge.
- **README**: every repository needs one explaining what it is and how to run it.
- **Branch protection** on `main` enforces reviews and passing checks.

## Contributing to open source

Open source contributions are excellent proof of skill. The flow is the same with one extra step: **fork** the repository to your account, push your branch to the fork, and open a PR to the original. Start with issues labeled `good first issue` and read the project's `CONTRIBUTING.md` first.

## Exercises

1. Open a PR on your own project with a description using the template above, then review it yourself the next day with fresh eyes.
2. Find an open source project you use and read three merged PRs and their review comments. What did reviewers catch?
3. Make a small documentation fix to an open source project.
