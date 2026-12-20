// Builds the VitePress source tree from docsite/content.
// Input:  docsite/content (categories.json and <locale>/<category>/<doc>.md with title/summary/sort frontmatter)
// Output: <out>/ with the pages, <out>/.generated/{site,nav,sidebar}.json, and <out>/<locale>/index.md
// Run:    node docsite/scripts/generate.mjs <out-dir>
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expandModelGroups, loadPricing } from './models-groups.mjs'
import { generateDataApi } from './data-api/index.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const docsiteRoot = path.resolve(here, '..')
const contentDir = path.join(docsiteRoot, 'content')
const indexDir = path.join(docsiteRoot, 'sample')
const outDir = path.resolve(process.argv[2] ?? 'dist-src')

const LOCALES = ['zh', 'en']
const SITE = {
  zh: { title: 'CDKAPI 开发者文档', description: 'CDKAPI 官方开发者文档：一个 API Key 接入 Claude、GPT、Gemini 等模型，提供 Claude Code、Codex、Gemini CLI 等工具的安装配置教程、Base URL 与密钥设置、额度计费说明及常见问题排查。', footer: '' },
  en: { title: 'CDKAPI Developer Docs', description: 'Official CDKAPI developer docs: use one API key for Claude, GPT, Gemini and more, with setup guides for Claude Code, Codex and Gemini CLI, base URL and key configuration, billing details and troubleshooting.', footer: '' },
}

const SLUG = /^[a-z0-9][a-z0-9-]{0,63}$/

// Sidebar icons come from lucide-static. Any
// lucide icon name works in `icon:` frontmatter / categories.json.
const ICON_DIR = path.join(docsiteRoot, 'node_modules', 'lucide-static', 'icons')
const iconCache = new Map()
function iconInner(name) {
  if (!/^[a-z0-9-]+$/.test(name)) return ''
  if (iconCache.has(name)) return iconCache.get(name)
  const file = path.join(ICON_DIR, `${name}.svg`)
  let inner = ''
  if (fs.existsSync(file)) {
    inner = fs.readFileSync(file, 'utf8')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/^[\s\S]*?<svg[^>]*>/, '')
      .replace(/<\/svg>[\s\S]*$/, '')
      .replace(/\s+/g, ' ')
      .trim()
  } else {
    console.warn(`unknown icon: ${name}`)
  }
  iconCache.set(name, inner)
  return inner
}

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// An `icon:` value containing a dot (e.g. `brands/claude-color.svg`) is an image
// under .vitepress/public/img/. Single-colour SVGs that use currentColor are
// drawn through a CSS mask so they follow the theme text colour.
const IMG_DIR = path.join(docsiteRoot, '.vitepress', 'public', 'img')
function iconSvg(name) {
  if (name.includes('.')) {
    if (!/^[a-z0-9][a-z0-9/_.-]*$/i.test(name) || name.includes('..')) return ''
    const file = path.join(IMG_DIR, name)
    if (!fs.existsSync(file)) { console.warn(`missing icon image: ${name}`); return '' }
    const url = `/img/${name}`
    const mono = name.endsWith('.svg') && fs.readFileSync(file, 'utf8').includes('fill="currentColor"')
    return mono
      ? `<span class="cdk-nav-ico cdk-mono" style="--m:url(${url})" aria-hidden="true"></span>`
      : `<span class="cdk-nav-ico" aria-hidden="true"><img src="${url}" alt="" loading="lazy"></span>`
  }
  const inner = iconInner(name)
  if (!inner) return ''
  return `<span class="cdk-nav-ico" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${inner}</svg></span>`
}

