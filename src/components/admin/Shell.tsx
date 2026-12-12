'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { AuthProvider, useAuth } from '@/lib/admin/auth'
import Logo from '@/components/Logo'
import Login from './Login'
import SetPassword from './SetPassword'

const links = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/news', label: 'News' },
  { href: '/admin/enquiries', label: 'Enquiries' },
  { href: '/admin/subscribers', label: 'Subscribers' },
  { href: '/admin/newsletter', label: 'Newsletter' },
]

function isActive(pathname: string, href: string): boolean {
  if (href === '/admin') return pathname === '/admin'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function Chrome({ children }: { children: ReactNode }) {
  const { email, signOut } = useAuth()
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-mist">
      <header className="bg-navy">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <Logo variant="light" />
            <span className="text-sm text-white/60">Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/70 underline transition hover:text-white"
            >
              View site
            </Link>
            {email && <span className="hidden text-sm text-white/60 sm:inline">{email}</span>}
            <button
              type="button"
              onClick={() => void signOut()}
              className="rounded-lg border border-white/25 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Sign out
            </button>
          </div>
        </div>

        <nav aria-label="Admin" className="mx-auto max-w-6xl px-5 sm:px-8">
          <ul className="flex gap-1 overflow-x-auto pb-2">
            {links.map((l) => {
              const active = isActive(pathname, l.href)
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? 'page' : undefined}
                    className={`block whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                      active ? 'bg-lime text-navy' : 'text-white/75 hover:bg-white/10'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">{children}</main>
    </div>
  )
}

function Gate({ children }: { children: ReactNode }) {
  const { session, loading, recovery } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy">
        <p className="text-white/70">Loading…</p>
      </div>
    )
  }

  // Arrived from a reset email: choose a new password before anything else.
  if (recovery) return <SetPassword />

  // Unauthenticated visitors only ever see the sign-in form. The gate is
  // convenience, not the security boundary — row-level security is, and it
  // means the publishable key can read nothing private even without this.
  if (!session) return <Login />

  return <Chrome>{children}</Chrome>
}

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <Gate>{children}</Gate>
    </AuthProvider>
  )
}
