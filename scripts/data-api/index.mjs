// Entry: fetch -> build model -> write pages under <outDir>/<locale>/data-api/.
// Returns, per locale, the nested sidebar items (platform groups) for the generator.
import fs from 'node:fs'
import path from 'node:path'
import { loadCatalog, loadSpec } from './fetch.mjs'
import { buildDataApi } from './build.mjs'
import { renderEndpoint, renderPlatform } from './render.mjs'

const CATEGORY = 'data-api'

export async function generateDataApi({ rootDir, outDir, locales }) {
  const catalog = await loadCatalog(rootDir)
  const specs = { zh: await loadSpec(rootDir, 'zh', catalog), en: await loadSpec(rootDir, 'en', catalog) }
  const platforms = buildDataApi({ catalog, specs })

  const sidebar = {}
  const tables = {}
  let pages = 0
  for (const locale of locales) {
    sidebar[locale] = []
    const zh = locale === 'zh'
    tables[locale] = `| ${zh ? '平台' : 'Platform'} | ${zh ? '接口数' : 'Endpoints'} |\n| --- | --- |\n` +
      platforms.map((p) => `| [${p.name[locale]}](/${locale}/${CATEGORY}/${p.slug}/) | ${p.endpoints.length} |`).join('\n') + '\n'
    for (const p of platforms) {
      const dir = path.join(outDir, locale, CATEGORY, p.slug)
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(path.join(dir, 'index.md'), renderPlatform(p, locale))
      p.endpoints.forEach((e, i) => {
        fs.writeFileSync(path.join(dir, `${e.slug}.md`), renderEndpoint(e, p, locale, i))
        pages++
      })
      sidebar[locale].push({
        text: p.name[locale],
        link: `/${locale}/${CATEGORY}/${p.slug}/`,
        collapsed: true,
        items: p.endpoints.map((e) => ({ text: e[locale].title, link: `/${locale}/${CATEGORY}/${p.slug}/${e.slug}` })),
      })
    }
  }
  return { sidebar, tables, platforms: platforms.length, endpoints: catalog.length, pages }
}
