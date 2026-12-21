// Joins the CDKAPI catalog with the upstream OpenAPI specs into a platform/endpoint model.
import { bodyType, paramRows, responseRows } from './schema.mjs'

// Platforms whose upstream tag is missing or misleading.
const PLATFORM_NAME_OVERRIDES = {
  search: { zh: '聚合搜索', en: 'Aggregated Search' },
}

const firstOp = (spec, apiPath) => {
  const item = spec.paths?.[`/api/${apiPath}`]
  if (!item) return null
  const method = Object.keys(item)[0]
  return method ? { method: method.toUpperCase(), op: item[method] } : null
}

export const endpointSlug = (platform, apiPath) =>
  apiPath.slice(platform.length + 1).toLowerCase().replace(/[/_]+/g, '-')

const versionOf = (apiPath) => /\/(v\d+)$/.exec(apiPath)?.[1] ?? ''

function titleFor(locale, entry, op) {
  const ver = versionOf(entry.path)
  if (locale === 'zh') return entry.description.replace(/^[^｜]*｜/, '').trim() || entry.path
  const summary = op?.summary?.trim()
  if (summary) return ver ? `${summary} (${ver})` : summary
  return entry.path.slice(entry.platform.length + 1)
}

function localized(locale, entry, found) {
  const op = found?.op ?? null
  return {
    title: titleFor(locale, entry, op),
    summary: op?.description?.trim() ?? '',
    params: op ? paramRows(op) : [],
    response: op ? responseRows(op) : { rows: [], truncated: false },
  }
}

export function buildDataApi({ catalog, specs }) {
  const platforms = new Map()
  for (const entry of catalog) {
    const found = { zh: firstOp(specs.zh, entry.path), en: firstOp(specs.en, entry.path) }
    let p = platforms.get(entry.platform)
    if (!p) {
      const tag = (l) => found[l]?.op?.tags?.[0]
      p = { slug: entry.platform, name: { zh: tag('zh') ?? entry.platform, en: tag('en') ?? entry.platform }, endpoints: [] }
      platforms.set(entry.platform, p)
    }
    p.endpoints.push({
      slug: endpointSlug(entry.platform, entry.path),
      path: entry.path,
      method: entry.method,
      price: entry.price,
      version: versionOf(entry.path),
      matched: Boolean(found.zh && found.en),
      deprecated: Boolean(found.zh?.op?.deprecated),
      body: found.zh ? bodyType(found.zh.op) : null,
      order: found.zh?.op?.['x-order'] ?? Number.MAX_SAFE_INTEGER,
      zh: localized('zh', entry, found.zh),
      en: localized('en', entry, found.en),
    })
  }
  const list = [...platforms.values()]
  for (const p of list) {
    if (PLATFORM_NAME_OVERRIDES[p.slug]) p.name = PLATFORM_NAME_OVERRIDES[p.slug]
    p.endpoints.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
    // Two endpoints can share a title; keep page titles unique by adding the endpoint name.
    for (const l of ['zh', 'en']) {
      const count = new Map()
      for (const e of p.endpoints) count.set(e[l].title, (count.get(e[l].title) ?? 0) + 1)
      for (const e of p.endpoints) if (count.get(e[l].title) > 1) e[l].title += ` / ${e.slug.replace(/-v\d+$/, '').replace(/^get-/, '')}`
    }
  }
  return list.sort((a, b) => a.slug.localeCompare(b.slug))
}
