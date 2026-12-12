'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { nav } from '@/lib/site'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu on navigation. Adjusted during render rather than in an
  // effect, so the menu never paints over the page it just navigated to.
  // This also covers the browser's back and forward buttons.
  const [shownPath, setShownPath] = useState(pathname)
  if (shownPath !== pathname) {
    setShownPath(pathname)
    setOpen(false)
  }

  // Close the menu on Escape, and stop the page behind it scrolling.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  // Every page opens on a navy hero, so while the header is still transparent
  // it sits on dark ground and must render in light colours. Once it
  // solidifies to white on scroll it switches back to dark. Without this the
  // logo, links and button are navy on navy — invisible.
  const solid = scrolled || open
  const onDark = !solid

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-navy/10 bg-white/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 max-w-[88rem] items-center justify-between gap-6 px-5 lg:px-10"
      >
        <Link href="/" aria-label="Ampere Vision Rwanda — home">
          <Logo variant={onDark ? 'light' : 'dark'} />
        </Link>

        <ul className="hidden items-center gap-7 xl:flex">
          {nav.slice(1).map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative text-[0.9rem] font-medium transition-colors ${
                    onDark
                      ? active
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                      : active
                        ? 'text-navy'
                        : 'text-slate-ink hover:text-navy'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 h-0.5 w-full bg-lime" aria-hidden="true" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition sm:inline-flex ${
              onDark
                ? 'bg-lime text-navy hover:brightness-105'
                : 'bg-navy text-white hover:bg-navy-deep'
            }`}
          >
            Let&rsquo;s Collaborate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-lg transition xl:hidden ${
              onDark ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-navy/5'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy/10 bg-white xl:hidden"
          >
            <ul className="mx-auto max-w-[88rem] px-5 py-4 lg:px-10">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block border-b border-navy/5 py-3.5 text-base font-medium text-navy last:border-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4 sm:hidden">
                <Link
                  href="/contact"
                  className="inline-flex rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Let&rsquo;s Collaborate
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
