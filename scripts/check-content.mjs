// Validates content/: tracks.json, every course.json, and that each listed lesson has a .md file.
// Usage: node scripts/check-content.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..', 'content')
const errors = []
const warnings = []
const slugRe = /^[a-z0-9]+(-[a-z0-9]+)*$/
const levels = ['beginner', 'intermediate', 'advanced']
const trackIds = ['software-engineer', 'ai-engineer']

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch (e) {
    errors.push(`${path}: ${e.message}`)
    return null
  }
}
const isStr = (v) => typeof v === 'string' && v.trim().length > 0
const isNum = (v) => typeof v === 'number' && Number.isFinite(v) && v > 0

if (!existsSync(root)) {
  console.log('No content/ directory yet. Nothing to check.')
  process.exit(0)
}

const coursesDir = join(root, 'courses')
const courseSlugs = existsSync(coursesDir)
  ? readdirSync(coursesDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
  : []
const courses = new Map()

for (const dir of courseSlugs) {
  const where = `content/courses/${dir}/course.json`
  const c = readJson(join(coursesDir, dir, 'course.json'))
  if (!c) continue
  courses.set(dir, c)
  if (c.slug !== dir) errors.push(`${where}: slug "${c.slug}" must match folder "${dir}"`)
  for (const f of ['title', 'summary', 'description'])
    if (!isStr(c[f])) errors.push(`${where}: missing ${f}`)
  if (!levels.includes(c.level)) errors.push(`${where}: level must be one of ${levels.join(', ')}`)
  if (!isNum(c.estimatedHours)) errors.push(`${where}: estimatedHours must be a positive number`)
  if (!Array.isArray(c.prerequisites)) errors.push(`${where}: prerequisites must be an array`)
  if (!Array.isArray(c.outcomes)) errors.push(`${where}: outcomes must be an array`)
  if (!Array.isArray(c.modules) || c.modules.length === 0) {
    errors.push(`${where}: modules must be a non-empty array`)
    continue
  }
  const lessonSlugs = new Set()
  const moduleSlugs = new Set()
  for (const m of c.modules) {
    if (!slugRe.test(m.slug ?? '')) errors.push(`${where}: bad module slug "${m.slug}"`)
    if (moduleSlugs.has(m.slug)) errors.push(`${where}: duplicate module slug "${m.slug}"`)
    moduleSlugs.add(m.slug)
    if (!isStr(m.title) || !isStr(m.summary))
      errors.push(`${where}: module "${m.slug}" needs title and summary`)
    if (!Array.isArray(m.lessons) || m.lessons.length === 0) {
      errors.push(`${where}: module "${m.slug}" has no lessons`)
      continue
    }
    for (const l of m.lessons) {
      if (!slugRe.test(l.slug ?? '')) errors.push(`${where}: bad lesson slug "${l.slug}"`)
      if (l.slug === 'exam')
        errors.push(`${where}: lesson slug "exam" is reserved for the exam page`)
      if (lessonSlugs.has(l.slug)) errors.push(`${where}: duplicate lesson slug "${l.slug}"`)
      lessonSlugs.add(l.slug)
      if (!isStr(l.title)) errors.push(`${where}: lesson "${l.slug}" missing title`)
      if (!isNum(l.minutes))
        errors.push(`${where}: lesson "${l.slug}" minutes must be a positive number`)
      const md = join(coursesDir, dir, `${l.slug}.md`)
      if (!existsSync(md)) errors.push(`${where}: lesson file ${l.slug}.md is missing`)
      else if (/^---\r?\n/.test(readFileSync(md, 'utf8')))
        warnings.push(
          `content/courses/${dir}/${l.slug}.md: frontmatter is not supported and will render as text`,
        )
    }
  }
  for (const f of readdirSync(join(coursesDir, dir)).filter((f) => f.endsWith('.md'))) {
    if (!lessonSlugs.has(f.slice(0, -3)))
      warnings.push(`content/courses/${dir}/${f}: not listed in course.json`)
  }
}

// Optional question bank: content/courses/<slug>/exam.json
let questionCount = 0
for (const [slug, c] of courses) {
  const path = join(coursesDir, slug, 'exam.json')
  if (!existsSync(path)) continue
  const where = `content/courses/${slug}/exam.json`
  const exam = readJson(path)
  if (!exam) continue
  if (!Array.isArray(exam.questions)) {
    errors.push(`${where}: questions must be an array`)
    continue
  }
  const modules = new Map((c.modules ?? []).map((m) => [m.slug, m]))
  const ids = new Set()
  for (const [i, q] of exam.questions.entries()) {
    const at = `${where}: question ${q?.id ?? `#${i + 1}`}`
    if (!slugRe.test(q?.id ?? '')) errors.push(`${at}: id must be kebab-case`)
    if (ids.has(q.id)) errors.push(`${at}: duplicate id`)
    ids.add(q.id)
    const mod = modules.get(q.module)
    if (!mod) errors.push(`${at}: unknown module "${q.module}"`)
    else if (q.lesson !== undefined && !mod.lessons.some((l) => l.slug === q.lesson))
      errors.push(`${at}: lesson "${q.lesson}" is not in module "${q.module}"`)
    if (!isStr(q.question)) errors.push(`${at}: missing question`)
    if (!isStr(q.explanation)) errors.push(`${at}: missing explanation`)
    if (
      !Array.isArray(q.choices) ||
      q.choices.length < 2 ||
      q.choices.length > 6 ||
      !q.choices.every(isStr)
    )
      errors.push(`${at}: choices must be 2-6 non-empty strings`)
    else {
      if (new Set(q.choices).size !== q.choices.length) errors.push(`${at}: duplicate choices`)
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length)
        errors.push(`${at}: answer must index into choices`)
    }
  }
  questionCount += exam.questions.length
}

for (const [slug, c] of courses) {
  for (const p of c.prerequisites ?? [])
    if (!courses.has(p))
      errors.push(`content/courses/${slug}/course.json: unknown prerequisite "${p}"`)
}

const tracksPath = join(root, 'tracks.json')
if (!existsSync(tracksPath)) {
  errors.push('content/tracks.json is missing')
} else {
  const tracks = readJson(tracksPath)
  if (tracks && !Array.isArray(tracks)) errors.push('content/tracks.json must be an array')
  for (const t of Array.isArray(tracks) ? tracks : []) {
    if (!trackIds.includes(t.id)) errors.push(`content/tracks.json: unknown track id "${t.id}"`)
    for (const f of ['title', 'tagline', 'description'])
      if (!isStr(t[f])) errors.push(`content/tracks.json: track "${t.id}" missing ${f}`)
    for (const s of t.courses ?? [])
      if (!courses.has(s))
        errors.push(`content/tracks.json: track "${t.id}" lists unknown course "${s}"`)
  }
  const listed = new Set((Array.isArray(tracks) ? tracks : []).flatMap((t) => t.courses ?? []))
  for (const s of courses.keys())
    if (!listed.has(s)) warnings.push(`course "${s}" is not in any track`)
}

for (const w of warnings) console.warn(`warning: ${w}`)
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`)
  console.error(`\n${errors.length} content error(s).`)
  process.exit(1)
}
const lessons = [...courses.values()].reduce(
  (n, c) => n + c.modules.reduce((m, mod) => m + mod.lessons.length, 0),
  0,
)
console.log(
  `Content OK: ${courses.size} courses, ${lessons} lessons, ${questionCount} exam questions.`,
)
