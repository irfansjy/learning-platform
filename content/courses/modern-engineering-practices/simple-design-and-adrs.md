## Simple beats clever

Most codebases become hard to change not because a problem was hard, but because complexity was added that the problem did not need. Kent Beck's rules of simple design, in priority order, are a good compass. Simple code:

1. Passes the tests (it works).
2. Reveals intention (it is easy to read).
3. Has no duplication of knowledge.
4. Has the fewest elements (nothing unnecessary).

Practical habits:

- **YAGNI** ("you aren't gonna need it"): build for today's known requirements. Do not add plugin systems, generic frameworks or extra services for imagined futures.
- **Prefer boring technology**: well-understood tools your team knows. Every new database, framework or language adds operational cost. Spend novelty where it brings a real advantage.
- **Start with a modular monolith** and split services only for clear reasons (see [Design principles and patterns](../system-design/design-principles-and-patterns)).
- **Make it work, make it right, make it fast**, in that order, and measure before optimizing.
- **Delete code.** Unused features, flags and abstractions are liabilities.

## Recording decisions with ADRs

Six months from now, someone (perhaps you) will ask "why did we use pgvector instead of a vector database?" If the reasoning lived only in a meeting, it is gone. An **architecture decision record (ADR)** is a short document capturing one significant decision, stored in the repository next to the code.

```markdown
# 0007. Use pgvector for lesson search

- Status: Accepted
- Date: 2026-12-15

## Context

The AI tutor needs semantic search over about 3,000 lesson chunks, growing slowly.
We already run PostgreSQL and have a small team.

## Decision

Store embeddings in PostgreSQL with the pgvector extension and an HNSW index.

## Alternatives considered

- Managed vector database: more features at large scale, but a new service to run and pay for.
- In-memory index: simplest, but no filtering by permissions and rebuilt on every deploy.

## Consequences

One database to operate and back up; SQL filters and joins work out of the box.
If we exceed roughly tens of millions of vectors or need features pgvector lacks, revisit this decision.
```

Guidelines:

- Write an ADR for decisions that are **costly to reverse** or that people will **ask about**: frameworks, data stores, service boundaries, major library choices, security approaches.
- Keep them short (one page). Number them sequentially in `docs/adr/`.
- **Never rewrite history**: when a decision changes, write a new ADR that supersedes the old one, and mark the old one as superseded.
- Review ADRs in pull requests like code.

## Design docs for bigger work

For larger features, a short design doc before coding saves weeks: problem, goals and non-goals, proposed design, alternatives, risks, rollout and testing plan. Get feedback early, when changing direction is cheap. The communication lesson covers how to write one.

## Checklist

- [ ] New abstractions are justified by current needs, not hypothetical ones
- [ ] New technologies require a written reason
- [ ] Significant decisions are recorded as ADRs in the repo
- [ ] Superseded decisions are marked, not deleted
- [ ] Larger features start with a short design doc

## Exercises

1. Write ADRs for three decisions in one of your projects (for example framework choice, database, hosting).
2. Find an abstraction in your code that has only one implementation and no planned second one. Inline it and compare readability.
3. Write a one-page design doc for adding quizzes to the course platform, including two alternatives you rejected.
