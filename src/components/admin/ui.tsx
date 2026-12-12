import type { ReactNode } from 'react'

/* Shared admin styling.
   Deliberately plainer than the public site: this is a tool, not a shop
   window. It borrows the brand palette so it does not feel like a different
   product, but skips the display type, animation and editorial spacing. */

export const field =
  'w-full rounded-lg border border-navy/20 bg-white px-3 py-2 text-charcoal placeholder:text-slate-ink/45 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20'

export const label = 'mb-1.5 block text-sm font-medium text-navy'

export const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-60'

export const btnAccent =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-lime px-4 py-2 text-sm font-semibold text-navy transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60'

export const btnGhost =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-navy/25 px-4 py-2 text-sm font-medium text-navy transition hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-60'

export const btnDanger =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-navy/10 bg-white p-5 ${className}`}>{children}</div>
  )
}

export function PageTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-semibold text-navy">{children}</h1>
      {action}
    </div>
  )
}

export function StatusPill({ status }: { status: 'draft' | 'published' }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        status === 'published'
          ? 'bg-navy text-lime'
          : 'border border-navy/25 text-slate-ink'
      }`}
    >
      {status}
    </span>
  )
}

export function Banner({ kind, children }: { kind: 'error' | 'success'; children: ReactNode }) {
  const tone =
    kind === 'error'
      ? 'border-red-300 bg-red-50 text-red-800'
      : 'border-lime/50 bg-lime/10 text-navy'
  return (
    <p
      role={kind === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border px-4 py-3 text-sm ${tone}`}
    >
      {children}
    </p>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-navy/25 p-10 text-center text-slate-ink">
      {children}
    </div>
  )
}

export function Loading() {
  return <p className="text-slate-ink">Loading…</p>
}

/** Turns a title into a URL-safe slug. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    // Drop the combining marks NFD split off, so "réalisé" becomes "realise".
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

/** Builds a CSV file and triggers a download, no library needed. */
export function downloadCsv(filename: string, rows: Record<string, unknown>[]) {
  if (rows.length === 0) return
  const headers = Object.keys(rows[0])
  const escape = (v: unknown) => {
    const s = v === null || v === undefined ? '' : String(v)
    // A leading =, +, - or @ makes a spreadsheet treat the cell as a formula,
    // so visitor-supplied text is prefixed with a quote to neutralise it.
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s
    return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
  }
  const csv = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => escape(r[h])).join(',')),
  ].join('\n')

  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

/** Dates in the admin panel are always British format, never locale-guessed. */
export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
