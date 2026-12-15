## What refactoring is

**Refactoring** means changing code's structure without changing its behavior, to make it easier to understand and change. It is done in small steps, with tests passing after each one. If behavior changes, it is not a refactor; it is a feature or a bug fix, and it belongs in a separate commit.

## Code smells

Smells are signs that code may need refactoring:

- **Long functions** that do several things.
- **Duplicated logic** in several places.
- **Unclear names**: `data`, `temp`, `handle2`.
- **Long parameter lists**, or many booleans that switch behavior.
- **Deep nesting** of `if` and loops.
- **Comments explaining confusing code** rather than the code explaining itself.
- **Shotgun surgery**: one change requires edits in many files.

## Common refactorings

### Extract function

```ts
// before
function checkout(cart: Item[], user: User) {
  let total = 0
  for (const item of cart) total += item.price * item.qty
  if (user.isMember) total *= 0.9
  if (total > 100) total -= 5
  // ...30 more lines
}

// after
function checkout(cart: Item[], user: User) {
  const total = applyDiscounts(subtotal(cart), user)
  // ...
}

const subtotal = (cart: Item[]) => cart.reduce((sum, i) => sum + i.price * i.qty, 0)

function applyDiscounts(amount: number, user: User): number {
  let result = user.isMember ? amount * 0.9 : amount
  if (result > 100) result -= 5
  return result
}
```

### Guard clauses instead of nesting

```ts
// before
function grade(submission?: Submission) {
  if (submission) {
    if (submission.answers.length > 0) {
      return score(submission)
    } else {
      return 0
    }
  } else {
    throw new Error('missing submission')
  }
}

// after
function grade(submission?: Submission) {
  if (!submission) throw new Error('missing submission')
  if (submission.answers.length === 0) return 0
  return score(submission)
}
```

### Others to know

Rename (the most valuable refactoring of all), introduce a parameter object, replace conditionals with a lookup table, and move function to where its data lives.

## Principles worth remembering

- **Clear over clever.** Code is read far more often than it is written.
- **Small functions with one job** and names that say what, not how.
- **Don't repeat yourself, but don't abstract too early.** Wait for the third duplication before abstracting; a wrong abstraction is worse than duplication.
- **Keep it simple (YAGNI).** Do not build for imagined future requirements.
- **Leave code better than you found it**, in small, safe steps.

## Tooling

Linters (ESLint, Ruff) and formatters (Prettier, Ruff format) remove style debates and catch bugs. Run them in your editor and in CI. Editor refactoring tools (rename symbol, extract function) are safer than manual edits.

## Exercises

1. Take the longest function you have written in this curriculum and refactor it in at least three committed steps, running tests after each.
2. Rewrite a deeply nested function using guard clauses.
3. Find duplicated logic in one of your projects and decide, with reasons, whether to extract it now.
