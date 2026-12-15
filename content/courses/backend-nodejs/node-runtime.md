## JavaScript outside the browser

**Node.js** runs JavaScript on servers and in command-line tools. It uses the same V8 engine as Chrome, but instead of the DOM it gives you access to files, the network, processes and environment variables. Using one language across frontend and backend is a big reason TypeScript full-stack development is so popular.

Install the current LTS release from [nodejs.org](https://nodejs.org/) (or with a version manager like `fnm` or `nvm`), then:

```bash
node --version
npm --version
```

## Projects and packages

```bash
mkdir course-api && cd course-api
npm init -y
npm install express zod
npm install -D typescript tsx @types/express @types/node
npx tsc --init
```

- `package.json` lists dependencies and scripts. `package-lock.json` pins exact versions; commit both.
- `dependencies` are needed at runtime; `devDependencies` only for development.
- `node_modules/` is generated. Never commit it.

Add scripts:

```json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

> **Note:** Recent Node.js versions can run `.ts` files directly by stripping types. Tools like `tsx` add conveniences such as watch mode, and `tsc` still does the actual type checking.

## The event loop

Node runs your JavaScript on **one thread**. Slow operations (reading files, database queries, HTTP calls) are handed off to the system, and their callbacks are queued for when they finish. This makes Node excellent at handling many concurrent connections that mostly wait on I/O.

The catch: **CPU-heavy synchronous code blocks everyone.**

```ts
import { readFile } from 'node:fs/promises'

// Good: non-blocking, other requests are served while the file loads
const text = await readFile('lessons.json', 'utf8')

// Bad in a server: blocks the whole process until done
import { readFileSync } from 'node:fs'
const text2 = readFileSync('lessons.json', 'utf8')
```

For heavy computation, use worker threads, a separate service, or a background job queue.

## Built-in modules

```ts
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createHash, randomUUID } from 'node:crypto'

console.log(process.env.NODE_ENV, process.argv)
const file = path.join(import.meta.dirname, 'data', 'lessons.json')
```

Modern Node also has built-in `fetch`, a test runner (`node:test`) and `.env` file loading (`node --env-file=.env`).

## Exercises

1. Write a Node script that reads a JSON file of lessons and prints the total minutes per course.
2. Write a CLI `wordcount.ts` that takes a file path argument and prints the 10 most common words.
3. Demonstrate blocking: start a tiny HTTP server, add an endpoint that runs a 5-second busy loop, and observe another endpoint stall while it runs.
