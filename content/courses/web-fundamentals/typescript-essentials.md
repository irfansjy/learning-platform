## Why TypeScript?

TypeScript is JavaScript with **static types**. A compiler checks your code before it runs and catches whole categories of bugs: typos in property names, passing a string where a number is expected, forgetting that a value might be `undefined`. It also powers editor autocomplete. Most professional JavaScript codebases, including this platform, use TypeScript.

TypeScript compiles to plain JavaScript; types disappear at runtime.

## Basic types

```ts
let title: string = 'Web Fundamentals'
let lessons: number = 7
let published: boolean = true
let tags: string[] = ['web', 'beginner']

// Usually you let TypeScript infer:
const minutes = 30   // inferred as number
```

## Object types

```ts
type Lesson = {
  slug: string
  title: string
  minutes: number
  completed?: boolean   // optional
}

function totalMinutes(lessons: Lesson[]): number {
  return lessons.reduce((sum, l) => sum + l.minutes, 0)
}
```

`interface Lesson { ... }` is a near-equivalent alternative. Pick one style per codebase.

## Union types and narrowing

A union says a value can be one of several types. TypeScript forces you to check which before using it:

```ts
type Level = 'beginner' | 'intermediate' | 'advanced'

function badge(level: Level): string {
  switch (level) {
    case 'beginner':
      return 'green'
    case 'intermediate':
      return 'yellow'
    case 'advanced':
      return 'red'
  }
}

function formatName(name: string | null): string {
  if (name === null) return 'Anonymous'
  return name.toUpperCase()   // TypeScript knows name is a string here
}
```

### Discriminated unions

A common pattern for modeling states:

```ts
type RequestState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T }

function render(state: RequestState<Lesson[]>) {
  if (state.status === 'success') {
    console.log(state.data.length)   // data is only available here
  }
}
```

## Generics

Generics let a function or type work with any type while keeping type safety:

```ts
function first<T>(items: T[]): T | undefined {
  return items[0]
}

const l = first([{ slug: 'a', title: 'A', minutes: 5 }])  // Lesson-like | undefined
```

## Typing data from outside

Data from APIs or files is not checked by the compiler. Validate it at runtime with a library such as [Zod](https://zod.dev/), which also produces the TypeScript type:

```ts
import { z } from 'zod'

const LessonSchema = z.object({
  slug: z.string(),
  title: z.string(),
  minutes: z.number().int().positive(),
})
type Lesson = z.infer<typeof LessonSchema>

const lesson = LessonSchema.parse(await res.json())  // throws if the shape is wrong
```

## Setting up

```bash
npm create vite@latest my-app -- --template react-ts
```

This scaffolds a TypeScript project with a `tsconfig.json`. Keep `"strict": true`; strict mode is where most of TypeScript's value comes from.

## Exercises

1. Convert your task list from the DOM lesson to TypeScript, with a `Task` type.
2. Model a course (with modules and lessons) as TypeScript types and write a function returning completion percentage given a set of completed lesson slugs.
3. Write a `RequestState<T>` render function that handles all three states, and confirm TypeScript complains if you forget one (hint: use a `never` check in the `default` case).
