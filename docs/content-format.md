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

## exam.json (optional)

Each course can have a multiple-choice question bank at `content/courses/<course-slug>/exam.json`.
The exam page (`/courses/<slug>/exam`, or `?module=<module-slug>` for one module) draws a random
set from it, shuffles the choices, scores the attempt and then shows each answer with its
explanation and a link to the lesson.

```json
{
  "questions": [
    {
      "id": "variables-const-reassign",
      "module": "getting-started",
      "lesson": "variables-and-types",
      "question": "What happens when you reassign a `const` variable?",
      "choices": [
        "It throws a TypeError",
        "It silently keeps the old value",
        "It creates a new variable"
      ],
      "answer": 0,
      "explanation": "`const` bindings cannot be reassigned; doing so throws a `TypeError`."
    }
  ]
}
```

- `id` is kebab-case and unique within the course.
- `module` must be a module slug in `course.json`; `lesson` is optional and must be in that module.
- `question`, each choice and `explanation` are Markdown (inline code, fenced code blocks, lesson
  links). `choices` has 2 to 6 distinct entries; `answer` is the 0-based index of the correct one.
- Choices are shuffled when shown, unless one says "All of the above" or "None of the above".
- Write plausible wrong answers, and make the explanation say why the right one is right (and,
  where useful, why a tempting wrong one is wrong).
- Exam scores are stored in localStorage under `lp.exams.v1` (`src/exams/store.ts`).

## Checking

`npm run content:check` validates every manifest, that each listed lesson has a `.md` file, and every `exam.json`. It
also runs as part of `npm run build`.
