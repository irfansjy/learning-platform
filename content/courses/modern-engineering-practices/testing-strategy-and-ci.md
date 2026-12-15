## A strategy, not just tests

Writing tests is covered in [Testing and Code Quality](../testing-and-quality/why-we-test). This lesson is about the **strategy**: which tests to have, when they run, and how they gate changes so the team can move fast without breaking things.

## Fast feedback first

The value of a check falls with how long it takes to get the answer. Arrange feedback in layers:

| Stage                 | What runs                                                     | Target time      |
| --------------------- | ------------------------------------------------------------- | ---------------- |
| Editor                | Types, lint                                                   | Instant          |
| Pre-commit            | Format, lint on changed files                                 | Seconds          |
| Pull request CI       | Full lint, typecheck, unit and integration tests, build       | Under 10 minutes |
| After merge / nightly | End-to-end suite, slower evals, dependency and security scans | Longer is fine   |
| Production            | Health checks, smoke tests after deploy, monitoring           | Continuous       |

If PR checks take 40 minutes, people batch changes and stop running them locally. Speed is a feature of your test suite.

## Choosing the mix

- **Unit tests** for business rules and pure logic: many, fast.
- **Integration tests** for the seams: API plus a real database, a component plus its hooks.
- **End-to-end tests** only for critical journeys: sign up, log in, enroll, pay.
- **Evals** for AI features, run like tests on a representative set (see [Why evals come first](../evals-and-llmops/why-evals-come-first)).
- **Contract tests** when separate teams own the client and server of an API.

When a bug reaches production, add a test at the **lowest level that would have caught it**.

## Continuous integration done well

Continuous integration means everyone merges small changes into the main branch frequently (at least daily), and every merge is built and tested automatically. The practices that make it work:

- **Main is always releasable.** A red main branch is the team's top priority.
- **Required checks**: branch protection blocks merging until CI passes.
- **Reproducible builds**: pinned dependency versions (lockfiles), same commands locally and in CI.
- **Parallelism and caching** to keep the pipeline fast.
- **Flaky tests are bugs.** Fix or remove them quickly; a suite that randomly fails trains people to ignore red.

```yaml
# .github/workflows/ci.yml (core of a TypeScript project)
on: [pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run format:check
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test -- --coverage
      - run: npm run build
```

See [CI/CD with GitHub Actions](../devops-and-cloud/ci-cd-with-github-actions) for the full setup.

## Measuring delivery

The four **DORA metrics** are a widely used way to see whether these practices are working:

1. **Deployment frequency**: how often you ship to production.
2. **Lead time for changes**: from commit to running in production.
3. **Change failure rate**: what share of deployments cause a failure.
4. **Time to restore service** after a failure.

Good testing and CI improve all four at once.

## Checklist

- [ ] Every repo has a documented test strategy (what is tested at which level)
- [ ] PR checks finish in under about 10 minutes
- [ ] Main is protected by required checks
- [ ] Every production bug gets a regression test
- [ ] Flaky tests are tracked and fixed, not retried forever
- [ ] Slow suites (E2E, evals, security scans) run on a schedule or after merge

## Exercises

1. Time each stage of your current pipeline and find the slowest step. Cut it by at least a third using caching or parallelism.
2. Write a one-page testing strategy for your course platform project.
3. Pick a recent bug and write the lowest-level test that would have caught it.
