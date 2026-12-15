import { Link, useParams } from 'react-router'
import { getTrack, getTrackCourses, tracks } from '../content'
import { LevelBadge } from '../components/LevelBadge'
import { ProgressBar } from '../components/ProgressBar'
import { useProgress } from '../progress/store'
import { courseStats, nextLesson, trackStats } from '../progress/stats'
import { NotFoundPage } from './NotFoundPage'

export function TrackPage() {
  const { trackId } = useParams()
  const track = getTrack(trackId)
  const { progress } = useProgress()
  if (!track) return <NotFoundPage />

  const trackCourses = getTrackCourses(track)
  const stats = trackStats(track, progress)
  const other = tracks.find((t) => t.id !== track.id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold tracking-wide text-indigo-600 uppercase">Track</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">{track.title}</h1>
      <p className="mt-2 text-lg font-medium text-slate-700">{track.tagline}</p>
      <p className="mt-4 text-slate-600">{track.description}</p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center justify-between text-sm font-medium">
          <span>Your progress</span>
          <span>
            {stats.done} / {stats.total} lessons · {stats.percent}%
          </span>
        </div>
        <div className="mt-3">
          <ProgressBar percent={stats.percent} label={`${track.title} progress`} />
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold tracking-tight">Roadmap</h2>
      {trackCourses.length === 0 ? (
        <p className="mt-4 text-slate-600">
          Courses for this track are being written. Check back soon.
        </p>
      ) : (
        <ol className="relative mt-6 border-l-2 border-slate-200">
          {trackCourses.map((course, i) => {
            const cs = courseStats(course, progress)
            const status = cs.done === 0 ? 'todo' : cs.done === cs.total ? 'done' : 'doing'
            const next = nextLesson(course, progress)
            return (
              <li key={course.slug} className="mb-8 ml-8 last:mb-0">
                <span
                  className={`absolute -left-[17px] flex size-8 items-center justify-center rounded-full text-sm font-bold ring-4 ring-white ${
                    status === 'done'
                      ? 'bg-emerald-500 text-white'
                      : status === 'doing'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                  aria-hidden
                >
                  {status === 'done' ? '✓' : i + 1}
                </span>
                <div className="rounded-xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="text-lg font-semibold hover:text-indigo-700"
                    >
                      {course.title}
                    </Link>
                    <LevelBadge level={course.level} />
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{course.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <div className="flex min-w-48 flex-1 items-center gap-3">
                      <ProgressBar
                        percent={cs.percent}
                        size="sm"
                        label={`${course.title} progress`}
                      />
                      <span className="text-xs whitespace-nowrap text-slate-600">
                        {cs.done}/{cs.total}
                      </span>
                    </div>
                    {next && (
                      <Link
                        to={`/courses/${course.slug}/${next.slug}`}
                        className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
                      >
                        {status === 'todo' ? 'Start' : status === 'done' ? 'Review' : 'Continue'} →
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      {other && (
        <p className="mt-12 text-sm text-slate-600">
          Also interested in{' '}
          <Link to={`/tracks/${other.id}`} className="font-medium text-indigo-600">
            {other.title}
          </Link>
          ?
        </p>
      )}
    </div>
  )
}
