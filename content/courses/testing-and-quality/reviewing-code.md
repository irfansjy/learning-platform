## Review is a core engineering skill

With AI assistants producing more code than ever, the ability to **read and judge code** has become as important as writing it. Reviews catch bugs, spread knowledge across the team and keep the codebase consistent. You will review code from teammates, from open source contributors and from AI tools.

## A review checklist

Work from the most to the least important:

1. **Does it solve the right problem?** Read the issue or description first. Does the change do that, and only that?
2. **Correctness**: edge cases (empty, null, large, concurrent), error handling, off-by-one mistakes, time zones.
3. **Security**: input validation, authorization on every endpoint, secrets in code, SQL injection, unsafe HTML.
4. **Data**: migrations reversible and safe on large tables? Anything that could lose or corrupt data?
5. **Tests**: do they cover the new behavior and fail if it breaks?
6. **Design**: fits existing patterns? Simpler alternative? Unnecessary new dependency?
7. **Readability**: names, structure, comments where intent is not obvious.

Run the code when the change is non-trivial. Reading is not the same as seeing it work.

## Reviewing AI-generated code

AI-written changes have characteristic failure modes. Look specifically for:

- **Invented APIs**: methods, options or packages that do not exist or belong to a different version. Check the docs.
- **Confident but wrong edge cases**: code that handles the happy path beautifully and silently mishandles empty input.
- **Tests that test nothing**: assertions that mirror the implementation, or mocks that make the test pass regardless.
- **Scope creep**: unrelated files reformatted, functions "improved" without being asked.
- **Weakened checks**: deleted or skipped tests, loosened types (`any`), broad `try/catch` that hides errors, disabled lint rules.
- **Security shortcuts**: permissive CORS, missing auth checks, logged secrets.
- **Duplicated logic** that ignores an existing helper in the codebase.

> **Tip:** Ask the author, human or AI, to explain why. "Why does this need a retry here?" An answer that does not hold up is a signal to dig deeper.

## Giving feedback

- Comment on the code, not the person.
- Explain why, and suggest an alternative.
- Label severity: blocking issue, question, or optional nit.
- Approve when it is good enough and safe, not when it matches exactly what you would have written.
- Praise good work; it reinforces good practices.

## Receiving feedback

Assume good intent, ask questions when unclear, and do not take it personally. Every engineer at every level gets review comments.

## Exercises

1. Ask an AI assistant to implement a feature in one of your projects. Review its diff using both checklists above, and record what you found.
2. Review a recent PR in an open source project and compare your findings with the maintainers' comments.
3. Rewrite three harsh or vague review comments (invent them) into specific, kind, actionable ones.
