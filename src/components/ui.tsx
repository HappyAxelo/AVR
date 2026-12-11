'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Fades content up once as it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Mono eyebrow with a short lime rule — the recurring section marker. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${light ? 'text-lime' : 'text-electric'}`}>
      <span className="h-px w-8 bg-lime" aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  className = '',
}: {
  eyebrow: string
  title: string
  intro?: string
  light?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-5 max-w-3xl text-[length:var(--text-h2)] font-semibold leading-[1.1] ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`measure mt-5 text-lg leading-relaxed ${light ? 'text-white/70' : 'text-slate-ink'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}

/** Stage badge. Required on technology cards so research never reads as product. */
export function StageBadge({ stage }: { stage: string }) {
  const tone =
    stage === 'Commercial'
      ? 'bg-lime/15 text-navy ring-lime/40'
      : stage === 'Pilot'
        ? 'bg-electric/10 text-electric ring-electric/30'
        : 'bg-navy/5 text-slate-ink ring-navy/15'
  return (
    <span
      className={`eyebrow inline-flex rounded-full px-3 py-1 ring-1 ring-inset ${tone}`}
      title={
        stage === 'Commercial'
          ? 'Deployed commercially'
          : stage === 'Pilot'
            ? 'In field trials'
            : 'Research or prototype — not a commercial product'
      }
    >
      {stage}
    </span>
  )
}
