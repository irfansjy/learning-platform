## State is a component's memory

Props come from outside. **State** is data a component owns and changes over time: whether a menu is open, what the user typed, which tab is selected. Declare it with the `useState` hook:

```tsx
import { useState } from 'react'

function LikeButton() {
  const [likes, setLikes] = useState(0)

  return (
    <button type="button" onClick={() => setLikes(likes + 1)}>
      👍 {likes}
    </button>
  )
}
```

`useState(0)` returns the current value and a setter. Calling the setter **re-renders** the component with the new value. React then updates only the parts of the DOM that changed.

## Rules of state

- **Never mutate state directly.** `likes++` or `items.push(x)` will not trigger a re-render. Always call the setter with a new value.
- For arrays and objects, create copies:

```tsx
const [tasks, setTasks] = useState<string[]>([])

setTasks([...tasks, 'New task'])                       // add
setTasks(tasks.filter((t) => t !== 'Old task'))        // remove
setUser({ ...user, name: 'Ada' })                      // update a field
```

- When the next value depends on the previous one, use the **updater form**, which is safe even if several updates happen at once:

```tsx
setLikes((prev) => prev + 1)
```

- Hooks must be called at the top level of a component, never inside conditions or loops.

## Handling events

Pass a function to an event prop. React event names are camelCase:

```tsx
function SearchBox() {
  const [query, setQuery] = useState('')

  return (
    <div>
      <label htmlFor="search">Search lessons</label>
      <input
        id="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Searching for: {query}</p>
    </div>
  )
}
```

This is a **controlled input**: React state is the single source of truth for its value.

## Lifting state up

When two components need the same state, move it to their closest common parent and pass it down as props, along with callbacks to change it:

```tsx
function LessonList() {
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  function toggle(slug: string) {
    setCompleted((prev) => {
      const next = new Set(prev)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })
  }

  return (
    <>
      <ProgressBar done={completed.size} total={lessons.length} />
      {lessons.map((l) => (
        <LessonRow key={l.slug} lesson={l} done={completed.has(l.slug)} onToggle={() => toggle(l.slug)} />
      ))}
    </>
  )
}
```

## Derive, do not duplicate

If a value can be computed from existing state or props, compute it during render instead of storing it in more state. `completed.size` above is derived; storing a separate `count` would invite bugs where the two disagree.

## Exercises

1. Build a counter with increment, decrement and reset, that never goes below zero.
2. Build an accordion where clicking a module title expands its lessons, and only one module can be open at a time.
3. Build the `LessonList` above with a working progress bar.
