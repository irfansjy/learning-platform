## Continuous integration and delivery

- **Continuous integration (CI)**: every push and pull request is automatically built and tested, so problems are found in minutes, not at release time.
- **Continuous delivery/deployment (CD)**: every change that passes CI can be (or is) deployed automatically.

Together they make releases small, frequent and boring, which is exactly what you want.

## GitHub Actions

Workflows are YAML files in `.github/workflows/`:

```yaml
# .github/workflows/ci.yml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:17
        env:
          POSTGRES_PASSWORD: test
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s --health-timeout 5s --health-retries 10
    env:
      DATABASE_URL: postgres://postgres:test@localhost:5432/postgres
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
```

Each **job** runs on a fresh virtual machine; **steps** run in order; any failing step fails the job.

Make CI required on `main` through branch protection, so nothing merges without passing.

## A deploy job

```yaml
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/deploy.sh
        env:
          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
```

- `needs: test` runs deploy only after tests pass.
- **Secrets** are stored in repository or environment settings, never in the YAML file.
- **Environments** can require manual approval for production.

## Good pipelines

- **Fast**: cache dependencies, run jobs in parallel, keep the main suite under about ten minutes.
- **Reliable**: fix or quarantine flaky tests quickly; a red build people ignore is worse than no build.
- **Same commands as local**: CI should call the same `npm run ...` scripts developers use.
- **Build once, deploy many**: build an image once and promote the same image through staging and production.
- **Pin third-party actions** to a version (or commit SHA) and grant workflows the minimum permissions they need.

## Exercises

1. Add a CI workflow to one of your projects that lints, type-checks and tests on every pull request.
2. Add a job that builds your Docker image and pushes it to GitHub Container Registry on merges to `main`.
3. Break a test on a branch, open a PR, and confirm branch protection blocks the merge.
