import { getCourseLessons, getTrackCourses, lessonKey } from '../content'
import type { Course, LessonRef, Track } from '../content/types'
import type { ProgressMap } from './store'

export type Stats = { done: number; total: number; percent: number }

function stats(done: number, total: number): Stats {
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 }
}

export function courseStats(course: Course, progress: ProgressMap): Stats {
  const lessons = getCourseLessons(course)
  const done = lessons.filter((l) => lessonKey(course.slug, l.slug) in progress).length
  return stats(done, lessons.length)
}

export function trackStats(track: Track, progress: ProgressMap): Stats {
  let done = 0
  let total = 0
  for (const c of getTrackCourses(track)) {
    const s = courseStats(c, progress)
    done += s.done
    total += s.total
  }
  return stats(done, total)
}

/** First lesson in the course not yet completed, or the first lesson. */
export function nextLesson(course: Course, progress: ProgressMap): LessonRef | undefined {
  const lessons = getCourseLessons(course)
  return lessons.find((l) => !(lessonKey(course.slug, l.slug) in progress)) ?? lessons[0]
}