function sidebarText(icon, label) {
  return `${iconSvg(icon)}<span class="cdk-nav-label">${escapeHtml(label)}</span>`
}
// VitePress local search indexes headings and body text only. A document with
// no body (or no h1) would be unsearchable, so supply the title as an h1 and
// the summary as the first paragraph when they are missing.
function withHeading(d) {
  const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(d.text)
  const front = m ? m[0] : ''
  const body = d.text.slice(front.length)
  if (/^#\s/m.test(body)) return d.text
  const summary = /^summary: (.*)$/m.exec(front)?.[1]?.replace(/^"|"$/g, '').trim()
  const head = `# ${d.title}\n\n${summary ? `${summary}\n\n` : ''}`
  return front + (front.endsWith('\n') ? '' : '\n') + head + body
}

// Blog: long-form articles in content/<locale>/blog. They are separate from the docs
// categories, never appear in the docs sidebar, and get their own list page at /<locale>/blog/.
const BLOG_TEXT = {
  zh: {
    title: '文章',
    seoTitle: 'CDKAPI 文章：AI 中转站与模型接入指南 | CDKAPI',
    summary: 'CDKAPI 文章：讲清 AI API 中转站是什么、怎么选，以及 Claude、GPT、Gemini 等模型的接入思路。',
    intro: '这里是 CDKAPI 的文章，讲背景、原理和选择方法。具体的安装与配置步骤请看[开发者文档](/zh/start/introduction)。',
    by: '作者：',
    published: '发布于 ',
    updated: '更新于 ',
  },
  en: {
    title: 'Articles',
    seoTitle: 'CDKAPI Articles: AI API Gateways and Model Access | CDKAPI',
    summary: 'CDKAPI articles on what an AI API gateway is, how to choose one, and how to connect Claude, GPT and Gemini.',
    intro: 'Background, concepts and buying guidance. For install and setup steps, see the [developer docs](/en/start/introduction).',
    by: 'By ',
    published: 'Published ',
    updated: 'Updated ',
  },
}

const frontValue = (text, key) => new RegExp(`^${key}: (.*)$`, 'm').exec(text)?.[1]?.replace(/^"|"$/g, '').trim() ?? ''

function readBlog(locale) {
  const dir = path.join(contentDir, locale, 'blog')
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const slug = f.replace(/\.md$/, '')
      if (!SLUG.test(slug)) throw new Error(`invalid blog slug: ${locale}/blog/${slug}`)
      const text = fs.readFileSync(path.join(dir, f), 'utf8')
      const date = frontValue(text, 'date')
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`blog post needs date: "YYYY-MM-DD": ${locale}/blog/${slug}`)
      const title = frontValue(text, 'title')
      if (!title) throw new Error(`blog post needs title: ${locale}/blog/${slug}`)
      return { slug, title, summary: frontValue(text, 'summary'), date, updated: frontValue(text, 'updated') || date, author: frontValue(text, 'author') || 'CDKAPI', text }
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

// A byline right under the h1 keeps the dates in the crawlable page body.
function withBlogMeta(p, t) {
  const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(p.text)
  const front = m ? m[0] : ''
  const body = p.text.slice(front.length)
  const dates = `${t.published}${p.date}${p.updated !== p.date ? ` · ${t.updated}${p.updated}` : ''}`
  const meta = `*${t.by}${p.author} · ${dates}*`
  if (/^# .*$/m.test(body)) return front + body.replace(/^(# .*)$/m, `$1\n\n${meta}`)
  return `${front}# ${p.title}\n\n${meta}\n\n${body}`
}

function blogIndex(locale, posts, t) {
  // The cards are rendered by the BlogList theme component from this frontmatter (server-side, so links stay in the HTML).
  const cards = posts.map((p) => ({ title: p.title, slug: p.slug, date: p.date, summary: p.summary }))
  return `---
title: ${JSON.stringify(t.title)}
seoTitle: ${JSON.stringify(t.seoTitle)}
summary: ${JSON.stringify(t.summary)}
aside: false
posts: ${JSON.stringify(cards)}
---

# ${t.title}

${t.intro}
`
}

const categories = JSON.parse(fs.readFileSync(path.join(contentDir, 'categories.json'), 'utf8'))
const pricing = await loadPricing(docsiteRoot)

fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(path.join(outDir, '.generated'), { recursive: true })
const dataApi = await generateDataApi({ rootDir: docsiteRoot, outDir, locales: LOCALES })
console.log(`data-api: ${dataApi.platforms} platforms, ${dataApi.endpoints} endpoints, ${dataApi.pages} pages`)

const sidebar = {}
const cardIcons = {
  // Cards that link outside the docs get their icon by URL.
  'https://cdkapi.com': iconSvg('globe'),
  'https://qm.qq.com/q/3ObWBrDHWo': iconSvg('users'),
  'https://t.me/cdkcom': iconSvg('send'),
}
const nav = {}
const blog = {}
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
        const text = expandModelGroups(fs.readFileSync(path.join(dir, f), 'utf8'), locale, pricing)
          .replace('@@data-api-platforms@@', () => dataApi.tables[locale])
        const slug = f.replace(/\.md$/, '')
        if (!SLUG.test(slug)) throw new Error(`invalid document slug: ${locale}/${cat.slug}/${slug}`)
        const title = /^title: (.*)$/m.exec(text)?.[1]?.replace(/^"|"$/g, '') ?? slug
        const icon = /^icon: (.*)$/m.exec(text)?.[1]?.replace(/^"|"$/g, '').trim() ?? ''
        const sort = Number(/^sort: (\d+)$/m.exec(text)?.[1] ?? 0)
        return { slug, title, icon, sort, text }
      })
      .sort((a, b) => a.sort - b.sort)
    if (docs.length === 0) continue

    for (const d of docs) if (d.icon) cardIcons[`/${locale}/${cat.slug}/${d.slug}`] = iconSvg(d.icon)

    sidebar[`/${locale}/`].push({
      text: sidebarText(cat.icon, cat.name),
      // Only the first category (start here) is open by default; the group of the current page still opens itself.
      collapsed: nav[locale].length > 0,
      items: [
        ...docs.map((d) => ({
          text: sidebarText(d.icon, d.title),
          link: `/${locale}/${cat.slug}/${d.slug}`,
        })),
        ...(cat.slug === 'data-api' ? dataApi.sidebar[locale] : []),
      ],
    })
    nav[locale].push({ text: cat.name, link: `/${locale}/${cat.slug}/${docs[0].slug}` })

    const target = path.join(outDir, locale, cat.slug)
    fs.mkdirSync(target, { recursive: true })
    for (const d of docs) fs.writeFileSync(path.join(target, `${d.slug}.md`), withHeading(d))
  }

  const posts = readBlog(locale)
  if (posts.length > 0) {
    const t = BLOG_TEXT[locale]
    const blogOut = path.join(outDir, locale, 'blog')
    fs.mkdirSync(blogOut, { recursive: true })
    for (const p of posts) fs.writeFileSync(path.join(blogOut, `${p.slug}.md`), withBlogMeta(p, t))
    fs.writeFileSync(path.join(blogOut, 'index.md'), blogIndex(locale, posts, t))
    blog[locale] = posts.map(({ slug, title, date }) => ({ slug, title, date }))
  }

  fs.mkdirSync(path.join(outDir, locale), { recursive: true })
  // The locale root is a landing page only; send visitors to the first document
  // of the first category (the "start here" page) so /zh/ and / land there.
  const home = nav[locale]?.[0]?.link
  const indexFile = path.join(outDir, locale, 'index.md')
  if (home) {
    fs.writeFileSync(indexFile, redirectPage(home, locale === 'zh' ? 'Chinese documentation' : 'English documentation'))
  } else {
    fs.copyFileSync(path.join(indexDir, locale, 'index.md'), indexFile)
  }
  site.locales[locale] = { ...SITE[locale], nav: [] }
}

