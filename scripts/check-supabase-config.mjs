/**
 * Refuses to deploy against a Supabase project that is no longer in use.
 *
 * The site carries a committed public config so a deploy can never ship with
 * no backend at all. That is a good default right up until the project
 * moves — then the committed value quietly points at a dead database, the
 * news page renders empty, and the contact form drops enquiries. Nothing
 * fails loudly, which is the worst kind of failure.
 *
 * So: a build on a deploy host stops. A build on a developer's machine warns
 * and carries on, because being unable to run `npm run build` locally during
 * a migration helps nobody.
 */

import { readFileSync } from 'node:fs'

/** Project refs the site must no longer be pointed at, and why. */
const RETIRED = {
  vusbutgfaivhodtztsxm:
    'the original AVR project on the personal Supabase account, paused at the free-tier 2-project limit',
}

const CONFIG = 'src/lib/supabase-config.ts'

function resolved() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (url && key) return { url, key, from: 'environment variables' }

  // Mirror the fallback in src/lib/supabase-config.ts without importing it:
  // this runs as plain Node, before any TypeScript is compiled.
  const source = readFileSync(CONFIG, 'utf8')
  const pick = (name) => source.match(new RegExp(`${name}[\\s\\S]*?'([^']+)'`))?.[1] ?? ''

  return {
    url: url || pick('PUBLIC_SUPABASE_URL'),
    key: key || pick('PUBLIC_SUPABASE_ANON_KEY'),
    from: CONFIG,
  }
}

// Netlify sets both; GitHub Actions and most other hosts set CI.
const onDeployHost = Boolean(process.env.NETLIFY || process.env.VERCEL || process.env.CI)

const { url, key, from } = resolved()
const problems = []

if (!url) problems.push('No Supabase URL is set.')
if (!key) problems.push('No Supabase publishable key is set.')

for (const [ref, why] of Object.entries(RETIRED)) {
  if (url.includes(ref)) {
    problems.push(
      `The Supabase URL still points at the retired project "${ref}" — ${why}.\n` +
        `  Update ${CONFIG}, or set NEXT_PUBLIC_SUPABASE_URL and ` +
        `NEXT_PUBLIC_SUPABASE_ANON_KEY on the deploy host.`,
    )
  }
}

if (problems.length === 0) {
  console.log(`✓ Supabase config points at a current project (from ${from})`)
  process.exit(0)
}

const report = problems.map((p) => `  • ${p}`).join('\n')

if (onDeployHost) {
  console.error(`\n✗ Refusing to build: the backend this deploy would use is wrong.\n${report}\n`)
  process.exit(1)
}

console.warn(
  `\n⚠ Supabase config problem — this build would FAIL on the deploy host:\n${report}\n` +
    `  Continuing because this is a local build.\n`,
)
