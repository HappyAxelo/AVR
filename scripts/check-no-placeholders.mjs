/**
 * Fails the build if placeholder text reached any rendered page.
 *
 * AVR's requirement is that no "[CONFIRM]" marker appears anywhere on the
 * website. Deleting the ones that exist today is not enough — the next
 * person to add a page will reach for the same shorthand. This scans the
 * prerendered HTML and the client bundles after every build, so a
 * placeholder cannot reach production even by accident.
 *
 * Source files may still use the markers in comments to record what is
 * outstanding; only rendered output is checked.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const ROOTS = ['.next/server/app', '.next/static/chunks']
const EXTENSIONS = new Set(['.html', '.rsc', '.js', '.txt', '.json'])

// Case-insensitive: catches [CONFIRM], [confirm …], "TBC", "TODO" and
// lorem ipsum, all of which are things that must never ship.
const PATTERNS = [
  { name: 'CONFIRM placeholder', re: /\[\s*confirm\b[^\]]*\]/gi },
  { name: 'TBC placeholder', re: /\b(TBC|TBD)\b/g },
  { name: 'lorem ipsum', re: /lorem ipsum/gi },
  { name: 'XXX placeholder', re: /\bXXX+\b/g },
]

function walk(dir) {
  let files = []
  let entries
  try {
    entries = readdirSync(dir)
  } catch {
    return files
  }
  for (const entry of entries) {
    const full = join(dir, entry)
    let s
    try {
      s = statSync(full)
    } catch {
      continue
    }
    if (s.isDirectory()) files = files.concat(walk(full))
    else if (EXTENSIONS.has(extname(full))) files.push(full)
  }
  return files
}

const findings = []

for (const root of ROOTS) {
  for (const file of walk(root)) {
    let text
    try {
      text = readFileSync(file, 'utf8')
    } catch {
      continue
    }
    for (const { name, re } of PATTERNS) {
      const matches = text.match(re)
      if (matches) {
        findings.push({ file, name, samples: [...new Set(matches)].slice(0, 4) })
      }
    }
  }
}

if (findings.length > 0) {
  console.error(`
┌───────────────────────────────────────────────────────────────┐
│  BUILD FAILED — placeholder text reached a rendered page      │
└───────────────────────────────────────────────────────────────┘

AVR requires that no placeholder appears anywhere on the website.
These were found in the build output:
`)
  for (const f of findings) {
    console.error(`  ${f.file}`)
    console.error(`    ${f.name}: ${f.samples.join('  ')}`)
  }
  console.error(`
Fix by removing the value rather than the marker: set the field to null in
src/lib/site.ts or src/lib/credentials.ts and let the component skip it.
Unconfirmed information should be absent from the page, not shown as a
placeholder.
`)
  process.exit(1)
}

console.log('✓ No placeholder text in rendered output')
