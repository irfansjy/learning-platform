## AI is a teammate you must supervise

AI coding assistants and agents now write a large share of code in many teams. Used well, they make engineers much faster. Used carelessly, they produce plausible code that nobody understands, with subtle bugs and security holes. The modern practice is: **delegate generously, verify rigorously, own completely.** [Working with AI coding assistants](../developer-tools/ai-coding-assistants) covers the basics; this lesson covers team-level practice.

## Set the assistant up to succeed

- **Project instructions**: keep a file such as `CLAUDE.md` or `AGENTS.md` in the repo with the commands to build, test and lint, coding conventions, architecture notes and things to avoid. Agents read it; so do new teammates.
- **Fast, reliable checks**: an agent can only verify its work if `npm test`, `npm run lint` and `npm run typecheck` are quick and trustworthy. Good engineering practices make AI more effective.
- **Clear tasks**: state the goal, the constraints, the files involved, how to verify, and what not to touch.
- **Small steps**: ask for one reviewable change at a time, as you would from a colleague.

## Verify like a reviewer

Treat AI output as a pull request from a fast but inexperienced contributor:

1. **Run it.** Tests, type checks and the actual feature. "It compiles" is not "it works".
2. **Read every line** you will commit. If you cannot explain it, do not ship it.
3. **Check for the usual AI failure modes**: invented APIs or packages, outdated library usage, happy-path-only logic, tests that assert nothing meaningful, weakened checks (`any`, skipped tests, broad `try/except`), and unrelated changes.
4. **Check security**: input validation, authorization, secrets, injection, new dependencies.
5. **Check fit**: does it reuse existing helpers and follow project patterns, or duplicate them?

See [Reviewing code, including AI-written code](../testing-and-quality/reviewing-code) for the full checklist.

## Where AI helps most

- Boilerplate, scaffolding and repetitive edits across files
- Writing tests from a clear specification (review them carefully)
- Explaining unfamiliar code, logs and stack traces
- Drafting docs, PR descriptions, migration scripts and one-off tools
- Exploring alternatives quickly before you choose one

## Where to be most careful

- Security-sensitive code (auth, permissions, crypto, payments)
- Data migrations and anything destructive
- Concurrency and distributed systems logic
- Performance-critical paths
- Code you are learning: do it yourself first so you build the skill

## Team policies

- Know what code and data your organization allows you to share with AI tools.
- Agents that run commands should work in sandboxes or with limited permissions, and need approval for destructive actions.
- The author of a PR is accountable for it, regardless of how much an AI wrote. Some teams note AI assistance in PR descriptions.
- Keep humans in review: AI review tools are a useful extra pair of eyes, not a replacement.

## Checklist

- [ ] The repo has an instructions file with build, test and lint commands and conventions
- [ ] Checks are fast enough for an agent to run after every change
- [ ] AI-written code is run, read and reviewed before merging
- [ ] Security-sensitive and destructive changes get extra human scrutiny
- [ ] The team has a written policy on AI tool use and data sharing

## Exercises

1. Write a `CLAUDE.md` or `AGENTS.md` for one of your projects and test it by having an agent complete a small task.
2. Have an assistant implement a feature, then review its diff with the checklist above and record every issue you find.
3. Write a half-page AI usage policy for a small team: allowed tools, data rules, review requirements.
