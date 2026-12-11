/**
 * Tailwind v4 is processed as a PostCSS plugin.
 *
 * create-next-app installed tailwindcss but did not write this file, so
 * `@import "tailwindcss"` in globals.css was passed through untouched: the
 * build emitted font declarations and no utilities at all, and every
 * `bg-navy` / `text-lime` class silently did nothing.
 */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}

export default config
