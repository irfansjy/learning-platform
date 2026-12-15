## Testing like a user

**End-to-end (E2E) tests** drive a real browser through your running application: click, type, navigate, assert. They catch problems no other test can, such as a broken build, a misconfigured route, or a frontend and backend that disagree. They are slower and more fragile, so reserve them for **critical user journeys**.

**Playwright** is the leading E2E tool. It runs Chromium, Firefox and WebKit, waits automatically for elements, and records traces for debugging.

```bash
npm init playwright@latest
```

## A first test

```ts
// e2e/lesson.spec.ts
import { expect, test } from '@playwright/test'

test('student can open a lesson and mark it complete', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Software Engineer' }).click()
  await page.getByRole('link', { name: 'Programming Foundations with Python' }).click()
  await page.getByRole('link', { name: 'How programs run' }).click()

  await expect(page.getByRole('heading', { level: 1, name: 'How programs run' })).toBeVisible()

  await page.getByRole('button', { name: 'Mark as complete' }).click()
  await expect(page.getByText('1 of 11 lessons complete')).toBeVisible()
})
```

Run with `npx playwright test`. Use `--ui` for an interactive mode, and `npx playwright codegen localhost:5173` to record actions into code.

## Locators

Prefer locators that reflect what users see:

1. `getByRole('button', { name: 'Save' })`
2. `getByLabel('Email')`
3. `getByText('Welcome back')`
4. `getByTestId('lesson-sidebar')` as a last resort

Role-based locators double as accessibility checks: if Playwright cannot find your button by role, neither can a screen reader.

## Avoiding flaky tests

A **flaky** test sometimes passes and sometimes fails without code changes. Flaky tests destroy trust in the suite. Prevent them:

- Never use fixed waits (`waitForTimeout`). Use web-first assertions like `toBeVisible()`, which retry until a timeout.
- Make each test independent: create its own user and data, often through an API call or database seed rather than the UI.
- Reuse a logged-in state with Playwright's `storageState` instead of logging in through the UI in every test.
- Control external services and time.

## In CI

Playwright runs headless in CI. Configure the `webServer` option so it starts your app first, and upload the HTML report and traces as build artifacts so failures can be debugged.

```ts
// playwright.config.ts
export default defineConfig({
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
  use: { baseURL: 'http://localhost:4173', trace: 'on-first-retry' },
  retries: process.env.CI ? 2 : 0,
})
```

## Exercises

1. Write E2E tests for two critical journeys in your course catalog project.
2. Add an accessibility scan with `@axe-core/playwright` to one test.
3. Introduce a deliberate race (a delayed API response) and confirm your test still passes without fixed waits.
