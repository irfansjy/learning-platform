## Your README is the interview before the interview

Many reviewers spend under two minutes on a project. The README decides whether they dig deeper. Write it for a busy engineer who has never heard of your project.

## README template

```markdown
# Lesson Tutor

An AI study assistant that answers questions about course material with citations.
**Live demo:** https://... · **Video (2 min):** https://...

![Screenshot](docs/screenshot.png)

## What it does

- Answers questions grounded in 127 lessons, citing the exact sections used
- Admits when the material does not cover a question
- Generates practice quizzes per lesson

## How it works

Architecture diagram and a short explanation of the main components and data flow.

## Key decisions

- Hybrid search with reranking: improved top-3 retrieval from 71% to 89% on a 60-question eval
- pgvector instead of a separate vector database to keep operations simple
- Prompt caching cut cost per question by 60%

## Running locally

Exact commands to install, configure and run.

## Testing and evaluation

How to run tests and evals; latest results.

## What I would do next

Honest limitations and next steps.
```

The **Key decisions** section is the most valuable part: it shows judgment, trade-offs and measurement, which is what distinguishes engineers from tutorial-followers.

## Case studies

For your best one or two projects, write a longer case study (a blog post or a page on your portfolio site):

1. **The problem** and who has it.
2. **Constraints** (time, cost, data).
3. **Approach**, including what you tried that did not work.
4. **Results**, with numbers where possible.
5. **What you learned.**

These double as interview preparation: "Tell me about a project you're proud of" is asked in almost every interview.

## Code hygiene reviewers notice

- Consistent formatting and linting.
- No secrets, no committed `node_modules` or `.venv`.
- Meaningful commit messages and a clean history.
- Tests that run in CI, with a passing badge.
- A license file if the code is meant to be reused.

## Exercises

1. Rewrite the README of your best project using the template above.
2. Ask someone unfamiliar with the project to read the README for two minutes and explain back what it does. Fix whatever they missed.
3. Write a 600 to 1,000 word case study for one project.
