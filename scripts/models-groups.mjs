// Fetches group/model data from the CDKAPI pricing API and expands
// `::: group NAME` blocks in guides/models.md with the live multiplier,
// request formats and model list. Content keeps only the group description.
import fs from 'node:fs'
import path from 'node:path'

const PRICING_URL = 'https://www.cdkapi.com/api/pricing'

const ENDPOINT_NAMES = {
  anthropic: 'Anthropic Messages',
  openai: 'OpenAI Chat Completions',
  'openai-response': 'OpenAI Responses',
  gemini: 'Gemini generateContent',
}
const ENDPOINT_ORDER = ['anthropic', 'gemini', 'openai', 'openai-response']

export async function loadPricing(rootDir) {
  const cacheFile = path.join(rootDir, '.cache', 'pricing.json')
  try {
    const res = await fetch(PRICING_URL, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    if (!Array.isArray(data?.data) || !data?.group_ratio || !data?.usable_group) {
      throw new Error('unexpected pricing payload')
    }
    fs.mkdirSync(path.dirname(cacheFile), { recursive: true })
    fs.writeFileSync(cacheFile, JSON.stringify(data))
    return data
  } catch (err) {
    if (fs.existsSync(cacheFile)) {
      console.warn(`pricing fetch failed (${err.message}); using cache`)
      return JSON.parse(fs.readFileSync(cacheFile, 'utf8'))
    }
    console.warn(`pricing fetch failed (${err.message}); model groups left unexpanded`)
    return null
  }
}

function groupIndex(pricing) {
  const groups = new Map()
  for (const m of pricing.data) {
    for (const g of m.enable_groups ?? []) {
      if (!groups.has(g)) groups.set(g, { models: [], types: new Set() })
      const gInfo = groups.get(g)
      if (!gInfo.models.includes(m.model_name)) gInfo.models.push(m.model_name)
      for (const t of m.supported_endpoint_types ?? []) gInfo.types.add(t)
    }
  }
  for (const gInfo of groups.values()) gInfo.models.sort()
  return groups
}

export function expandModelGroups(text, locale, pricing) {
  if (!pricing) return text
  const groups = groupIndex(pricing)
  const zh = locale === 'zh'

  return text.replace(/^::: group ([^\n]+)\n([\s\S]*?)^:::$/gm, (whole, rawName, body) => {
    const name = rawName.replace(/\s+[×x*][\d.]+$/, '').trim()
    const gInfo = groups.get(name)
    if (!gInfo) return whole

    const ratio = pricing.group_ratio[name]
    const types = [...gInfo.types].sort(
      (a, b) => (ENDPOINT_ORDER.indexOf(a) + 1 || 99) - (ENDPOINT_ORDER.indexOf(b) + 1 || 99),
    )
    const formats = types
      .map((t) => {
        const path = pricing.supported_endpoint?.[t]?.path
        return `\`${path ?? ENDPOINT_NAMES[t] ?? t}\``
      })
      .join(' ')

    const models = gInfo.models.map((m) => `\`${m}\``).join(' ')

    const desc = body.trim()
    const formatLabel = zh ? '请求格式' : 'Request format'
    const modelsLabel = zh ? `模型（${gInfo.models.length}）` : `Models (${gInfo.models.length})`
    const head = ratio != null ? `${name} ×${ratio}` : name
    return `::: group ${head}\n${desc}\n\n**${formatLabel}** ${formats}\n\n**${modelsLabel}** ${models}\n:::`
  })
}
