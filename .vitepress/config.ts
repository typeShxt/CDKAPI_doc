import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme, type HeadConfig } from 'vitepress'
import { cardsPlugin, groupPlugin, stepsAndTabsPlugin } from './cards'

const SITE_URL = 'https://doc.cdkapi.com'
const LOCALE_LANG: Record<string, string> = { zh: 'zh-CN', en: 'en-US' }
const DEFAULT_LOCALE = 'zh'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// scripts/generate.mjs writes the site source into .src. Without a generated tree the bundled sample is used.
const generatedDir = resolve(root, '.src')
const srcDir = process.env.DOCS_SRC
  ? resolve(process.env.DOCS_SRC)
  : existsSync(generatedDir)
    ? generatedDir
    : resolve(root, 'sample')
const outDir = process.env.DOCS_OUT ? resolve(process.env.DOCS_OUT) : resolve(root, 'dist')
const cacheDir = process.env.DOCS_CACHE ? resolve(process.env.DOCS_CACHE) : resolve(root, '.cache')

type LocaleSettings = { title: string; description: string; footer: string }
type SidebarItem = DefaultTheme.SidebarItem

function readGenerated<T>(name: string, fallback: T): T {
  const file = resolve(srcDir, '.generated', name)
  if (!existsSync(file)) return fallback
  return JSON.parse(readFileSync(file, 'utf8')) as T
}

const fallbackSettings: Record<string, LocaleSettings> = {
  zh: { title: '开发者文档', description: 'API 开发者文档', footer: '' },
  en: { title: 'Developer Docs', description: 'API developer documentation', footer: '' },
}
const settings = readGenerated<{ locales: Record<string, LocaleSettings> }>('site.json', { locales: fallbackSettings }).locales
const sidebar = readGenerated<Record<string, SidebarItem[]>>('sidebar.json', {})
const cardIcons = readGenerated<Record<string, string>>('icons.json', {})
// Locales that have blog articles (content/<locale>/blog). The blog is not part of the docs sidebar.
const blogLocales = readGenerated<Record<string, { slug: string }[]>>('blog.json', {})
const hasBlog = (locale: string) => (blogLocales[locale]?.length ?? 0) > 0

// Locale roots redirect to the first document, so the logo and language
// switcher point straight at it instead of bouncing through a redirect.
const homeLinks = readGenerated<Record<string, { link: string }[]>>('nav.json', {})
const home = (locale: string) => homeLinks[locale]?.[0]?.link ?? `/${locale}/`

