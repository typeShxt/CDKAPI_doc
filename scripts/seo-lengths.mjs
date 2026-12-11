// Length and hreflang reciprocity checks over a built dist tree.
import fs from 'node:fs'
import path from 'node:path'

const dist = process.argv[2] ?? 'dist'
const pages = []
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) {
      if (!['assets', 'img'].includes(e.name)) walk(p)
    } else if (p.endsWith('.html')) pages.push(p)
  }
})(dist)

const longT = []
const longD = []
const shortD = []
const alts = new Map()

for (const f of pages) {
  const rel = path.relative(dist, f).split(path.sep).join('/')
  if (/^(404|index|zh\/index|en\/index)\.html$/.test(rel)) continue
  const html = fs.readFileSync(f, 'utf8')
  const title = /<title>([^<]*)/.exec(html)?.[1] ?? ''
  const desc = /name="description" content="([^"]*)/.exec(html)?.[1] ?? ''
  const zh = rel.startsWith('zh/')
  // CJK shows roughly twice as much text per character as Latin, so the budgets differ.
  const tl = [...title].length
  const dl = [...desc].length
  if (zh ? tl > 32 : tl > 65) longT.push(`${tl}\t${rel}\t${title}`)
  if (zh ? dl > 110 : dl > 165) longD.push(`${dl}\t${rel}`)
  if (zh ? dl < 30 : dl < 70) shortD.push(`${dl}\t${rel}\t${desc}`)
  alts.set(
    rel,
    [...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="https:\/\/doc\.cdkapi\.com\/([^"]+)"/g)].map((m) => m[2]),
  )
}

const bad = []
for (const [rel, list] of alts) {
  // Blog articles exist in one language only, so they have no counterpart to link to.
  if (/^(zh|en)\/blog\//.test(rel)) continue
  const self = rel.replace(/\.html$/, '')
  const isZh = rel.startsWith('zh/')
  const counterpart = self.replace(/^(zh|en)\//, (_, l) => (isZh ? 'en/' : 'zh/'))
  if (!alts.has(`${counterpart}.html`)) bad.push(`no counterpart ${rel} -> ${counterpart}`)
  for (const a of list) {
    const other = alts.get(`${a}.html`)
    if (!other) bad.push(`target missing ${rel} -> ${a}`)
    else if (!other.includes(self)) bad.push(`not reciprocal ${rel} -> ${a}`)
  }
}

const show = (label, arr, limit = 12) => {
  console.log(`\n${label}: ${arr.length}`)
  arr.slice(0, limit).forEach((x) => console.log('  ' + x))
  if (arr.length > limit) console.log(`  … ${arr.length - limit} more`)
}
show('title too long', longT)
show('description too long', longD)
show('description too short', shortD)
show('hreflang problems', bad, 8)
