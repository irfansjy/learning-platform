export type TrackId = 'software-engineer' | 'ai-engineer'

export type Level = 'beginner' | 'intermediate' | 'advanced'

export type Track = {
  id: TrackId
  title: string
  tagline: string
  description: string
  /** Course slugs in recommended order. */
  courses: string[]
}

export type LessonMeta = {
  slug: string
  title: string
  minutes: number
}

export type Module = {
  slug: string
  title: string
  summary: string
  lessons: LessonMeta[]
}

export type Course = {
  slug: string
  title: string
  summary: string
  description: string
  level: Level
  estimatedHours: number
  prerequisites: string[]
  outcomes: string[]
  modules: Module[]
}

/** A lesson with its position resolved inside its course. */
export type LessonRef = LessonMeta & {
  courseSlug: string
  moduleSlug: string
  moduleTitle: string
  /** Index across the whole course, starting at 0. */
  index: number
}

/** One multiple-choice question. Question, choices and explanation are Markdown. */
export type ExamQuestion = {
  /** Unique within the course, kebab-case. */
  id: string
  /** Module slug the question tests. */
  module: string
  /** Lesson slug the answer comes from (optional). */
  lesson?: string
  question: string
  choices: string[]
  /** 0-based index into choices. */
  answer: number
  explanation: string
}

/** content/courses/<slug>/exam.json */
export type Exam = {
  questions: ExamQuestion[]
}
