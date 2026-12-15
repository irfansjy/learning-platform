## Setting up

**Vitest** is a fast test runner that shares Vite's configuration, with a Jest-compatible API.

```bash
npm install -D vitest
```

```json
{ "scripts": { "test": "vitest" } }
```

Test files sit next to the code they test: `progress.ts` and `progress.test.ts`.

## A first test

```ts
// progress.ts
export function percentComplete(completed: number, total: number): number {
  if (total <= 0) return 0
  return Math.round((completed / total) * 100)
}
```

```ts
// progress.test.ts
import { describe, expect, test } from 'vitest'
import { percentComplete } from './progress'

describe('percentComplete', () => {
  test('returns a rounded percentage', () => {
    expect(percentComplete(1, 3)).toBe(33)
  })

  test('returns 0 when there are no lessons', () => {
    expect(percentComplete(0, 0)).toBe(0)
  })

  test.each([
    [0, 10, 0],
    [5, 10, 50],
    [10, 10, 100],
  ])('%i of %i is %i%%', (done, total, expected) => {
    expect(percentComplete(done, total)).toBe(expected)
  })
})
```

Run `npm test`. Vitest watches files and reruns affected tests as you save.

## Useful matchers

```ts
expect(value).toBe(3)                      // strict equality
expect(obj).toEqual({ a: 1 })              // deep equality
expect(list).toContain('x')
expect(() => parse('')).toThrow('empty')
await expect(fetchUser(1)).resolves.toMatchObject({ id: 1 })
```

## Test doubles

Replace slow or unpredictable dependencies with fakes:

```ts
import { vi } from 'vitest'

test('sends a certificate when the course is complete', async () => {
  const sendEmail = vi.fn().mockResolvedValue(undefined)
  await completeLesson({ userId: 1, lessonsLeft: 0 }, { sendEmail })
  expect(sendEmail).toHaveBeenCalledWith(expect.objectContaining({ template: 'certificate' }))
})
```

Passing dependencies in as parameters (as with `{ sendEmail }` above) makes code easier to test than reaching for module-level mocks.

Control time with fake timers: `vi.useFakeTimers()` and `vi.setSystemTime(new Date('2026-01-01'))`.

> **Tip:** Mock at the boundaries of your system (network, email, clock), not your own internal functions. Over-mocking produces tests that pass while the real system is broken.

## Testing React components

With **React Testing Library**, test components the way users use them: find elements by role and label, not by CSS class.

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

test('marks a lesson as complete', async () => {
  render(<LessonRow lesson={{ slug: 'a', title: 'Intro' }} />)
  await userEvent.click(screen.getByRole('checkbox', { name: /intro/i }))
  expect(screen.getByRole('checkbox', { name: /intro/i })).toBeChecked()
})
```

(Configure Vitest with `environment: 'jsdom'` for component tests.)

## Test-driven development

**TDD** is a loop: write a failing test (red), make it pass with the simplest code (green), clean up (refactor). It forces you to design from the caller's point of view and to work in small, verified steps. Try it for logic-heavy code.

## Exercises

1. Write tests for the `quizReducer` from the React state management lesson, covering every action.
2. Test-drive a `slugify(title)` function with TDD: start with one test, then add cases for punctuation, spaces and unicode.
3. Write a component test for your feedback form that checks the validation error appears and is announced with `role="alert"`.
