import { readdirSync, readFileSync, statSync } from 'node:fs'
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

const forbiddenHosts = [
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdn.jsdelivr.net',
  'code.jquery.com',
  'cdn.rawgit.com',
  'unpkg.com',
]
const builtText = [html]
for (const name of assets) {
  if (name.endsWith('.js') || name.endsWith('.css')) {
    builtText.push(readFileSync(join(dist, 'assets', name), 'utf8'))
  }
}
const combined = builtText.join('\n')
for (const host of forbiddenHosts) {
  if (combined.includes(host)) {
    failures.push(`the built site still requests ${host}`)
  }
}

const maxImageBytes = 400 * 1024
const maxFontBytes = 500 * 1024
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full)
    } else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      const size = statSync(full).size
      if (size > maxImageBytes) {
        failures.push(`${full} is ${size} bytes; photos must be ${maxImageBytes} bytes or smaller`)
      }
    } else if (/\.(woff2?|ttf|otf|eot|svg)$/i.test(entry.name)) {
      const size = statSync(full).size
      if (size > maxFontBytes) {
        failures.push(`${full} is ${size} bytes; a font file must be ${maxFontBytes} bytes or smaller`)
      }
    }
  }
}
walk(dist)

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(failure)
  }
  process.exit(1)
}

console.log(`Build output matches ${canonical}`)
