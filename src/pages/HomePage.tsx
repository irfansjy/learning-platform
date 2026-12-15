import { Link } from 'react-router'
import { courses, getTrackCourses, tracks } from '../content'
import { ProgressBar } from '../components/ProgressBar'
import { useProgress } from '../progress/store'
import { trackStats } from '../progress/stats'

const features = [
  {
    title: 'Two clear tracks',
    body: 'Follow an ordered roadmap for Software Engineering or AI Engineering instead of guessing what to learn next.',
  },
  {
    title: 'Hands-on lessons',
    body: 'Short, focused lessons with runnable code examples and exercises at the end of each one.',
  },
  {
    title: 'Track your progress',
    body: 'Mark lessons complete and see how far you are through each course and track. Saved in your browser.',
  },
]

export function HomePage() {
  const { progress } = useProgress()
  const lessonCount = courses.reduce(
    (n, c) => n + c.modules.reduce((m, mod) => m + mod.lessons.length, 0),
    0,
  )

  return (
    <>
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-semibold tracking-wide text-indigo-600 uppercase">
            Free, structured, self-paced
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Become a software engineer and AI engineer
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            Structured tracks, hands-on lessons and real projects that take you from your first line
            of code to shipping production software and AI-powered applications.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/tracks/software-engineer"
              className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              Start the Software Engineer track
            </Link>
            <Link
              to="/tracks/ai-engineer"
              className="rounded-lg bg-white px-5 py-3 font-semibold text-indigo-700 shadow-sm ring-1 ring-indigo-200 hover:bg-indigo-50"
            >
              Explore AI Engineering
            </Link>
          </div>
          {courses.length > 0 && (
            <p className="mt-8 text-sm text-slate-500">
              {courses.length} courses · {lessonCount} lessons
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Choose your track</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {tracks.map((track) => {
            const stats = trackStats(track, progress)
            const n = getTrackCourses(track).length
            return (
              <Link
                key={track.id}
                to={`/tracks/${track.id}`}
                className="group rounded-2xl border border-slate-200 p-8 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <h3 className="text-xl font-semibold group-hover:text-indigo-700">{track.title}</h3>
                <p className="mt-1 font-medium text-slate-700">{track.tagline}</p>
                <p className="mt-3 text-slate-600">{track.description}</p>
                <p className="mt-4 text-sm text-slate-500">
                  {n > 0 ? `${n} courses` : 'Courses coming soon'}
                </p>
                {stats.done > 0 && (
                  <div className="mt-4 flex items-center gap-3">
                    <ProgressBar percent={stats.percent} label={`${track.title} progress`} />
                    <span className="text-sm font-medium">{stats.percent}%</span>
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
