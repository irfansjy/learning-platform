## Rendering lists

Transform arrays into elements with `.map()`. Each item needs a stable, unique `key` so React can track it between renders:

```tsx
<ul>
  {lessons.map((lesson) => (
    <li key={lesson.slug}>{lesson.title}</li>
  ))}
</ul>
```

> **Warning:** Do not use the array index as a key if items can be reordered, inserted or deleted. React will confuse items and their state. Use an ID from your data.

## Conditional rendering

```tsx
{
  isLoading && <Spinner />
}

{
  error ? <ErrorMessage error={error} /> : <LessonList lessons={lessons} />
}

if (lessons.length === 0) {
  return <EmptyState message="No lessons match your search." />
}
```

> **Warning:** `{count && <Badge />}` renders a literal `0` when count is zero. Use `{count > 0 && <Badge />}`.

## Forms

Controlled inputs plus a submit handler:

```tsx
import { useState, type FormEvent } from 'react'

type Feedback = { rating: number; comment: string }

function FeedbackForm({ onSubmit }: { onSubmit: (f: Feedback) => void }) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (comment.trim().length < 10) {
      setError('Please write at least 10 characters.')
      return
    }
    setError(null)
    onSubmit({ rating, comment: comment.trim() })
    setComment('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="rating">Rating</label>
      <select id="rating" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>

      <label htmlFor="comment">Comment</label>
      <textarea
        id="comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        aria-invalid={error !== null}
        aria-describedby={error ? 'comment-error' : undefined}
      />
      {error && (
        <p id="comment-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit">Send feedback</button>
    </form>
  )
}
```

Note the accessibility details: every field has a label, and the error is linked to the field and announced to screen readers.

## Larger forms

For forms with many fields, libraries like **React Hook Form** combined with **Zod** schemas reduce boilerplate and share validation rules with the backend. Learn the manual way first so you know what they do for you.

> **Note:** Client-side validation is for user experience only. Always validate again on the server; anyone can bypass the browser.

## Exercises

1. Build a filterable lesson list: a text input and a level dropdown that filter an array, with an empty state.
2. Build a signup form with name, email and password fields, showing errors per field after submit.
3. Make a to-do list where each item can be edited in place (click to edit, Enter to save, Escape to cancel).
