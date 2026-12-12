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

/**
 * Ask the project whether this key actually works there.
 *
 * Matching the URL against a list of retired refs catches yesterday's
 * mistake. This catches tomorrow's: a new URL left paired with the old
 * key, a key that was rotated, or a project that has paused itself. All
 * three produce a site that builds perfectly and then serves no content.
 *
 * Only a definite answer from the server counts against the build. If the
 * request cannot be made at all the result is a warning, so a flaky
 * network or an offline laptop never fails a deploy on its own.
 */
async function reachable() {
  if (!url || !key) return null

  try {
    const res = await fetch(`${url}/rest/v1/news_posts?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(15_000),
    })

    if (res.ok) return { ok: true }

    // PostgREST explains itself in the body, and the distinctions matter:
    // the same 401 covers a bad key, a missing table and a missing grant,
    // which need three completely different fixes.
    const body = await res.json().catch(() => ({}))
    const code = body?.code

    if (code === 'PGRST205') {
      return {
        ok: false,
        why: 'The project has no news_posts table. The migrations in supabase/migrations have not been run against it.',
      }
    }
    if (code === '42501') {
      return {
        ok: false,
        why:
          'The tables exist but the anon role cannot read them (42501). The key is fine — ' +
          'run supabase/migrations/20261212100000_explicit_role_grants.sql.',
      }
    }
    if (res.status === 401 || res.status === 403) {
      return {
        ok: false,
        why: `The project rejected the publishable key (HTTP ${res.status}). The URL and key do not belong together, or the key has been rotated.`,
      }
    }
    return { ok: false, why: `The project answered HTTP ${res.status}: ${body?.message ?? ''}`.trim() }
  } catch {
    return {
      ok: null,
      why: `Could not reach ${url}. If this is a DNS failure the project is paused — resume it in the Supabase dashboard.`,
    }
  }
}

const reach = await reachable()
if (reach?.ok === false) problems.push(reach.why)

if (problems.length === 0) {
  if (reach?.ok === null) {
    // Config looks right, but it could not be proved against the server.
    console.warn(`⚠ Supabase config looks right, but was not verified: ${reach.why}`)
  } else {
    console.log(`✓ Supabase config verified (from ${from}; project reachable, key accepted)`)
  }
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
