## Performance: measure first

React is fast by default. Optimize only after you see a problem, using the **React DevTools Profiler** (which components rendered and why) and the browser's **Lighthouse** and Performance panels.

### Common fixes

- **Avoid unnecessary work during render.** Move expensive calculations out of hot components, or memoize them:

```tsx
const sorted = useMemo(() => sortLessons(lessons, sortKey), [lessons, sortKey])
```

- **Skip re-rendering unchanged children** with `memo` when profiling shows it matters.

> **Note:** The React Compiler can apply this memoization automatically at build time. If your project enables it, you rarely need `useMemo`, `useCallback` or `memo` by hand.

- **Virtualize long lists**: render only visible rows (TanStack Virtual) when lists reach thousands of items.
- **Code-split** routes so users download only the page they visit:

```tsx
const LessonPage = lazy(() => import('./pages/LessonPage'))
```

- **Optimize assets**: modern image formats, explicit `width`/`height`, `loading="lazy"` for below-the-fold images.

### Core Web Vitals

Google's user-centric metrics: **LCP** (how fast the main content appears), **INP** (how quickly the page responds to input), and **CLS** (how much the layout jumps). Lighthouse reports all three.

## Accessibility is part of "done"

Around one in six people has a disability. Accessible apps also work better for everyone: keyboard power users, people on slow phones, and automated tools, including AI agents navigating your site.

### Checklist

- Use semantic elements: `button` for actions, `a` for navigation, headings in order, `nav`, `main`.
- Every interactive element is reachable and usable with the keyboard, with a **visible focus** style.
- Every image has appropriate `alt` text; every input has a label.
- Text contrast meets WCAG AA (4.5:1 for normal text).
- Do not rely on color alone (add icons or text to error states).
- Announce dynamic changes: `role="alert"` for errors, `aria-live="polite"` for status updates.
- Manage focus when content changes: move focus into an opened dialog and back when it closes.
- Respect `prefers-reduced-motion`.

### Testing accessibility

1. Unplug your mouse and complete the main task with only the keyboard.
2. Run axe DevTools or Lighthouse's accessibility audit.
3. Try a screen reader: VoiceOver (macOS), NVDA (Windows).

Prefer well-tested accessible component primitives (React Aria, Radix, Headless UI) for complex widgets like dialogs, menus and comboboxes instead of building them from scratch.

## Exercises

1. Run Lighthouse on an app you built and fix the top two performance and accessibility findings.
2. Build an accessible modal dialog (or use a primitive library) and verify focus handling with the keyboard.
3. Profile a list of 5,000 items, then virtualize it and compare.

## Project: course catalog

Build a course catalog SPA for this curriculum: a home page with track cards, a course page with modules and lessons, filters stored in the URL, progress saved locally, Tailwind styling, and a Lighthouse accessibility score of at least 95.
