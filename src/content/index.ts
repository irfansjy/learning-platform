import type { Course, Exam, ExamQuestion, LessonRef, Track, TrackId } from './types'

// Content lives in /content at the repo root (see content/README.md).
const trackFiles = import.meta.glob<Track[]>('/content/tracks.json', {
  eager: true,
  import: 'default',
})
const courseFiles = import.meta.glob<Course>('/content/courses/*/course.json', {
  eager: true,
  import: 'default',
})
// Question banks are large, so each course's exam loads on demand.
const examFiles = import.meta.glob<Exam>('/content/courses/*/exam.json', { import: 'default' })
const lessonFiles = import.meta.glob<string>('/content/courses/*/*.md', {
  query: '?raw',
  import: 'default',
})

const fallbackTracks: Track[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    tagline: 'From first program to production systems.',
    description:
      'Learn programming fundamentals, web development, data structures, testing, databases and how to ship real software.',
    courses: [],
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    tagline: 'Build applications on top of modern AI models.',
    description:
      'Learn Python, the math you actually need, machine learning basics, and how to build, evaluate and ship LLM-powered products.',
    courses: [],
  },
]

export const tracks: Track[] = trackFiles['/content/tracks.json'] ?? fallbackTracks

export const courses: Course[] = Object.values(courseFiles).sort((a, b) =>
  a.title.localeCompare(b.title),
)

const courseBySlug = new Map(courses.map((c) => [c.slug, c]))

export function getTrack(id: string | undefined): Track | undefined {
  return tracks.find((t) => t.id === id)
}

export function getCourse(slug: string | undefined): Course | undefined {
  return slug ? courseBySlug.get(slug) : undefined
}

/** Courses of a track, in the track's order, skipping slugs with no course.json yet. */
export function getTrackCourses(track: Track): Course[] {
  return track.courses.map((s) => courseBySlug.get(s)).filter((c): c is Course => !!c)
}

export function getCourseTracks(slug: string): Track[] {
  return tracks.filter((t) => t.courses.includes(slug))
}

export function getCourseLessons(course: Course): LessonRef[] {
  const out: LessonRef[] = []
  for (const m of course.modules) {
    for (const l of m.lessons) {
      out.push({
        ...l,
        courseSlug: course.slug,
        moduleSlug: m.slug,
        moduleTitle: m.title,
        index: out.length,
      })
    }
  }
  return out
}

export function lessonKey(courseSlug: string, lessonSlug: string) {
  return `${courseSlug}/${lessonSlug}`
}

export function courseMinutes(course: Course) {
  return getCourseLessons(course).reduce((sum, l) => sum + l.minutes, 0)
}

export async function loadLessonMarkdown(courseSlug: string, lessonSlug: string) {
  const loader = lessonFiles[`/content/courses/${courseSlug}/${lessonSlug}.md`]
  return loader ? loader() : undefined
}

export const trackIds: TrackId[] = tracks.map((t) => t.id)

export function hasExam(courseSlug: string) {
  return `/content/courses/${courseSlug}/exam.json` in examFiles
}

/** The course's question bank, or an empty list when it has no exam.json. */
export async function loadExamQuestions(courseSlug: string): Promise<ExamQuestion[]> {
  const loader = examFiles[`/content/courses/${courseSlug}/exam.json`]
  return loader ? ((await loader()).questions ?? []) : []
}
