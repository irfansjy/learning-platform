export function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500 sm:px-6">
        © {new Date().getFullYear()} Learning Platform
      </div>
    </footer>
  )
}
