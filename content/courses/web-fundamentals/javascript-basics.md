## JavaScript for Python programmers

JavaScript is the language of the browser and, through Node.js, of many servers. If you have done the Python course, most concepts map directly; mainly the syntax differs.

| Concept           | Python         | JavaScript                       |
| ----------------- | -------------- | -------------------------------- |
| Variable          | `x = 1`        | `const x = 1` / `let x = 1`      |
| Print             | `print(x)`     | `console.log(x)`                 |
| String formatting | `f"Hi {name}"` | `` `Hi ${name}` ``               |
| List / array      | `[1, 2]`       | `[1, 2]`                         |
| Dict / object     | `{"a": 1}`     | `{ a: 1 }`                       |
| None              | `None`         | `null` / `undefined`             |
| Equality          | `==`           | `===` (always use triple equals) |
| Blocks            | indentation    | `{ }`                            |

Try examples in the browser console (F12, Console tab) or with `node` in the terminal.

## Variables

```js
const name = 'Ada' // cannot be reassigned; use by default
let count = 0 // can be reassigned
count += 1
```

Avoid the old `var` keyword.

## Control flow

```js
if (score >= 90) {
  grade = 'A'
} else if (score >= 80) {
  grade = 'B'
} else {
  grade = 'C'
}

for (const lang of ['Python', 'TypeScript']) {
  console.log(lang)
}

for (let i = 0; i < 3; i++) {
  console.log(i)
}
```

## Functions

```js
function add(a, b) {
  return a + b
}

const multiply = (a, b) => a * b // arrow function
const greet = (name = 'friend') => `Hello, ${name}!`
```

## Arrays and objects

```js
const lessons = [
  { slug: 'intro', minutes: 15 },
  { slug: 'setup', minutes: 20 },
  { slug: 'first-program', minutes: 20 },
]

const slugs = lessons.map((l) => l.slug)
const long = lessons.filter((l) => l.minutes > 15)
const total = lessons.reduce((sum, l) => sum + l.minutes, 0)

const { slug, minutes } = lessons[0] // destructuring
const updated = { ...lessons[0], minutes: 18 } // spread: copy with a change
```

`map`, `filter` and `reduce` are used constantly, especially in React.

## Truthy, falsy and equality traps

Falsy values: `false`, `0`, `''`, `null`, `undefined`, `NaN`. Note that unlike Python, an empty array `[]` is **truthy**.

> **Warning:** `==` converts types before comparing (`0 == ''` is `true`). Always use `===` and `!==`.

Use optional chaining and nullish coalescing for missing data:

```js
const city = user?.address?.city ?? 'Unknown'
```

## Modules

```js
// math.js
export function square(x) {
  return x * x
}

// main.js
import { square } from './math.js'
```

## Exercises

1. Rewrite FizzBuzz in JavaScript and run it with Node.
2. Given an array of `{ name, score }` objects, use `filter`, `map` and `reduce` to get the average score of students who passed (score at least 50).
3. Write a function that groups an array of words by their first letter into an object.
