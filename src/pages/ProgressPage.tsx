import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { getTrackCourses, tracks } from '../content'
import { ProgressBar } from '../components/ProgressBar'
import { exportProgress, importProgress, resetProgress, useProgress } from '../progress/store'
import { courseStats, nextLesson, trackStats } from '../progress/stats'

export function ProgressPage() {
  const { progress } = useProgress()
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')
  const completed = Object.keys(progress).length

  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'learning-progress.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const upload = async (file: File) => {
    try {
      importProgress(await file.text())
      setMessage('Progress imported.')
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Could not import that file.')
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">My progress</h1>
      <p className="mt-3 text-slate-600">
        {completed} lesson{completed === 1 ? '' : 's'} completed. Progress is saved in this browser.
      </p>

      <div className="mt-10 space-y-10">
        {tracks.map((track) => {
          const ts = trackStats(track, progress)
          const started = getTrackCourses(track).filter((c) => courseStats(c, progress).done > 0)
          return (
            <section key={track.id}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-semibold">
                  <Link to={`/tracks/${track.id}`} className="hover:text-indigo-700">
                    {track.title}
                  </Link>
                </h2>
                <span className="text-sm text-slate-600">
                  {ts.done} / {ts.total} lessons · {ts.percent}%
                </span>
              </div>
              <div className="mt-3">
                <ProgressBar percent={ts.percent} label={`${track.title} progress`} />
              </div>
              {started.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">
                  Not started yet.{' '}
                  <Link to={`/tracks/${track.id}`} className="font-medium text-indigo-600">
                    See the roadmap
                  </Link>
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
                  {started.map((c) => {
                    const cs = courseStats(c, progress)
                    const next = nextLesson(c, progress)
                    return (
                      <li key={c.slug} className="flex flex-wrap items-center gap-4 px-5 py-4">
                        <Link
                          to={`/courses/${c.slug}`}
                          className="min-w-40 flex-1 font-medium hover:text-indigo-700"
                        >
                          {c.title}
                        </Link>
                        <div className="flex w-48 items-center gap-2">
                          <ProgressBar
                            percent={cs.percent}
                            size="sm"
                            label={`${c.title} progress`}
                          />
                          <span className="text-xs text-slate-600">{cs.percent}%</span>
                        </div>
                        {next && cs.done < cs.total && (
                          <Link
                            to={`/courses/${c.slug}/${next.slug}`}
                            className="text-sm font-semibold text-indigo-600"
                          >
                            Continue →
                          </Link>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          )
        })}
      </div>

      <section className="mt-16 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="font-semibold">Back up your progress</h2>
        <p className="mt-1 text-sm text-slate-600">
          Export a file to move your progress to another browser or device.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={download}
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium ring-1 ring-slate-300 hover:bg-slate-100"
          >
            Export
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium ring-1 ring-slate-300 hover:bg-slate-100"
          >
            Import
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all progress? This cannot be undone.')) resetProgress()
            }}
            className="rounded-lg px-4 py-2 text-sm font-medium text-rose-700 ring-1 ring-rose-300 hover:bg-rose-50"
          >
            Reset
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void upload(f)
              e.target.value = ''
            }}
          />
        </div>
        {message && <p className="mt-3 text-sm text-slate-700">{message}</p>}
      </section>
    </div>
  )
}
