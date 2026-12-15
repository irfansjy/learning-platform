import { Link, useParams } from 'react-router'
import { getCourse, getCourseTracks, hasExam, lessonKey } from '../content'
import { examKey, useExamResults } from '../exams/store'
import { LevelBadge } from '../components/LevelBadge'
import { ProgressBar } from '../components/ProgressBar'
import { useProgress } from '../progress/store'
import { courseStats, nextLesson } from '../progress/stats'
import { NotFoundPage } from './NotFoundPage'

export function CoursePage() {
  const { courseSlug } = useParams()
  const course = getCourse(courseSlug)
  const { progress, isComplete } = useProgress()
  const examResults = useExamResults()
  if (!course) return <NotFoundPage />

  const stats = courseStats(course, progress)
  const next = nextLesson(course, progress)
  const courseTracks = getCourseTracks(course.slug)
  const withExam = hasExam(course.slug)
  const examBest = examResults[examKey(course.slug)]?.best

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link to="/courses" className="hover:text-slate-800">
          Courses
        </Link>{' '}
        / <span className="text-slate-700">{course.title}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <LevelBadge level={course.level} />
            {courseTracks.map((t) => (
              <Link
                key={t.id}
                to={`/tracks/${t.id}`}
                className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
              >
                {t.title}
              </Link>
            ))}
          </div>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">{course.title}</h1>
          <p className="mt-4 text-lg text-slate-600">{course.description}</p>

          {course.outcomes.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-semibold">What you'll learn</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex gap-2 text-slate-700">
                    <span className="text-emerald-600" aria-hidden>
                      ✓
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10">
            <h2 className="text-xl font-semibold">Course content</h2>
            <div className="mt-4 space-y-4">
              {course.modules.map((m, mi) => (
                <div key={m.slug} className="rounded-xl border border-slate-200">
                  <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
                    <h3 className="font-semibold">
                      Module {mi + 1}: {m.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{m.summary}</p>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {m.lessons.map((l) => {
                      const done = isComplete(lessonKey(course.slug, l.slug))
                      return (
                        <li key={l.slug}>
                          <Link
                            to={`/courses/${course.slug}/${l.slug}`}
                            className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50"
                          >
                            <span
                              className={`flex size-5 shrink-0 items-center justify-center rounded-full text-xs ${
                                done
                                  ? 'bg-emerald-500 text-white'
                                  : 'border border-slate-300 text-transparent'
                              }`}
                              aria-label={done ? 'Completed' : 'Not completed'}
                            >
                              ✓
                            </span>
                            <span className="flex-1">{l.title}</span>
                            <span className="text-xs text-slate-500">{l.minutes} min</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                  {withExam && (
                    <Link
                      to={`/courses/${course.slug}/exam?module=${m.slug}`}
                      className="flex items-center gap-3 border-t border-slate-100 px-5 py-3 text-sm font-medium text-indigo-600 hover:bg-slate-50"
                    >
                      <span className="flex-1">Module quiz</span>
                      {examResults[examKey(course.slug, m.slug)] && (
                        <span className="text-xs text-slate-500">
                          Best {examResults[examKey(course.slug, m.slug)].best}%
                        </span>
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-xl border border-slate-200 p-6 shadow-sm">
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-slate-500">Lessons</dt>
                <dd className="text-lg font-semibold">{stats.total}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Est. time</dt>
                <dd className="text-lg font-semibold">~{course.estimatedHours}h</dd>
              </div>
            </dl>
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Progress</span>
                <span className="font-medium">{stats.percent}%</span>
              </div>
              <ProgressBar percent={stats.percent} label={`${course.title} progress`} />
            </div>
            {next && (
              <Link
                to={`/courses/${course.slug}/${next.slug}`}
                className="mt-6 block rounded-lg bg-indigo-600 px-4 py-3 text-center font-semibold text-white hover:bg-indigo-500"
              >
                {stats.done === 0
                  ? 'Start course'
                  : stats.done === stats.total
                    ? 'Review course'
                    : 'Continue learning'}
              </Link>
            )}
            {withExam && (
              <Link
                to={`/courses/${course.slug}/exam`}
                className="mt-3 block rounded-lg border border-indigo-200 px-4 py-3 text-center font-semibold text-indigo-700 hover:bg-indigo-50"
              >
                Take the exam
                <span className="block text-xs font-normal text-slate-500">
                  {examBest !== undefined
                    ? `Best score ${examBest}%`
                    : 'Multiple choice, with explanations'}
                </span>
              </Link>
            )}
            {course.prerequisites.length > 0 && (
              <div className="mt-6 text-sm">
                <p className="font-medium">Prerequisites</p>
                <ul className="mt-2 space-y-1">
                  {course.prerequisites.map((p) => {
                    const pc = getCourse(p)
                    return (
                      <li key={p}>
                        {pc ? (
                          <Link to={`/courses/${p}`} className="text-indigo-600 hover:underline">
                            {pc.title}
                          </Link>
                        ) : (
                          p
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
