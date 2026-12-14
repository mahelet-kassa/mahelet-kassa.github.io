import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const html = readFileSync(join(dist, 'index.html'), 'utf8')
const canonical = 'https://mahelet-kassa-github-io.vercel.app/'
const failures = []

if (!html.includes(`rel="canonical" href="${canonical}"`)) {
  failures.push(`dist/index.html is missing the canonical URL ${canonical}`)
}

if (html.includes('/src/main.jsx')) {
  failures.push('dist/index.html still loads /src/main.jsx, so the build did not compile the app')
}

if (!html.includes('/assets/index-')) {
  failures.push('dist/index.html is missing the compiled /assets/index- script')
}

const assets = readdirSync(join(dist, 'assets'))
if (!assets.some((name) => name.startsWith('index-') && name.endsWith('.js'))) {
  failures.push('dist/assets is missing the compiled JavaScript bundle')
}
if (!assets.some((name) => name.startsWith('index-') && name.endsWith('.css'))) {
  failures.push('dist/assets is missing the compiled stylesheet')
}

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(failure)
  }
  process.exit(1)
}

console.log(`Build output matches ${canonical}`)
