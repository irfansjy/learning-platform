## Shift security left

Security problems are cheapest to fix before code merges. "Shifting left" means building security into everyday development (defaults, templates, automated checks) instead of relying on a review at the end. The specific vulnerabilities are covered in [Application security essentials](../devops-and-cloud/security-essentials) and, for AI systems, [Prompt injection, privacy and safety](../evals-and-llmops/ai-security-and-safety). This lesson is about habits.

## Secure defaults

Make the safe path the easy path:

- Frameworks that escape output by default; parameterized queries everywhere.
- Authentication required by default; public endpoints are explicit exceptions.
- **Authorization checked in one place** (middleware or a policy function) rather than ad hoc in each handler.
- Secure cookie settings and security headers configured once, in the app template.
- Least-privilege credentials for every service, CI job and AI agent.

```ts
// deny by default: every route requires a user unless explicitly marked public
app.use((req, res, next) => (PUBLIC_ROUTES.has(req.path) ? next() : requireUser(req, res, next)))
```

## Secrets management

- Never commit secrets. Keep `.env` in `.gitignore` and provide a `.env.example` with fake values.
- Turn on **secret scanning** with push protection so a leaked key is blocked before it reaches the remote.
- Store production secrets in a secret manager, inject them at runtime, and rotate them.
- If a secret leaks, **rotate it immediately**; removing it from Git history is not enough.

## Supply chain security

Most of your code is other people's code.

- Commit **lockfiles** and install with `npm ci` / `uv sync` for reproducible builds.
- Automate dependency updates (Dependabot or Renovate) so you patch in small steps.
- Scan for known vulnerabilities (`npm audit`, `pip-audit`, GitHub's dependency alerts).
- Check new dependencies: maintained? widely used? the right package name? (Typo-squatting and packages "hallucinated" by AI assistants are real attack vectors.)
- Pin third-party CI actions and give workflows minimal permissions.

## Automated security checks in CI

- **SAST** (static analysis) such as CodeQL or Semgrep finds risky code patterns.
- Dependency scanning, secret scanning and container image scanning.
- Treat high-severity findings like failing tests.

## Threat modeling, lightly

For any new feature that touches user data, money, permissions or AI tools, spend 15 minutes asking:

1. What are we building, and what data does it touch?
2. What can go wrong? (Who could abuse it, and how?)
3. What will we do about it?
4. Did we do a good job? (Revisit after launch.)

Write the answers in the design doc or PR description.

## Checklist

- [ ] Auth required by default; authorization enforced centrally
- [ ] Secret scanning with push protection enabled
- [ ] Lockfiles committed; automated dependency updates on
- [ ] Vulnerability and SAST scans run in CI
- [ ] A short threat model for features touching data, money, permissions or AI tools
- [ ] A documented process to rotate a leaked secret

## Exercises

1. Turn on secret scanning, Dependabot and CodeQL (or Semgrep) for one of your repositories and triage the findings.
2. Refactor an app so every route requires authentication unless listed as public.
3. Write a four-question threat model for the AI study assistant project.
