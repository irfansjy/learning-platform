import ReactMarkdown, { type Components } from 'react-markdown'
import { Link } from 'react-router'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import 'highlight.js/styles/github-dark.css'

/** Resolve relative lesson links ("lesson-slug", "../course/lesson") against the current course. */
function resolveHref(href: string, courseSlug: string): string | null {
  if (/^([a-z]+:|#|\/)/i.test(href)) return null
  const [path, hash] = href.split('#')
  const suffix = hash ? `#${hash}` : ''
  const parts = path
    .replace(/\.md$/, '')
    .split('/')
    .filter((p) => p && p !== '.')
  if (parts[0] === '..' && parts.length === 3) return `/courses/${parts[1]}/${parts[2]}${suffix}`
  if (parts.length === 1 && parts[0] !== '..') return `/courses/${courseSlug}/${parts[0]}${suffix}`
  return null
}

export function Markdown({ source, courseSlug }: { source: string; courseSlug: string }) {
  const components: Components = {
    a({ href = '', children, ...rest }) {
      const internal = resolveHref(href, courseSlug)
      if (internal) return <Link to={internal}>{children}</Link>
      const external = /^https?:/.test(href)
      return (
        <a
          href={href}
          {...rest}
          {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        >
          {children}
        </a>
      )
    },
    blockquote({ children }) {
      return (
        <blockquote className="not-italic [&_p]:before:content-none [&_p]:after:content-none">
          {children}
        </blockquote>
      )
    },
    table({ children }) {
      return (
        <div className="overflow-x-auto">
          <table>{children}</table>
        </div>
      )
    },
  }

  return (
    <div className="prose prose-slate prose-headings:scroll-mt-20 prose-pre:bg-[#0d1117] prose-pre:p-0 prose-a:text-indigo-600 prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-slate-100 prose-code:px-1 prose-code:py-0.5 prose-code:font-medium prose-pre:prose-code:bg-transparent prose-pre:prose-code:p-4 max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, [rehypeHighlight, { detect: false }]]}
        components={components}
      >
        {source}
      </ReactMarkdown>
    </div>
  )
}
