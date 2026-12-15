import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getCourse, getCourseLessons, lessonKey, loadLessonMarkdown } from '../content'
import { Markdown } from '../components/Markdown'
import { ProgressBar } from '../components/ProgressBar'
import { setLessonComplete, useProgress } from '../progress/store'
import { courseStats } from '../progress/stats'
import { NotFoundPage } from './NotFoundPage'

type Loaded = { key: string; source: string | null }

export function LessonPage() {
  const { courseSlug = '', lessonSlug = '' } = useParams()
  const course = getCourse(courseSlug)
  const lessons = course ? getCourseLessons(course) : []
  const lesson = lessons.find((l) => l.slug === lessonSlug)
  const key = lessonKey(courseSlug, lessonSlug)
  const { progress, isComplete } = useProgress()
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadLessonMarkdown(courseSlug, lessonSlug).then((source) => {
      if (!cancelled) setLoaded({ key, source: source ?? null })
    })
    window.scrollTo(0, 0)
    return () => {
      cancelled = true
    }
  }, [courseSlug, lessonSlug, key])

  useEffect(() => {
    if (lesson && course) document.title = `${lesson.title} · ${course.title}`
    return () => {
      document.title = 'Learning Platform'
    }
  }, [lesson, course])

  if (!course || !lesson) return <NotFoundPage />

  const prev = lessons[lesson.index - 1]
  const next = lessons[lesson.index + 1]
  const done = isComplete(key)
  const stats = courseStats(course, progress)
  const source = loaded?.key === key ? loaded.source : undefined

  const sidebar = (
    <nav aria-label="Lessons" className="space-y-6 text-sm">
      {course.modules.map((m, mi) => (
        <div key={m.slug}>
          <p className="font-semibold text-slate-900">
            {mi + 1}. {m.title}
          </p>
          <ul className="mt-2 space-y-1">
            {m.lessons.map((l) => {
              const active = l.slug === lesson.slug
              const ldone = isComplete(lessonKey(course.slug, l.slug))
              return (
                <li key={l.slug}>
                  <Link
                    to={`/courses/${course.slug}/${l.slug}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-start gap-2 rounded-md px-2 py-1.5 ${
                      active
                        ? 'bg-indigo-50 font-medium text-indigo-700'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] ${
                        ldone
                          ? 'bg-emerald-500 text-white'
                          : 'border border-slate-300 text-transparent'
                      }`}
                      aria-hidden
                    >
                      ✓
                    </span>
                    {l.title}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[280px_1fr]">
      <aside className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
        <Link to={`/courses/${course.slug}`} className="font-semibold hover:text-indigo-700">
          ← {course.title}
        </Link>
        <div className="mt-3 flex items-center gap-2">
          <ProgressBar percent={stats.percent} size="sm" label={`${course.title} progress`} />
          <span className="text-xs text-slate-600">{stats.percent}%</span>
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-left text-sm font-medium lg:hidden"
        >
          {menuOpen ? 'Hide lessons' : 'Show all lessons'}
        </button>
        <div className={`mt-6 ${menuOpen ? 'block' : 'hidden'} lg:block`}>{sidebar}</div>
      </aside>

      <article className="min-w-0">
        <p className="text-sm text-slate-500">
          {lesson.moduleTitle} · Lesson {lesson.index + 1} of {lessons.length} · {lesson.minutes}{' '}
          min
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{lesson.title}</h1>

        <div className="mt-8">
          {source === undefined ? (
            <p className="text-slate-500">Loading lesson…</p>
          ) : source === null ? (
            <p className="rounded-lg bg-amber-50 p-4 text-amber-800">
              This lesson hasn't been written yet.
            </p>
          ) : (
            <Markdown source={source} courseSlug={course.slug} />
          )}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => setLessonComplete(key, !done)}
            className={`rounded-lg px-5 py-2.5 font-semibold ${
              done
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/30 hover:bg-emerald-100'
                : 'bg-indigo-600 text-white hover:bg-indigo-500'
            }`}
          >
            {done ? '✓ Completed' : 'Mark as complete'}
          </button>
          <div className="flex gap-3">
            {prev && (
              <Link
                to={`/courses/${course.slug}/${prev.slug}`}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
              >
                ← Previous
              </Link>
            )}
            {next ? (
              <Link
                to={`/courses/${course.slug}/${next.slug}`}
                onClick={() => !done && setLessonComplete(key, true)}
                className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
              >
                Next: {next.title} →
              </Link>
            ) : (
              <Link
                to={`/courses/${course.slug}`}
                onClick={() => !done && setLessonComplete(key, true)}
                className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
              >
                Finish course →
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
