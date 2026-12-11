// Post-build SEO audit. Usage: node scripts/seo-audit.mjs [dist-dir]
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve(process.argv[2] ?? 'dist')
const SITE = 'https://doc.cdkapi.com'

const files = []
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) {
      if (e.name !== 'assets' && e.name !== 'img') walk(p)
    } else if (p.endsWith('.html')) files.push(p)
  }
})(dist)

// Paths that Cloudflare redirects (dist/_redirects) resolve for visitors, so they are not dead links.
const redirectRules = fs.existsSync(path.join(dist, '_redirects'))
  ? fs.readFileSync(path.join(dist, '_redirects'), 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'))
      .map((l) => l.split(/\s+/)[0])
  : []
const redirected = (u) =>
  redirectRules.some((r) => (r.endsWith('*') ? u.startsWith(r.slice(0, -1)) : u === r))

const exists = (u) => {
  u = decodeURIComponent(u.split('#')[0].split('?')[0])
  if (u === '/' || redirected(u)) return true
  const p = path.join(dist, u)
  return fs.existsSync(p) || fs.existsSync(p + '.html') || fs.existsSync(path.join(p, 'index.html'))
}

const issues = []
const titles = new Map()
const descs = new Map()
const add = (k, f, m) => issues.push(`[${k}] ${path.relative(dist, f).split(path.sep).join('/')} ${m}`)

let pages = 0
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8')
  const rel = path.relative(dist, f).split(path.sep).join('/')
  // Redirect stubs and the 404 page are not indexable content pages.
  if (rel === '404.html' || /^((zh|en)\/)?index\.html$/.test(rel)) continue
  pages++

  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1]
  const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1]
  const canon = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1]
  // A directory index (e.g. zh/blog/index.html) is served at the directory URL, as in the sitemap.
  const expect = `${SITE}/${rel.replace(/\.html$/, '').replace(/(^|\/)index$/, '$1')}`
  const lang = /<html lang="([^"]*)"/.exec(html)?.[1]

  if (!title) add('title', f, 'missing')
  else titles.set(title, [...(titles.get(title) ?? []), rel])
  if (!desc) add('desc', f, 'missing')
  else descs.set(desc, [...(descs.get(desc) ?? []), rel])
  if (canon !== expect) add('canonical', f, `${canon} != ${expect}`)
  if (/<meta name="robots"[^>]*noindex/i.test(html)) add('noindex', f, 'unexpected noindex')
  if (!lang) add('lang', f, '<html lang> missing')

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length
  if (h1 !== 1) add('h1', f, `count=${h1}`)

  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1])
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) {
      add('heading-skip', f, `h${levels[i - 1]} -> h${levels[i]}`)
      break
    }
  }

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0]
    if (!/\balt(=|\s|>)/.test(tag)) add('img-alt', f, tag.slice(0, 90))
  }

  for (const m of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#]*)[^"]*"/g)) {
    if (!exists(m[1])) add('deadlink', f, m[1])
  }
}

for (const [t, l] of titles) if (l.length > 1) issues.push(`[dup-title] "${t}" ${l.join(', ')}`)
for (const [t, l] of descs) if (l.length > 1) issues.push(`[dup-desc] "${t.slice(0, 48)}…" ${l.join(', ')}`)

const sm = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
for (const u of locs) {
  if (!u.startsWith(SITE) || !exists(u.slice(SITE.length))) issues.push(`[sitemap] bad url ${u}`)
}
if (locs.length !== pages) issues.push(`[sitemap] ${locs.length} urls vs ${pages} content pages`)
for (const f of ['robots.txt', 'sitemap.xml']) if (!fs.existsSync(path.join(dist, f))) issues.push(`[file] missing ${f}`)

console.log(`pages=${pages} sitemap=${locs.length} issues=${issues.length}`)
const by = {}
for (const i of issues) {
  const k = /^\[([^\]]+)\]/.exec(i)[1]
  ;(by[k] ??= []).push(i)
}
for (const [k, l] of Object.entries(by)) {
  console.log(`\n## ${k} (${l.length})`)
  for (const x of l.slice(0, 20)) console.log(x)
  if (l.length > 20) console.log(`… ${l.length - 20} more`)
}
