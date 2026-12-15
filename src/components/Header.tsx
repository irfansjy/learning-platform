import { Link, NavLink } from 'react-router'

const navItems = [
  { to: '/tracks/software-engineer', label: 'Software Engineer' },
  { to: '/tracks/ai-engineer', label: 'AI Engineer' },
  { to: '/courses', label: 'Courses' },
  { to: '/progress', label: 'My progress' },
]

export function Header() {
  return (
    <header className="border-b border-slate-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="text-lg font-semibold tracking-tight">
          Learning Platform
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-4 text-sm font-medium sm:gap-6">
            {navItems.map((item) => (
              <li
                key={item.to}
                className={item.to.startsWith('/tracks') ? 'hidden md:block' : undefined}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
