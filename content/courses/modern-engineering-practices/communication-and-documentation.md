## Engineering is a team sport

As teams become more distributed and as AI produces more code, the ability to explain clearly in writing has become one of the most valued engineering skills. Clear writing gets your designs approved, your PRs reviewed and your problems solved faster. It also produces better results from AI tools, which respond to clear specifications.

## Principles of clear technical writing

- **Lead with the point.** State the conclusion, decision or ask first, then the supporting detail.
- **Know your reader.** A manager needs impact and options; a reviewer needs what changed and how to test it.
- **Be specific.** "p95 latency rose from 300 ms to 1.2 s after Tuesday's deploy" beats "the site is slow".
- **Be short.** Cut words that do not carry information. Use headings, lists and tables for scanning.
- **Show, don't just tell**: examples, code snippets, screenshots, diagrams.

## The documents you will write

| Document        | Purpose                              | Key parts                                                          |
| --------------- | ------------------------------------ | ------------------------------------------------------------------ |
| README          | Get someone from zero to running     | What it is, how to run, test and deploy, where to get help         |
| PR description  | Get a fast, accurate review          | What, why, how to test, risks                                      |
| Design doc      | Agree on an approach before building | Problem, goals and non-goals, design, alternatives, risks, rollout |
| ADR             | Record a significant decision        | Context, decision, alternatives, consequences                      |
| Runbook         | Fix a known problem under pressure   | Symptoms, checks, step-by-step actions                             |
| Status update   | Keep stakeholders informed           | Progress, next steps, risks and asks                               |
| Incident review | Learn from failure                   | Timeline, impact, causes, actions                                  |

Keep docs **next to the code** (in the repo, reviewed in PRs) where possible, so they change together. Outdated docs are worse than none; update them in the same PR that changes behavior.

## Asking good questions

When you are stuck, help people help you:

```text
I'm trying to run the integration tests locally (goal).
`npm test` fails with "connection refused on 5432" (what happened).
I started Postgres with `docker compose up db` and `docker ps` shows it running (what I tried).
I suspect the test config uses a different host than compose. Is TEST_DATABASE_URL documented anywhere? (hypothesis and specific ask)
```

## Status updates

A good weekly update fits in a few lines:

```text
Done: enrollment API merged and deployed behind a flag (10% of users).
Next: progress tracking endpoints; target Thursday.
Risks: certificate emails depend on the email provider migration (owner: Sam), may slip a week.
Need: a decision on whether certificates are PDF or web pages by Wednesday.
```

Flag risks early. Bad news delivered early is useful; delivered late, it is a surprise.

## Meetings and async work

Prefer **async written communication** for status and proposals, and use meetings for discussion and decisions. Send an agenda before, and decisions and owners after. Record decisions somewhere durable.

## Checklist

- [ ] Every repo has a README that gets a newcomer running in under 30 minutes
- [ ] PR descriptions explain why and how to test
- [ ] Docs change in the same PR as the behavior they describe
- [ ] Questions include goal, what happened, what you tried and a specific ask
- [ ] Status updates lead with progress, next steps, risks and asks

## Exercises

1. Ask someone to set up one of your projects using only the README. Fix everything they got stuck on.
2. Rewrite a recent vague question you asked (or invent one) using the structure above.
3. Write a one-page design doc for a feature, share it with someone, and revise it based on their feedback.
