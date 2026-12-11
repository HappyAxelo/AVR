/**
 * PLACEHOLDER LOGO — NOT THE FINAL BRAND MARK.
 *
 * AVR's existing logo is an orange ECG waveform supplied only as a 343x163
 * PNG. It cannot be scaled for this site, and its orange clashes with the
 * navy-and-lime palette this brief specifies. AVR has chosen to commission a
 * revised mark, so this stands in until that arrives — deliberately simple,
 * drawn as vector so it stays sharp at any size.
 *
 * To swap in the real logo: replace the <svg> contents below with the final
 * artwork, keeping the two colour variants. Nothing else needs to change.
 */

interface LogoProps {
  /** `light` for dark navy backgrounds, `dark` for white backgrounds. */
  variant?: 'light' | 'dark'
  className?: string
  /** Hide the wordmark, e.g. in a tight mobile header. */
  markOnly?: boolean
}

export default function Logo({ variant = 'dark', className = '', markOnly = false }: LogoProps) {
  const wordColour = variant === 'light' ? '#FFFFFF' : '#071B3A'
  const markColour = variant === 'light' ? '#FFFFFF' : '#071B3A'

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        className="h-8 w-8 shrink-0"
        role="img"
        aria-label="Ampere Vision Rwanda"
      >
        {/* The 'A' of Ampere drawn as a rising signal, with the apex in lime:
            an ampere trace resolving into a peak. */}
        <path
          d="M4 30 L14 10 L20 22"
          fill="none"
          stroke={markColour}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 22 L26 30 L36 10"
          fill="none"
          stroke="#8BD52D"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36" cy="10" r="3" fill="#8BD52D" />
      </svg>

      {!markOnly && (
        <span
          className="font-display text-[0.95rem] font-bold leading-none tracking-tight"
          style={{ color: wordColour }}
        >
          AMPERE VISION
          <span className="block text-[0.62rem] font-medium tracking-[0.28em] opacity-70">
            RWANDA
          </span>
        </span>
      )}
    </span>
  )
}