// An empty sidebar for /<locale>/blog/ makes VitePress render the blog without the docs sidebar.
const sidebarFor = (locale: string): DefaultTheme.Sidebar => ({
  ...(hasBlog(locale) ? { [`/${locale}/blog/`]: [] } : {}),
  [`/${locale}/`]: sidebar[`/${locale}/`] ?? [],
})
// Top bar links (centered): official site, QQ group, Telegram group. Nav text is rendered as HTML.
const navIcon = (inner: string) => `<svg class="cdk-top-ico" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`
const NAV_ICONS = {
  site: navIcon('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
  qq: navIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  tg: navIcon('<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>'),
}
const topNav = (labels: [string, string, string]): DefaultTheme.NavItem[] => [
  { text: `${NAV_ICONS.site}<span>${labels[0]}</span>`, link: 'https://cdkapi.com' },
  { text: `${NAV_ICONS.qq}<span>${labels[1]}</span>`, link: 'https://qm.qq.com/q/3ObWBrDHWo' },
  { text: `${NAV_ICONS.tg}<span>${labels[2]}</span>`, link: 'https://t.me/cdkcom' },
]
const isBlogPost = (rel: string) => /^(zh|en)\/blog\/(?!index\.md$)[^/]+\.md$/.test(rel)

// Canonical path for a source file: "zh/start/introduction.md" -> "/zh/start/introduction".
// Locale roots and the bare root are redirect stubs, so they canonicalise to their target.
function canonicalPath(relativePath: string): string {
  const clean = relativePath.replace(/\.md$/, '')
  if (clean === 'index') return home(DEFAULT_LOCALE)
  const m = /^(zh|en)\/index$/.exec(clean)
  if (m) return home(m[1])
  // A directory index is served at the directory URL ("zh/blog/index.md" -> "/zh/blog/"),
  // which is also the form the sitemap uses.
  if (clean.endsWith('/index')) return `/${clean.slice(0, -'index'.length)}`
  return `/${clean}`
}

function isRedirectStub(relativePath: string): boolean {
  return /^((zh|en)\/)?index\.md$/.test(relativePath)
}

// Locale counterparts that actually exist, so hreflang never points at a 404.
function alternates(relativePath: string): { lang: string; href: string }[] {
  const m = /^(zh|en)\/(.+)\.md$/.exec(relativePath)
  if (!m || m[2] === 'index') return []
  const result: { lang: string; href: string }[] = []
  for (const locale of Object.keys(LOCALE_LANG)) {
    if (existsSync(resolve(srcDir, locale, `${m[2]}.md`))) {
      result.push({ lang: LOCALE_LANG[locale], href: `${SITE_URL}/${locale}/${m[2]}` })
    }
  }
  return result
}

function footerFor(locale: string): DefaultTheme.Footer | undefined {
  const message = settings[locale]?.footer
  return message ? { message } : undefined
}

export default defineConfig({
  srcDir,
  outDir,
  cacheDir,
  appearance: 'dark',
  head: [['link', { rel: 'icon', type: 'image/x-icon', href: '/cdkapi-favicon-v6.ico' }]],
  cleanUrls: true,
  lastUpdated: false,
  // Short brand suffix so titles stay inside the ~32 CJK character display budget.
  titleTemplate: ':title | CDKAPI',
  sitemap: {
    hostname: SITE_URL,
    // Redirect stubs (/, /zh/, /en/) are not canonical pages, keep them out of the sitemap.
    transformItems: (items) =>
      items
        .filter((item) => !/^(((zh|en)\/)?(index(\.html)?)?)$/.test(item.url))
        .map((item) => {
          const path = item.url.replace(/\.html$/, '')
          const m = /^(zh|en)\/(.+)$/.exec(path)
          if (!m || !existsSync(resolve(srcDir, 'zh', `${m[2]}.md`)) || !existsSync(resolve(srcDir, 'en', `${m[2]}.md`))) return item
          const links = Object.entries(LOCALE_LANG).map(([locale, lang]) => ({
            lang,
            url: `${SITE_URL}/${locale}/${m[2]}`,
          }))
          links.push({ lang: 'x-default', url: `${SITE_URL}/${DEFAULT_LOCALE}/${m[2]}` })
          return { ...item, links }
        }),
  },
  // The generator writes `summary` frontmatter; use it as the per-page meta description
  // so pages do not all inherit the same site-wide description. `pageData.description`
  // is resolved before this hook runs, so it has to be set directly.
  transformPageData(pageData) {
    const fm = pageData.frontmatter
    const summary = typeof fm.summary === 'string' ? fm.summary.trim() : ''
    if (summary) {
      fm.description = fm.description ?? summary
      pageData.description = fm.description
    }
    // `seoTitle` is the full search-result <title> (brand included). The sidebar
    // and the page H1 keep using `title`, so short nav labels stay short.
    const seoTitle = typeof fm.seoTitle === 'string' ? fm.seoTitle.trim() : ''
    if (seoTitle) {
      pageData.title = seoTitle
      pageData.titleTemplate = ':title'
    }
  },
  transformHead({ pageData, title, description }) {
    const rel = pageData.relativePath
    if (rel === '404.md') return
    const head: HeadConfig[] = []
    head.push(['link', { rel: 'canonical', href: `${SITE_URL}${canonicalPath(rel)}` }])
    if (isRedirectStub(rel)) return head
    const alts = alternates(rel)
    if (alts.length > 1) {
      for (const a of alts) head.push(['link', { rel: 'alternate', hreflang: a.lang, href: a.href }])
      const dflt = alts.find((a) => a.lang === LOCALE_LANG[DEFAULT_LOCALE])
      if (dflt) head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: dflt.href }])
    }
    const lang = pageData.relativePath.startsWith('en/') ? 'en_US' : 'zh_CN'
    const fm = pageData.frontmatter
    const keywords = typeof fm.keywords === 'string' ? fm.keywords.trim() : ''
    const ogImage = `${SITE_URL}/img/og-docs.png`
    head.push(
      ['meta', { property: 'og:type', content: 'article' }],
      ['meta', { property: 'og:site_name', content: 'CDKAPI' }],
      ['meta', { property: 'og:locale', content: lang }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: `${SITE_URL}${canonicalPath(rel)}` }],
      ['meta', { property: 'og:image', content: ogImage }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:image', content: ogImage }],
    )
    if (keywords) head.push(['meta', { name: 'keywords', content: keywords }])
    if (rel === 'zh/start/introduction.md' || rel === 'en/start/introduction.md') {
      const homeUrl = `${SITE_URL}${canonicalPath(rel)}`
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': 'https://cdkapi.com/#organization',
              name: 'CDKAPI',
              url: 'https://cdkapi.com',
              logo: `${SITE_URL}/logo.png`,
            },
            {
              '@type': 'WebSite',
              name: 'CDKAPI 开发者文档',
              url: homeUrl,
              inLanguage: LOCALE_LANG[rel.slice(0, 2)],
              publisher: { '@id': 'https://cdkapi.com/#organization' },
            },
          ],
        }),
      ])
    } else if (!isBlogPost(rel)) {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: title,
          description,
          inLanguage: LOCALE_LANG[rel.slice(0, 2)],
          mainEntityOfPage: `${SITE_URL}${canonicalPath(rel)}`,
          author: { '@type': 'Organization', name: 'CDKAPI', url: 'https://cdkapi.com' },
        }),
      ])
    }
    if (isBlogPost(rel)) {
      const url = `${SITE_URL}${canonicalPath(rel)}`
      head.push(
        ['meta', { property: 'article:published_time', content: String(fm.date) }],
        ['meta', { property: 'article:modified_time', content: String(fm.updated ?? fm.date) }],
        [
          'script',
          { type: 'application/ld+json' },
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: fm.title,
            description,
            datePublished: String(fm.date),
            dateModified: String(fm.updated ?? fm.date),
            inLanguage: LOCALE_LANG[rel.slice(0, 2)],
            mainEntityOfPage: url,
            author: { '@type': 'Organization', name: fm.author ?? 'CDKAPI' },
            publisher: {
              '@type': 'Organization',
              name: 'CDKAPI',
              url: 'https://cdkapi.com',
              logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
            },
          }),
        ],
      )
    }
    return head
  },
  ignoreDeadLinks: true,
  // Document bodies are written by administrators in the dashboard; raw HTML stays text.
  markdown: {
    lineNumbers: false,
    // VitePress treats an empty label as unset, so a zero-width space hides the default label.
    container: { tipLabel: '\u200b', warningLabel: '\u200b', dangerLabel: '\u200b', infoLabel: '\u200b' },
    // VitePress builds the permalink aria-label from the raw heading source, so an
    // attribute block like `{.ignore-header}` would leak into it. Strip it.
    anchor: {
      permalink: (slug, opts, state, idx) => {
        const raw = state.tokens[idx + 1]?.content ?? ''
        const text = raw.replace(/\s*\{[^}]*\}\s*$/, '')
        const linkTokens = [
          Object.assign(new state.Token('link_open', 'a', 1), {
            attrs: [
              ['class', 'header-anchor'],
              ['href', `#${slug}`],
              ['aria-label', `Permalink to “${text}”`],
            ],
          }),
          Object.assign(new state.Token('html_inline', '', 0), { content: '&#8203;' }),
          new state.Token('link_close', 'a', -1),
        ]
        state.tokens[idx + 1].children?.push(...linkTokens)
      },
    },
    config: (md) => {
      md.set({ html: false })
      md.use(cardsPlugin, cardIcons)
      md.use(stepsAndTabsPlugin)
      md.use(groupPlugin)
    },
  },
  // Dev server port. Override with `PORT=xxxx bun run dev`. Default avoids Vite's 5173.
  vite: {
    server: {
      port: Number(process.env.PORT) || 5180,
    },
  },
  locales: {
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      // Must stay the locale root: VitePress swaps this prefix when building the language switcher URLs.
      link: '/zh/',
      title: settings.zh?.title ?? fallbackSettings.zh.title,
      description: settings.zh?.description ?? fallbackSettings.zh.description,
      themeConfig: {
        logo: { light: '/cdkapi-logo-v6.png', dark: '/cdkapi-logo-v6-dark.png', alt: 'CDKAPI' },
        logoLink: home('zh'),
        nav: topNav(['官网', 'QQ 群', 'TG 群']),
        sidebar: sidebarFor('zh'),
        footer: footerFor('zh'),
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一页', next: '下一页' },
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '回到顶部',
        langMenuLabel: '切换语言',
        skipToContentLabel: '跳到正文',
        notFound: { title: '页面不存在', quote: '该页面可能已被移动或删除。', linkText: '返回首页' },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      // Must stay the locale root: VitePress swaps this prefix when building the language switcher URLs.
      link: '/en/',
      title: settings.en?.title ?? fallbackSettings.en.title,
      description: settings.en?.description ?? fallbackSettings.en.description,
      themeConfig: {
        logo: { light: '/cdkapi-logo-v6.png', dark: '/cdkapi-logo-v6-dark.png', alt: 'CDKAPI' },
        logoLink: home('en'),
        nav: topNav(['Website', 'QQ group', 'Telegram']),
        sidebar: sidebarFor('en'),
        footer: footerFor('en'),
        outline: { level: [2, 3], label: 'On this page' },
      },
    },
  },
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除查询条件',
                backButtonTitle: '关闭搜索',
                noResultsText: '无法找到相关结果',
                footer: { selectText: '选择', selectKeyAriaLabel: '回车', navigateText: '切换', navigateUpKeyAriaLabel: '上箭头', navigateDownKeyAriaLabel: '下箭头', closeText: '关闭', closeKeyAriaLabel: 'esc' },
              },
            },
          },
        },
      },
    },
  },
})
