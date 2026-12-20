// Loads the CDKAPI data-endpoint catalog and the upstream OpenAPI spec.
// Network first, `.cache/data-api/` as fallback, hard failure when neither exists
// (an empty data-api section must never ship silently).
import fs from 'node:fs'
import path from 'node:path'

const CATALOG_URL = 'https://www.cdkapi.com/api/data_endpoint/public'
const SPEC_URL = { zh: 'https://docs.justoneapi.com/openapi-zh.json', en: 'https://docs.justoneapi.com/openapi.json' }
const UA = { 'user-agent': 'Mozilla/5.0 (cdkapi-doc build)' }

async function cached(rootDir, name, load, timeoutMs) {
  const file = path.join(rootDir, '.cache', 'data-api', name)
  try {
    const data = await load(AbortSignal.timeout(timeoutMs))
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify(data))
    return data
  } catch (err) {
    if (!fs.existsSync(file)) throw new Error(`data-api: ${name} fetch failed (${err.message}) and no cache`)
    console.warn(`data-api: ${name} fetch failed (${err.message}); using cache`)
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  }
}

export function loadCatalog(rootDir) {
  return cached(rootDir, 'catalog.json', async (signal) => {
    const res = await fetch(CATALOG_URL, { signal, headers: UA })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const body = await res.json()
    if (!body?.success || !Array.isArray(body.data) || body.data.length === 0) throw new Error('unexpected catalog payload')
    return body.data
  }, 15000)
}

// The full spec is ~23MB; keep only the operations the catalog offers.
export function loadSpec(rootDir, locale, catalog) {
  const wanted = new Set(catalog.map((e) => `/api/${e.path}`))
  return cached(rootDir, `spec-${locale}.json`, async (signal) => {
    const res = await fetch(SPEC_URL[locale], { signal, headers: UA })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const full = await res.json()
    const paths = {}
    for (const [p, ops] of Object.entries(full.paths ?? {})) if (wanted.has(p)) paths[p] = ops
    if (Object.keys(paths).length === 0) throw new Error('unexpected spec payload')
    return { paths }
  }, 120000)
}
