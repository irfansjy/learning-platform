## AI is part of the job now

AI coding assistants, from autocomplete in your editor to agents that read a repository, run commands and open pull requests, are now standard tools. Employers expect engineers to use them well. "Well" means being faster **without** shipping code you do not understand.

## What they are good at

- Boilerplate and repetitive code
- Explaining unfamiliar code, errors and APIs
- Drafting tests, scripts, documentation and commit messages
- Exploring approaches quickly ("show me three ways to structure this")
- Mechanical refactors across many files

## Where they go wrong

- **Plausible but wrong**: code that looks right and fails on edge cases.
- **Outdated knowledge**: deprecated APIs and old library versions.
- **Invented details**: function names, flags or packages that do not exist.
- **Missing context**: ignoring your project's conventions or requirements.
- **Security blind spots**: unvalidated input, secrets in code, overly broad permissions.

## A workflow that keeps you in control

1. **Understand the problem first.** Write down what done looks like before asking.
2. **Give context.** Relevant files, constraints, the error message, versions. Project instruction files (such as `CLAUDE.md` or `AGENTS.md`) give agents standing context about your codebase.
3. **Ask for small steps.** Review each change before the next.
4. **Read every line.** If you cannot explain what a line does, ask, or look it up.
5. **Verify with tests and by running it.** Never trust "this should work".
6. **Own the result.** You are accountable for what you commit, regardless of who typed it.

## Prompting for code

A weak request: "make login work".

A strong request:

```text
In src/auth/login.ts, the login handler returns 500 when the email does not exist.
It should return 401 with {"error": "invalid_credentials"}, the same as a wrong password,
so we don't reveal which emails are registered. Add a test in login.test.ts for both cases.
Don't change the session logic.
```

It names the file, current and desired behavior, the reason, the test, and what to leave alone.

## Learning while using AI

While you are learning, AI can short-circuit the struggle that builds skill. A useful rule:

> **Tip:** Solve exercises in this curriculum yourself first. Then ask an assistant to review your solution or show an alternative, and make sure you understand the difference.

Also practice regularly without assistance: debugging, reading stack traces and writing algorithms unaided are skills interviewers test directly.

## Exercises

1. Ask an assistant to write a function from an earlier exercise. Write three tests that try to break it. Did any fail?
2. Rewrite a vague request you have made to an assistant using the strong-request structure above and compare the results.
3. Take a piece of AI-generated code and annotate each line with what it does. Note anything you had to look up.
