import { Link } from 'react-router'
import { getCourseLessons } from '../content'
import type { Course } from '../content/types'
import { useProgress } from '../progress/store'
import { courseStats } from '../progress/stats'
import { LevelBadge } from './LevelBadge'
import { ProgressBar } from './ProgressBar'

export function CourseCard({ course, step }: { course: Course; step?: number }) {
  const { progress } = useProgress()
  const stats = courseStats(course, progress)
  const lessons = getCourseLessons(course).length

  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-2">
        {step !== undefined ? (
          <span className="text-xs font-semibold tracking-wide text-indigo-600 uppercase">
            Step {step}
          </span>
        ) : (
          <span />
        )}
        <LevelBadge level={course.level} />
      </div>
      <h3 className="mt-3 text-lg font-semibold group-hover:text-indigo-700">{course.title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600">{course.summary}</p>
      <p className="mt-4 text-xs text-slate-500">
        {course.modules.length} modules · {lessons} lessons · ~{course.estimatedHours}h
      </p>
      {stats.done > 0 && (
        <div className="mt-3 flex items-center gap-3">
          <ProgressBar percent={stats.percent} size="sm" label={`${course.title} progress`} />
          <span className="text-xs font-medium text-slate-600">{stats.percent}%</span>
        </div>
      )}
    </Link>
  )
}
