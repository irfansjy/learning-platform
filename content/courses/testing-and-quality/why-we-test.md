## Tests let you change code

The main value of automated tests is not finding bugs today; it is letting you (and your teammates, and AI assistants) **change code tomorrow** without breaking what already works. A codebase without tests becomes frightening to touch. A codebase with good tests can be refactored, upgraded and extended quickly.

Tests also act as executable documentation: they show exactly how code is meant to be used.

## The testing pyramid

| Level            | What it tests                                             | Speed        | How many                   |
| ---------------- | --------------------------------------------------------- | ------------ | -------------------------- |
| Unit             | One function or component in isolation                    | Milliseconds | Many                       |
| Integration      | Several parts together: API + database, component + hooks | Seconds      | Some                       |
| End-to-end (E2E) | The whole app through a real browser                      | Many seconds | Few, for critical journeys |

Lower levels are fast and precise; higher levels are slower but give more confidence that the system really works. Some teams prefer a "testing trophy" with more integration tests. The point is the same: a balanced mix, weighted toward what gives the most confidence per second of run time.

## What to test

Prioritize:

1. **Business rules** and calculations (grading, pricing, permissions).
2. **Edge cases**: empty input, zero, very large values, unicode, missing fields.
3. **Bugs you fixed**: write a failing test first, then fix it, so it never returns.
4. **Critical user journeys**: sign up, log in, enroll, complete a lesson.

Avoid testing:

- Framework or library internals.
- Implementation details (private helpers, internal state) that will change during refactors.
- Trivial code with no logic.

## What makes a good test

- **Tests behavior, not implementation**: it should still pass after a refactor that keeps behavior the same.
- **Readable**: arrange, act, assert, with a name that states the expected behavior.
- **Deterministic**: no dependence on the current time, random values, test order or network, unless controlled.
- **Fast**: slow suites stop being run.
- **Fails for one reason** with a clear message.

```ts
test('gives a 10% discount to orders over 100', () => {
  // arrange
  const cart = [{ price: 60, qty: 2 }]
  // act
  const total = checkoutTotal(cart)
  // assert
  expect(total).toBe(108)
})
```

## Coverage

Coverage tools report which lines ran during tests. Low coverage points to untested areas, but high coverage does not prove the tests check anything meaningful. Use it as a guide, not a target.

## Tests and AI-generated code

When an AI assistant writes code, tests are your fastest way to verify it. A strong workflow is to write (or carefully review) the tests yourself, then let the assistant implement until they pass. Be wary of AI-written tests that merely restate the implementation.

## Exercises

1. For your course API, list five behaviors you would unit test, three you would integration test and two end-to-end journeys.
2. Find a bug you fixed recently. Write the test that would have caught it.
3. Review a test suite from an open source project. Identify one test that checks implementation details and suggest how to make it test behavior instead.
