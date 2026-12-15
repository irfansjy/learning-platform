## Side effects

Rendering should be pure: given the same props and state, a component returns the same UI. Anything that reaches outside, such as fetching data, setting timers, subscribing to events or touching the DOM directly, is a **side effect**. `useEffect` runs effects after React has updated the screen:

```tsx
import { useEffect, useState } from 'react'

function DocumentTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = `${title} | Learning Platform`
  }, [title]) // re-run only when title changes
  return null
}
```

The **dependency array** controls when the effect runs:

| Array    | Runs                                                   |
| -------- | ------------------------------------------------------ |
| omitted  | after every render (rarely what you want)              |
| `[]`     | once after the first render                            |
| `[a, b]` | after the first render and whenever `a` or `b` changes |

## Cleanup

Return a function to undo the effect. React calls it before re-running the effect and when the component unmounts:

```tsx
useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000)
  return () => clearInterval(id)
}, [])
```

> **Note:** In development, React's Strict Mode mounts components twice on purpose to reveal missing cleanups. If something runs twice in development, check your cleanup.

## Fetching data with an effect

```tsx
type Course = { slug: string; title: string }

function CourseList() {
  const [courses, setCourses] = useState<Course[]>([])
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/courses', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<Course[]>
      })
      .then((data) => {
        setCourses(data)
        setStatus('success')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error')
      })
    return () => controller.abort() // cancel if the component unmounts
  }, [])

  if (status === 'loading') return <p>Loading courses...</p>
  if (status === 'error') return <p role="alert">Could not load courses.</p>
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.slug}>{c.title}</li>
      ))}
    </ul>
  )
}
```

## Use a data-fetching library in real apps

Hand-written fetching effects get complicated quickly: caching, refetching, deduplicating identical requests, race conditions, retries. In production code, use a library such as **TanStack Query**, or your framework's data loading (React Router loaders, Next.js server components):

```tsx
import { useQuery } from '@tanstack/react-query'

function CourseList() {
  const { data, isPending, error } = useQuery({
    queryKey: ['courses'],
    queryFn: () => fetch('/api/courses').then((r) => r.json() as Promise<Course[]>),
  })
  if (isPending) return <p>Loading...</p>
  if (error) return <p role="alert">Could not load courses.</p>
  return (
    <ul>
      {data.map((c) => (
        <li key={c.slug}>{c.title}</li>
      ))}
    </ul>
  )
}
```

## You might not need an effect

Effects are for synchronizing with external systems. Do **not** use them to compute values from props or state (just compute during render) or to respond to a user event (do it in the event handler).

## Exercises

1. Build a component that shows a random quote from a public API, with a "new quote" button and loading and error states.
2. Build a search box that fetches results as the user types, debounced by 300ms, and cancels outdated requests.
3. Rewrite exercise 1 with TanStack Query and compare the amount of code.

## Further reading

- [react.dev: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
