import type { ReactNode } from 'react'
import { Outlet } from 'react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

type RootLayoutProps = {
  /** Rendered instead of the route outlet, e.g. by the error boundary. */
  children?: ReactNode
}

export function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />
      <main className="flex-1">{children ?? <Outlet />}</main>
      <Footer />
    </div>
  )
}
