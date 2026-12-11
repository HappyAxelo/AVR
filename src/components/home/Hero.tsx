'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

/**
 * Editorial split hero: copy on the left, footage framed on the right.
 *
 * Deliberately not full-bleed video. AVR's drone footage tops out at
 * 848x478, so a full-width background would be visibly soft. Contained in a
 * frame roughly 600px wide it stays crisp, and the layout reads as a
 * considered editorial composition rather than a compromise.
 */
export default function Hero() {
  const reduceMotion = useReducedMotion()

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative overflow-hidden bg-navy pt-32 pb-20 text-white lg:pt-40 lg:pb-28">
      {/* Technical grid, very low contrast — texture, not decoration. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #1769AA 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto grid max-w-[88rem] items-center gap-14 px-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:px-10">
        <div>
          <motion.p {...rise(0)} className="eyebrow flex items-center gap-3 text-lime">
            <span className="h-px w-8 bg-lime" aria-hidden="true" />
            Ampere Vision Rwanda
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 text-[length:var(--text-display)] font-semibold leading-[1.03]"
          >
            Engineering Intelligence.
            <span className="mt-1 block text-white/55">
              Building Solutions for Africa and Beyond.
            </span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="measure mt-7 text-lg leading-relaxed text-white/75">
            Ampere Vision Rwanda develops intelligent technologies across artificial intelligence,
            autonomous systems, robotics and advanced engineering to solve real-world challenges.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/technology"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-navy transition hover:brightness-105"
            >
              Explore Our Technologies
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition hover:border-white/60 hover:bg-white/5"
            >
              Partner With Us
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-deep shadow-2xl shadow-black/40">
            <video
              className="aspect-[16/10] w-full object-cover"
              poster="/media/hero-flight-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="AVR agricultural drone in flight over Rwandan farmland"
            >
              <source src="/media/hero-flight.mp4" type="video/mp4" />
            </video>

            {/* Caption strip: states plainly that this is real AVR footage. */}
            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3.5">
              <p className="eyebrow text-white/60">Field operations · Rwanda</p>
              <p className="eyebrow text-lime">RCAA-licensed pilots</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
