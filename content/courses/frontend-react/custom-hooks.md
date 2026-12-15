## Reusing stateful logic

When several components need the same stateful behavior, extract it into a **custom hook**: a function whose name starts with `use` and that calls other hooks.

```tsx
import { useEffect, useState } from 'react'

function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key)
    return stored !== null ? (JSON.parse(stored) as T) : initial
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}

// usage
const [completed, setCompleted] = useLocalStorage<string[]>('completed-lessons', [])
```

The function passed to `useState` (a **lazy initializer**) runs only on the first render, so we only read `localStorage` once.

Each component that calls a custom hook gets its **own** independent state. Hooks share logic, not data.

## More examples

A debounced value, useful for search boxes:

```tsx
function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(id)
  }, [value, delayMs])
  return debounced
}
```

Tracking a media query:

```tsx
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}
```

## useRef

`useRef` holds a mutable value that does **not** trigger re-renders, or a reference to a DOM element:

```tsx
function AutoFocusInput() {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inputRef.current?.focus()
  }, [])
  return <input ref={inputRef} aria-label="Search" />
}
```

## Guidelines

- Extract a hook when logic is duplicated or when it makes a component easier to read.
- Name hooks after what they provide (`useCourseProgress`), not how they work.
- Keep the rules of hooks: call them at the top level, and only from components or other hooks.

## Exercises

1. Write `useCourseProgress(courseSlug)` that returns the completed lesson slugs for a course, a `toggle(slug)` function and a percentage, persisted in `localStorage`.
2. Write `useFetch<T>(url)` that returns `{ data, error, isLoading }` and cancels stale requests.
3. Write `useKeyboardShortcut(key, callback)` and use it to go to the next lesson on the right arrow key.