fs.writeFileSync(path.join(outDir, '.generated', 'site.json'), JSON.stringify(site))
fs.writeFileSync(path.join(outDir, '.generated', 'nav.json'), JSON.stringify(nav))
fs.writeFileSync(path.join(outDir, '.generated', 'sidebar.json'), JSON.stringify(sidebar))
fs.writeFileSync(path.join(outDir, '.generated', 'icons.json'), JSON.stringify(cardIcons))
fs.writeFileSync(path.join(outDir, '.generated', 'blog.json'), JSON.stringify(blog))

// Static assets (logo, favicon) live outside the generated tree so a rebuild
// can wipe .src safely. VitePress serves public assets from <srcDir>/public.
const publicSrc = path.join(docsiteRoot, '.vitepress', 'public')
if (fs.existsSync(publicSrc)) {
  fs.cpSync(publicSrc, path.join(outDir, 'public'), { recursive: true })
}

// Redirect stubs for the bare root and the locale roots. `layout: false` keeps
// VitePress from wrapping them in the theme; the inline script redirects before
// first paint and the hidden body keeps the fallback link from flashing.
function redirectPage(href, label) {
  return `---
layout: false
head:
  - - script
    - {}
    - location.replace('${href}')
  - - style
    - {}
    - body{visibility:hidden}
  - - meta
    - 'http-equiv': refresh
      content: '0; url=${href}'
---
# Redirecting

[Open the ${label}](${href})
`
}

// The site lives under /zh/ and /en/, and both roots redirect, so the bare root
// goes straight to the default locale's first page instead of hopping twice.
const defaultHome = nav.zh?.[0]?.link ?? '/zh/'
fs.writeFileSync(path.join(outDir, 'index.md'), redirectPage(defaultHome, 'Chinese documentation'))

console.log('generated VitePress source:', outDir)
