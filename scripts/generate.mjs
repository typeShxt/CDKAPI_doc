// Builds the VitePress source tree from docsite/content.
// Input:  docsite/content (categories.json and <locale>/<category>/<doc>.md with title/summary/sort frontmatter)
// Output: <out>/ with the pages, <out>/.generated/{site,nav,sidebar}.json, and <out>/<locale>/index.md
// Run:    node docsite/scripts/generate.mjs <out-dir>
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const docsiteRoot = path.resolve(here, '..')
const contentDir = path.join(docsiteRoot, 'content')
const indexDir = path.join(docsiteRoot, 'sample')
const outDir = path.resolve(process.argv[2] ?? 'dist-src')

const LOCALES = ['zh', 'en']
const SITE = {
  zh: { title: 'CDKAPI 开发者文档', description: 'AI 模型 API 与数据 API 接入文档', footer: '' },
  en: { title: 'CDKAPI Developer Docs', description: 'Documentation for the AI model API and the Data API', footer: '' },
}

const SLUG = /^[a-z0-9][a-z0-9-]{0,63}$/
const categories = JSON.parse(fs.readFileSync(path.join(contentDir, 'categories.json'), 'utf8'))

fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(path.join(outDir, '.generated'), { recursive: true })

const sidebar = {}
const nav = {}
const site = { locales: {} }

for (const locale of LOCALES) {
  sidebar[`/${locale}/`] = []
  nav[locale] = []
  const cats = categories.filter((c) => c.locale === locale).sort((a, b) => a.sort - b.sort)
  for (const cat of cats) {
    if (!SLUG.test(cat.slug)) throw new Error(`invalid category slug: ${cat.slug}`)
    const dir = path.join(contentDir, locale, cat.slug)
    if (!fs.existsSync(dir)) continue
    const docs = fs.readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const text = fs.readFileSync(path.join(dir, f), 'utf8')
        const slug = f.replace(/\.md$/, '')
        if (!SLUG.test(slug)) throw new Error(`invalid document slug: ${locale}/${cat.slug}/${slug}`)
        const title = /^title: (.*)$/m.exec(text)?.[1]?.replace(/^"|"$/g, '') ?? slug
        const sort = Number(/^sort: (\d+)$/m.exec(text)?.[1] ?? 0)
        return { slug, title, sort, text }
      })
      .sort((a, b) => a.sort - b.sort)
    if (docs.length === 0) continue

    sidebar[`/${locale}/`].push({
      text: cat.name,
      collapsed: false,
      items: docs.map((d) => ({ text: d.title, link: `/${locale}/${cat.slug}/${d.slug}` })),
    })
    nav[locale].push({ text: cat.name, link: `/${locale}/${cat.slug}/${docs[0].slug}` })

    const target = path.join(outDir, locale, cat.slug)
    fs.mkdirSync(target, { recursive: true })
    for (const d of docs) fs.writeFileSync(path.join(target, `${d.slug}.md`), d.text)
  }

  fs.mkdirSync(path.join(outDir, locale), { recursive: true })
  fs.copyFileSync(path.join(indexDir, locale, 'index.md'), path.join(outDir, locale, 'index.md'))
  site.locales[locale] = { ...SITE[locale], nav: [] }
}

fs.writeFileSync(path.join(outDir, '.generated', 'site.json'), JSON.stringify(site))
fs.writeFileSync(path.join(outDir, '.generated', 'nav.json'), JSON.stringify(nav))
fs.writeFileSync(path.join(outDir, '.generated', 'sidebar.json'), JSON.stringify(sidebar))
console.log('generated VitePress source:', outDir)
