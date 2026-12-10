import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme } from 'vitepress'
import { cardsPlugin, stepsAndTabsPlugin } from './cards'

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
type NavItem = DefaultTheme.NavItem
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

// Locale roots redirect to the first document, so the logo and language
// switcher point straight at it instead of bouncing through a redirect.
const homeLinks = readGenerated<Record<string, { link: string }[]>>('nav.json', {})
const home = (locale: string) => homeLinks[locale]?.[0]?.link ?? `/${locale}/`

// Top-right header links. Categories live in the sidebar, not the navbar.
const utilityNav: Record<string, NavItem[]> = {
  zh: [
    { text: '社群', link: '#' },
    { text: '官网', link: 'https://cdkapi.com' },
    { text: '状态', link: '#' },
  ],
  en: [
    { text: 'Community', link: '#' },
    { text: 'Website', link: 'https://cdkapi.com' },
    { text: 'Status', link: '#' },
  ],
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
  head: [['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }]],
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,
  // Document bodies are written by administrators in the dashboard; raw HTML stays text.
  markdown: {
    lineNumbers: false,
    // VitePress treats an empty label as unset, so a zero-width space hides the default label.
    container: { tipLabel: '\u200b', warningLabel: '\u200b', dangerLabel: '\u200b', infoLabel: '\u200b' },
    config: (md) => {
      md.set({ html: false })
      md.use(cardsPlugin, cardIcons)
      md.use(stepsAndTabsPlugin)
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
      link: home('zh'),
      title: settings.zh?.title ?? fallbackSettings.zh.title,
      description: settings.zh?.description ?? fallbackSettings.zh.description,
      themeConfig: {
        logo: '/logo.png',
        nav: utilityNav.zh,
        sidebar: { '/zh/': sidebar['/zh/'] ?? [] },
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
      link: home('en'),
      title: settings.en?.title ?? fallbackSettings.en.title,
      description: settings.en?.description ?? fallbackSettings.en.description,
      themeConfig: {
        logo: '/logo.png',
        nav: utilityNav.en,
        sidebar: { '/en/': sidebar['/en/'] ?? [] },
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
