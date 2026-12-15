## What high-performing teams do differently

Research on software delivery, most notably the DORA program's long-running studies, finds that the best teams ship **more often** and **more reliably** at the same time. Speed and stability are not a trade-off. What lets them do both is a set of practices that make every change small, checked automatically and easy to undo. This course covers those practices. Each lesson ends with a checklist you can apply to your own projects.

The first practice is simple: **let machines enforce quality** so humans can focus on what machines cannot judge.

## Formatters end style debates

A formatter rewrites code into one consistent style. Nobody argues about spaces or quotes again, and diffs show only real changes.

| Language                                 | Formatter              |
| ---------------------------------------- | ---------------------- |
| TypeScript / JavaScript / CSS / Markdown | Prettier (or Biome)    |
| Python                                   | Ruff format (or Black) |

Configure it once in the repository and run it on save in your editor.

## Linters catch bugs, not just style

Linters find likely mistakes: unused variables, missing `await`, unreachable code, unsafe comparisons, accidental `any`.

```bash
npx eslint .        # TypeScript / JavaScript
ruff check .        # Python: fast, replaces flake8, isort and many plugins
```

Start from a recommended rule set and add rules when a real bug slips through, rather than enabling everything on day one.

## Static typing

Types document intent and let the computer find a whole class of bugs before code runs. They also make large refactors, and AI-generated changes, much safer to accept.

**TypeScript**: turn on `"strict": true` in `tsconfig.json` and keep it on.

**Python**: add type hints and run a type checker such as mypy or pyright in strict mode on new code:

```python
from dataclasses import dataclass

@dataclass
class Enrollment:
    student_id: int
    course_slug: str
    progress: float

def completion_rate(enrollments: list[Enrollment]) -> float:
    if not enrollments:
        return 0.0
    done = sum(1 for e in enrollments if e.progress >= 1.0)
    return done / len(enrollments)

completion_rate(["ada"])   # the type checker reports this before it ever runs
```

Validate data at the edges of your system at runtime (Zod in TypeScript, Pydantic in Python), since static types cannot check JSON from the network. See [TypeScript essentials](../web-fundamentals/typescript-essentials) for the basics.

## Make it automatic

Checks only help if they always run:

1. **In the editor**: format on save, lint and type errors inline.
2. **Before commit**: a pre-commit hook (the `pre-commit` framework, or Husky with lint-staged) runs the fast checks on changed files.
3. **In CI**: the same commands run on every pull request and block merging when they fail.

```yaml
# .pre-commit-config.yaml (Python example)
repos:
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.8.0 # pin to the current release
    hooks:
      - id: ruff
        args: [--fix]
      - id: ruff-format
```

Expose them as scripts with the same names everywhere (`npm run lint`, `npm run typecheck`, `npm run format:check`) so developers, CI and AI agents all run identical checks.

## Code quality beyond tools

Tools cannot judge whether code is **easy to understand and change**. That still depends on clear names, small focused functions, consistent patterns and removing dead code. See [Refactoring and clean code](../testing-and-quality/refactoring-and-clean-code).

## Checklist

- [ ] A formatter is configured in the repo and runs on save
- [ ] A linter runs with a recommended rule set
- [ ] Strict type checking is on (TypeScript strict, or mypy/pyright for new Python code)
- [ ] Runtime validation at every external boundary
- [ ] Pre-commit hooks run fast checks
- [ ] CI runs format, lint and type checks and blocks merges on failure

## Exercises

1. Add a formatter, linter, type checker and pre-commit hooks to one of your projects. How many issues did the first run find?
2. Turn on strict mode in a TypeScript project (or mypy strict for one Python module) and fix the errors. Which ones were real bugs?
3. Write the three npm or uv scripts above and use them in a CI workflow.
