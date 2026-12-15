# Learning Platform

A learning platform for people who want to become software engineers and AI engineers.

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4 (via `@tailwindcss/vite`)
- [React Router](https://reactrouter.com) (data router)
- ESLint (typescript-eslint, react-hooks, react-refresh) + Prettier

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command                | What it does                     |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the dev server             |
| `npm run build`        | Type-check and build for prod    |
| `npm run preview`      | Serve the production build       |
| `npm run lint`         | Run ESLint                       |
| `npm run typecheck`    | Run the TypeScript compiler      |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |

## Project structure

```
src/
  components/   Shared UI (Header, Footer)
  layouts/      Page layouts (RootLayout)
  pages/        Route pages (HomePage, NotFoundPage)
  router.tsx    Route definitions
  main.tsx      App entry
```

TypeScript is pinned to 6.0 because typescript-eslint does not yet support TypeScript 7.
