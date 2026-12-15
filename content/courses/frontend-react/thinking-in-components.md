## Why React?

In the web fundamentals course you kept the page in sync with your data by hand: find an element, change its text, add a child. As apps grow, that manual syncing is where most bugs come from. **React** lets you describe what the UI should look like for the current data, and it updates the DOM for you whenever the data changes.

React is the most widely used UI library, and this platform is built with it.

## Setting up

```bash
npm create vite@latest react-practice -- --template react-ts
cd react-practice
npm install
npm run dev
```

Open the printed URL. Edit `src/App.tsx` and the page updates instantly.

## Components

A **component** is a function that returns UI. Component names start with a capital letter.

```tsx
function LessonCard() {
  return (
    <article className="lesson-card">
      <h3>Thinking in components</h3>
      <p>30 minutes</p>
    </article>
  )
}
```

The HTML-like syntax is **JSX**. It compiles to JavaScript function calls. Differences from HTML: `className` instead of `class`, `htmlFor` instead of `for`, every tag must be closed, and a component returns a single root element (wrap siblings in `<>...</>`).

## Props

**Props** pass data into a component, like function arguments. With TypeScript you declare their type:

```tsx
type LessonCardProps = {
  title: string
  minutes: number
  completed?: boolean
}

function LessonCard({ title, minutes, completed = false }: LessonCardProps) {
  return (
    <article className="lesson-card">
      <h3>
        {completed && '✓ '}
        {title}
      </h3>
      <p>{minutes} minutes</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <LessonCard title="Thinking in components" minutes={30} completed />
      <LessonCard title="State and events" minutes={30} />
    </main>
  )
}
```

Curly braces `{}` embed any JavaScript expression in JSX. Props are **read-only**: a component never changes its own props.

## Composition and children

Components nest inside each other. The special `children` prop lets a component wrap arbitrary content:

```tsx
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

;<Card title="Progress">
  <p>4 of 11 lessons complete</p>
</Card>
```

## Breaking a design into components

Given a mockup of a course page:

1. Draw boxes around each piece of UI and name them: `CoursePage`, `CourseHeader`, `ModuleList`, `ModuleSection`, `LessonRow`, `ProgressBar`.
2. A component should ideally do one thing. If it grows large, split it.
3. Decide what data each needs as props. Data flows **down** from parents to children.

This "thinking in components" step, done before you code, is the most important React skill.

## Exercises

1. Build a `CourseCard` component that shows a title, level badge, estimated hours and a list of outcomes passed as props.
2. Render a grid of three `CourseCard`s from an array using `.map()` (you will need a `key` prop; see the lists lesson).
3. Sketch the component tree for this platform's lesson page: header, sidebar with modules, lesson content, next and previous buttons.

## Further reading

- [react.dev: Thinking in React](https://react.dev/learn/thinking-in-react)
