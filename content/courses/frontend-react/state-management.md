## Where should state live?

Most "state management" problems are solved by putting state in the right place:

| Kind of state                                              | Where it belongs                             |
| ---------------------------------------------------------- | -------------------------------------------- |
| Local UI state (is this dropdown open?)                    | `useState` in the component                  |
| Shared by a few nearby components                          | Lift to the common parent                    |
| Server data (courses, user profile)                        | A data-fetching cache such as TanStack Query |
| Shareable view state (filters, page, tab)                  | The URL                                      |
| App-wide client state (theme, signed-in user, preferences) | Context or a small store                     |

Before reaching for a library, ask which row your state is in.

## Context

**Context** passes a value deep into the tree without threading props through every level:

```tsx
import { createContext, useContext, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<{ theme: Theme; toggle: () => void } | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')
  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
```

> **Note:** In React 19 you render the context itself as the provider (`<ThemeContext value={...}>`). Older code uses `<ThemeContext.Provider value={...}>`.

Every component that reads a context re-renders when its value changes, so keep contexts focused (theme, auth) rather than one giant "app state" context.

## useReducer for complex updates

When state has many related fields and transitions, a **reducer** centralizes the logic:

```tsx
type QuizState = { index: number; answers: Record<string, string>; finished: boolean }
type Action =
  { type: 'answer'; questionId: string; choice: string } | { type: 'next' } | { type: 'reset' }

function quizReducer(state: QuizState, action: Action): QuizState {
  switch (action.type) {
    case 'answer':
      return { ...state, answers: { ...state.answers, [action.questionId]: action.choice } }
    case 'next':
      return { ...state, index: state.index + 1 }
    case 'reset':
      return { index: 0, answers: {}, finished: false }
  }
}

const [state, dispatch] = useReducer(quizReducer, { index: 0, answers: {}, finished: false })
```

Reducers are pure functions, so they are trivial to unit test.

## External stores

For larger apps with lots of shared client state, small libraries such as **Zustand** or **Jotai** offer a simple global store with fine-grained updates. Redux Toolkit remains common in existing enterprise codebases. You will meet all of them on the job; the concepts above transfer directly.

## Exercises

1. Add a theme context to your app with a toggle in the header, persisted with your `useLocalStorage` hook.
2. Build a multi-step quiz with `useReducer` and write unit tests for the reducer.
3. Take an app you built earlier and classify each piece of state using the table above. Move anything that is in the wrong place.
