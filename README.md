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

| Command                 | What it does                     |
| ----------------------- | -------------------------------- |
| `npm run dev`           | Start the dev server             |
| `npm run build`         | Type-check and build for prod    |
| `npm run preview`       | Serve the production build       |
| `npm run lint`          | Run ESLint                       |
| `npm run typecheck`     | Run the TypeScript compiler      |
| `npm run format`        | Format all files with Prettier   |
| `npm run format:check`  | Check formatting without writing |
| `npm run content:check` | Validate lesson content          |

## Project structure

```
content/        Lesson Markdown + course/track manifests (see docs/content-format.md)
scripts/        check-content.mjs (content validation, runs before build)
src/
  components/   Shared UI (Header, Footer, Markdown, CourseCard, ProgressBar)
  content/      Typed content loader (import.meta.glob over content/)
  layouts/      Page layouts (RootLayout)
  pages/        Home, Track roadmap, Catalog, Course, Lesson, Progress
  progress/     Lesson completion store (localStorage) and stats
  router.tsx    Route definitions
  main.tsx      App entry
```

## Routes

| Path                       | Page                                      |
| -------------------------- | ----------------------------------------- |
| `/`                        | Landing page                              |
| `/tracks/:trackId`         | Track roadmap with progress               |
| `/courses`                 | Catalog with search, track & level filter |
| `/courses/:course`         | Course detail and syllabus                |
| `/courses/:course/:lesson` | Lesson (Markdown, code highlighting)      |
| `/progress`                | Progress per track, export/import/reset   |

Progress is stored in `localStorage` (`lp.progress.v1`) behind `src/progress/store.ts`, so it can
later sync to an account backend.

TypeScript is pinned to 6.0 because typescript-eslint does not yet support TypeScript 7.
