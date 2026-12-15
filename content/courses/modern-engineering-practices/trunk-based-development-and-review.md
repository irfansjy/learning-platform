## Small batches win

The single most useful habit in modern delivery is working in **small batches**. A 50-line change is easy to review, easy to test, easy to roll back and unlikely to conflict. A 3,000-line change sits in review for a week, merges painfully and hides bugs.

## Trunk-based development

In **trunk-based development**, everyone integrates into one main branch ("trunk") at least daily, using short-lived branches that live for hours or a day or two, not weeks.

```text
main ──●──●──●──●──●──●──●──
        \─●─/  \─●●─/  \─●─/     short-lived branches, merged within a day or two
```

Unfinished features are merged **hidden behind feature flags** (next lesson) instead of living on long branches. Compare this with long-lived feature branches, which drift from main and end in big, risky merges.

How to keep changes small:

- Split work into vertical slices that each deliver something testable.
- Separate refactors from behavior changes into different PRs.
- Land a database migration, then the code that uses it, then the cleanup, as separate steps.
- Stack PRs when one change depends on another.

## Commit and PR hygiene

- Commit messages: a short imperative summary ("Add enrollment endpoint"), with a body explaining **why** when it is not obvious.
- Many teams use **Conventional Commits** (`feat:`, `fix:`, `docs:`) to generate changelogs automatically.
- PR descriptions: what, why, how to test, screenshots for UI, risks and rollout notes.
- Link the issue or ticket.

## Code review that helps

Reviews catch defects, spread knowledge and keep the codebase consistent. To keep them fast and useful:

- **Review quickly.** Aim to respond within a few working hours; waiting on review is one of the biggest sources of delay.
- **Automate the trivial.** Formatting and lint belong to tools, not reviewers.
- **Focus on what matters**: correctness, security, data safety, design fit, tests. See the full checklist in [Reviewing code](../testing-and-quality/reviewing-code).
- **Label severity**: blocking, question, or nit. Do not block a merge on preferences.
- **Be kind and specific.** Comment on the code, suggest alternatives, explain why.
- **Authors make review easy**: small PRs, a clear description, self-review before requesting review.

**CODEOWNERS** files route changes to the right reviewers automatically, and branch protection can require their approval.

## Checklist

- [ ] Branches live for less than two days
- [ ] Most PRs are under about 400 changed lines
- [ ] Refactors and behavior changes are in separate PRs
- [ ] Every PR has a description with why and how to test
- [ ] Reviews start within a working day, usually much sooner
- [ ] Review comments are labeled by severity

## Exercises

1. Look at your last five PRs (or commits). How large were they and how long did each take to merge?
2. Take a planned feature and break it into at least four small PRs that can merge independently.
3. Write a PR description for a recent change using the what, why, how to test structure.
