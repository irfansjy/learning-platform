import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { getCourse, loadExamQuestions } from '../content'
import type { Course, ExamQuestion } from '../content/types'
import { Markdown } from '../components/Markdown'
import { examKey, recordExamResult, useExamResults } from '../exams/store'
import { NotFoundPage } from './NotFoundPage'

const LENGTHS = [10, 20, 40] as const
const PASS_PERCENT = 70

/** A question as shown in one attempt: choices shuffled, answer re-indexed. */
type Shown = { q: ExamQuestion; choices: string[]; answer: number }

type Attempt = {
  /** examKey the attempt belongs to; an attempt for another scope is ignored. */
  scope: string
  questions: Shown[]
  /** Selected choice index per question, or undefined. */
  picks: (number | undefined)[]
  submitted: boolean
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Shuffle choices unless one refers to the others ("All of the above"), which must stay put. */
function prepare(q: ExamQuestion): Shown {
  const fixed = q.choices.some((c) => /\b(all|none|both) of the (above|others)\b/i.test(c))
  const order = fixed ? q.choices.map((_, i) => i) : shuffle(q.choices.map((_, i) => i))
  return { q, choices: order.map((i) => q.choices[i]), answer: order.indexOf(q.answer) }
}

function newAttempt(scope: string, pool: ExamQuestion[], count: number): Attempt {
  const questions = shuffle(pool).slice(0, count).map(prepare)
  return { scope, questions, picks: questions.map(() => undefined), submitted: false }
}

export function ExamPage() {
  const { courseSlug = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const course = getCourse(courseSlug)
  const moduleSlug = params.get('module') ?? undefined
  const module = course?.modules.find((m) => m.slug === moduleSlug)
  const [bank, setBank] = useState<{ courseSlug: string; questions: ExamQuestion[] } | null>(null)
  const all = useMemo(
    () => (bank?.courseSlug === courseSlug ? bank.questions : null),
    [bank, courseSlug],
  )
  const pool = useMemo(
    () => (all && module ? all.filter((q) => q.module === module.slug) : (all ?? [])),
    [all, module],
  )
  const results = useExamResults()
  const [current, setAttempt] = useState<Attempt | null>(null)

  useEffect(() => {
    let cancelled = false
    loadExamQuestions(courseSlug).then((questions) => {
      if (!cancelled) setBank({ courseSlug, questions })
    })
    return () => {
      cancelled = true
    }
  }, [courseSlug])

  useEffect(() => {
    if (course) document.title = `Exam · ${module ? `${module.title} · ` : ''}${course.title}`
    return () => {
      document.title = 'Learning Platform'
    }
  }, [course, module])

  if (!course || (moduleSlug && !module)) return <NotFoundPage />

  const key = examKey(course.slug, module?.slug)
  // Changing scope (course or module) drops any attempt in progress.
  const attempt = current?.scope === key ? current : null
  const scopeTitle = module ? module.title : 'Full course exam'

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link to="/courses" className="hover:text-slate-800">
          Courses
        </Link>{' '}
        /{' '}
        <Link to={`/courses/${course.slug}`} className="hover:text-slate-800">
          {course.title}
        </Link>{' '}
        / <span className="text-slate-700">Exam</span>
      </nav>

      <h1 className="mt-6 text-3xl font-bold tracking-tight">{scopeTitle}</h1>
      <p className="mt-2 text-slate-600">
        {course.title}
        {all && ` · ${pool.length} question${pool.length === 1 ? '' : 's'} in this bank`}
      </p>

      {!all ? (
        <p className="mt-8 text-slate-500">Loading questions…</p>
      ) : !attempt ? (
        <ExamSetup
          course={course}
          all={all}
          moduleSlug={module?.slug}
          poolSize={pool.length}
          best={results[key]?.best}
          attempts={results[key]?.attempts}
          bestFor={(m) => results[examKey(course.slug, m)]?.best}
          onScope={(m) => setParams(m ? { module: m } : {})}
          onStart={(n) => setAttempt(newAttempt(key, pool, n))}
        />
      ) : (
        <ExamRun
          key={attempt.questions.map((s) => s.q.id).join()}
          course={course}
          attempt={attempt}
          onChange={setAttempt}
          onSubmit={(a) => {
            const correct = a.questions.filter((s, i) => a.picks[i] === s.answer).length
            recordExamResult(key, Math.round((correct / a.questions.length) * 100))
            setAttempt({ ...a, submitted: true })
            window.scrollTo(0, 0)
          }}
          onRetake={(only) => {
            const qs = only ?? pool
            setAttempt(newAttempt(key, qs, only ? qs.length : attempt.questions.length))
            window.scrollTo(0, 0)
          }}
          onExit={() => setAttempt(null)}
        />
      )}
    </div>
  )
}

function ExamSetup({
  course,
  all,
  moduleSlug,
  poolSize,
  best,
  attempts,
  bestFor,
  onScope,
  onStart,
}: {
  course: Course
  all: ExamQuestion[]
  moduleSlug?: string
  poolSize: number
  best?: number
  attempts?: number
  bestFor: (moduleSlug?: string) => number | undefined
  onScope: (moduleSlug?: string) => void
  onStart: (count: number) => void
}) {
  const scopes = [
    { slug: undefined, title: 'Full course', count: all.length },
    ...course.modules.map((m, i) => ({
      slug: m.slug,
      title: `Module ${i + 1}: ${m.title}`,
      count: all.filter((q) => q.module === m.slug).length,
    })),
  ].filter((s) => s.count > 0)
  const lengths = [...LENGTHS.filter((n) => n < poolSize), poolSize]

  if (poolSize === 0)
    return (
      <p className="mt-8 rounded-xl border border-slate-200 p-6 text-slate-600">
        This course has no exam questions yet.
      </p>
    )

  return (
    <div className="mt-8 space-y-8">
      <section>
        <h2 className="font-semibold">What to test</h2>
        <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
          {scopes.map((s) => {
            const active = s.slug === moduleSlug
            const b = bestFor(s.slug)
            return (
              <li key={s.slug ?? 'all'}>
                <button
                  type="button"
                  onClick={() => onScope(s.slug)}
                  aria-pressed={active}
                  className={`flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-slate-50 ${
                    active ? 'bg-indigo-50' : ''
                  }`}
                >
                  <span
                    className={`size-3 shrink-0 rounded-full border ${
                      active ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                    }`}
                    aria-hidden
                  />
                  <span className="flex-1">{s.title}</span>
                  {b !== undefined && (
                    <span
                      className={`text-xs font-medium ${b >= PASS_PERCENT ? 'text-emerald-700' : 'text-slate-500'}`}
                    >
                      Best {b}%
                    </span>
                  )}
                  <span className="text-xs text-slate-500">{s.count} q</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2 className="font-semibold">How many questions</h2>
        <p className="mt-1 text-sm text-slate-600">
          Questions and answer order are shuffled each time. Pass mark is {PASS_PERCENT}%.
          {best !== undefined &&
            ` Your best here is ${best}% over ${attempts} attempt${attempts === 1 ? '' : 's'}.`}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {lengths.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onStart(n)}
              className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-500"
            >
              {n === poolSize ? `All ${n}` : n} questions
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

function ExamRun({
  course,
  attempt,
  onChange,
  onSubmit,
  onRetake,
  onExit,
}: {
  course: Course
  attempt: Attempt
  onChange: (a: Attempt) => void
  onSubmit: (a: Attempt) => void
  onRetake: (only?: ExamQuestion[]) => void
  onExit: () => void
}) {
  const { questions, picks, submitted } = attempt
  const answered = picks.filter((p) => p !== undefined).length
  const correct = questions.filter((s, i) => picks[i] === s.answer).length
  const percent = Math.round((correct / questions.length) * 100)
  const missed = questions.filter((s, i) => picks[i] !== s.answer).map((s) => s.q)
  const lessonTitle = (q: ExamQuestion) =>
    course.modules.flatMap((m) => m.lessons).find((l) => l.slug === q.lesson)?.title

  return (
    <div className="mt-8">
      {submitted && (
        <section
          className={`rounded-xl border p-6 ${
            percent >= PASS_PERCENT
              ? 'border-emerald-200 bg-emerald-50'
              : 'border-amber-200 bg-amber-50'
          }`}
          aria-live="polite"
        >
          <p className="text-sm font-medium text-slate-600">Your score</p>
          <p className="mt-1 text-4xl font-bold">
            {percent}%{' '}
            <span className="text-lg font-medium text-slate-600">
              ({correct} of {questions.length} correct)
            </span>
          </p>
          <p className="mt-2 text-slate-700">
            {percent >= PASS_PERCENT
              ? 'Passed. Review the explanations below for anything you guessed.'
              : `Not yet passed (${PASS_PERCENT}% needed). The explanations below link back to the lessons to review.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {missed.length > 0 && (
              <button
                type="button"
                onClick={() => onRetake(missed)}
                className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500"
              >
                Retry the {missed.length} I missed
              </button>
            )}
            <button
              type="button"
              onClick={() => onRetake()}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold hover:bg-slate-50"
            >
              New exam
            </button>
            <button
              type="button"
              onClick={onExit}
              className="rounded-lg px-4 py-2 font-semibold text-slate-600 hover:text-slate-900"
            >
              Change settings
            </button>
          </div>
        </section>
      )}

      <ol className="mt-8 space-y-8">
        {questions.map((s, qi) => {
          const pick = picks[qi]
          const name = `q-${s.q.id}`
          const title = lessonTitle(s.q)
          return (
            <li key={s.q.id} className="rounded-xl border border-slate-200 p-5 sm:p-6">
              <fieldset>
                <legend className="w-full">
                  <span className="text-sm font-medium text-slate-500">
                    Question {qi + 1} of {questions.length}
                  </span>
                  <div className="mt-2">
                    <Markdown source={s.q.question} courseSlug={course.slug} />
                  </div>
                </legend>
                <div className="mt-4 space-y-2">
                  {s.choices.map((c, ci) => {
                    const chosen = pick === ci
                    const isAnswer = ci === s.answer
                    const tone = !submitted
                      ? chosen
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-slate-200 hover:border-slate-300'
                      : isAnswer
                        ? 'border-emerald-500 bg-emerald-50'
                        : chosen
                          ? 'border-rose-400 bg-rose-50'
                          : 'border-slate-200 opacity-70'
                    return (
                      <label
                        key={ci}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 ${tone} ${submitted ? 'cursor-default' : ''}`}
                      >
                        <input
                          type="radio"
                          name={name}
                          className="mt-1.5 accent-indigo-600"
                          checked={chosen}
                          disabled={submitted}
                          onChange={() => {
                            const next = [...picks]
                            next[qi] = ci
                            onChange({ ...attempt, picks: next })
                          }}
                        />
                        <div className="min-w-0 flex-1 [&_.prose]:text-[0.95rem] [&_p]:my-0">
                          <Markdown source={c} courseSlug={course.slug} />
                        </div>
                        {submitted && isAnswer && (
                          <span className="text-sm font-medium text-emerald-700">
                            Correct answer
                          </span>
                        )}
                        {submitted && chosen && !isAnswer && (
                          <span className="text-sm font-medium text-rose-700">Your answer</span>
                        )}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
              {submitted && (
                <div className="mt-4 rounded-lg bg-slate-50 p-4">
                  <p className="text-sm font-semibold">
                    {pick === s.answer ? (
                      <span className="text-emerald-700">Correct.</span>
                    ) : pick === undefined ? (
                      <span className="text-rose-700">Not answered.</span>
                    ) : (
                      <span className="text-rose-700">Incorrect.</span>
                    )}{' '}
                    Explanation
                  </p>
                  <div className="mt-1 [&_.prose]:text-[0.95rem]">
                    <Markdown source={s.q.explanation} courseSlug={course.slug} />
                  </div>
                  {title && (
                    <Link
                      to={`/courses/${course.slug}/${s.q.lesson}`}
                      className="mt-2 inline-block text-sm font-medium text-indigo-600 hover:underline"
                    >
                      Review lesson: {title}
                    </Link>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {!submitted && (
        <div className="sticky bottom-0 mt-8 flex items-center justify-between gap-4 border-t border-slate-200 bg-white/95 py-4 backdrop-blur">
          <span className="text-sm text-slate-600">
            {answered} of {questions.length} answered
          </span>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onExit}
              className="rounded-lg px-4 py-2 font-semibold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onSubmit(attempt)}
              className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-500"
            >
              {answered < questions.length ? 'Submit anyway' : 'Submit answers'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
