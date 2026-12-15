# Content format

Lessons are Markdown files in `content/`, described by typed JSON manifests. The app loads them with
`import.meta.glob` (see `src/content/index.ts`; types in `src/content/types.ts`).

```
content/
  tracks.json                      # the two tracks and their ordered course lists
  courses/<course-slug>/
    course.json                    # course manifest: modules and lessons
    <lesson-slug>.md               # one file per lesson, body only
```

## tracks.json

```json
[
  {
    "id": "software-engineer",
    "title": "Software Engineer",
    "tagline": "One line.",
    "description": "A paragraph.",
    "courses": ["programming-foundations", "web-fundamentals"]
  }
]
```

`id` is `software-engineer` or `ai-engineer`. `courses` is the recommended order (the roadmap). A
course can appear in both tracks.

## course.json

```json
{
  "slug": "programming-foundations",
  "title": "Programming Foundations",
  "summary": "One or two sentences for cards.",
  "description": "A paragraph for the course page.",
  "level": "beginner",
  "estimatedHours": 12,
  "prerequisites": [],
  "outcomes": ["Write and run small programs"],
  "modules": [
    {
      "slug": "getting-started",
      "title": "Getting started",
      "summary": "One line.",
      "lessons": [{ "slug": "your-first-program", "title": "Your first program", "minutes": 15 }]
    }
  ]
}
```

`slug` must match the folder name. `level` is `beginner`, `intermediate` or `advanced`. Slugs are
lowercase kebab-case, and lesson slugs are unique within a course.

## Lesson Markdown

- No frontmatter. Title and minutes come from `course.json`; the page renders the title as `h1`, so
  start the body at `##`.
- GitHub-flavored Markdown: tables, task lists, strikethrough.
- Fenced code blocks with a language tag (` ```ts `, ` ```python `, ` ```bash `) get syntax
  highlighting.
- Callouts: a blockquote starting with `**Note:**`, `**Tip:**` or `**Warning:**`.
- Links to lessons: `other-lesson` (same course) or `../other-course/lesson-slug`.

## Checking

`npm run content:check` validates every manifest and that each listed lesson has a `.md` file. It
also runs as part of `npm run build`.
