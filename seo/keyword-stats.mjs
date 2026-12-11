// Merges one or more KeywordStats CSV exports and prints grouped stats.
// Usage: node seo/keyword-stats.mjs seo/keywords/*.csv
import fs from 'node:fs'

const read = (file) => {
  const raw = fs.readFileSync(file, 'utf8').replace(/^﻿/, '')
  const rows = []
  for (const line of raw.split(/\r?\n/).slice(1)) {
    if (!line.trim()) continue
    const m = [...line.matchAll(/"([^"]*)"/g)].map((x) => x[1])
    if (m.length < 3) continue
    rows.push({ kw: m[0], trend: JSON.parse(m[1]), volume: Number(m[2]) })
  }
  return rows
}

const files = process.argv.slice(2)
const merged = new Map()
for (const f of files) {
  for (const r of read(f)) {
    const key = r.kw.trim()
    const prev = merged.get(key)
    // The same keyword can appear in both exports; keep the larger figure.
    if (!prev || r.volume > prev.volume) merged.set(key, r)
  }
}

const rows = [...merged.values()].sort((a, b) => b.volume - a.volume)
const total = rows.reduce((s, r) => s + r.volume, 0)

const BRANDS = [
  '云雾', 'yunwu', 'helpaio', 'hvoy', 'cheaprouter', 'heiyucode', '北望江山', 'ideastead',
  'aizex', 'xsimple', 'ccmax', 'cc max', 'kiro', 'lazyman', '忘忧api', 'jinmao', 'totokens',
  '天天中转站', '瓦特中转站', '秋刀鱼中转站', '萨摩耶耶中转站', '北辰 api', '酒馆中转站', '破甲中转站',
]
const NOISE = ['信息工程大学学报', '垃圾站', 'transfer station', 'api.com', 'api站']

const classify = (kw) => {
  const k = kw.toLowerCase().replace(/\s+/g, '')
  if (NOISE.some((n) => k.includes(n.replace(/\s+/g, '')))) return '无关/噪音'
  if (BRANDS.some((b) => k.includes(b.replace(/\s+/g, '')))) return '竞品与工具品牌'
  if (/是什么|什么意思|意思|靠谱吗|怎么|如何|为什么/.test(k)) return '疑问/解释'
  if (/排行|排名|ranking|榜/.test(k)) return '排行榜'
  if (/推荐|测评|评测|好用|比价|选/.test(k)) return '推荐/测评'
  if (/中转/.test(k)) return '中转核心词'
  return '其他'
}

const groups = {}
for (const r of rows) (groups[classify(r.kw)] ??= []).push(r)

console.log(`files=${files.length} keywords=${rows.length} total=${total}\n`)
for (const [name, list] of Object.entries(groups).sort((a, b) => {
  const s = (l) => l[1].reduce((x, r) => x + r.volume, 0)
  return s(b) - s(a)
})) {
  const sum = list.reduce((s, r) => s + r.volume, 0)
  console.log(`## ${name}: ${list.length} 词, 印象数 ${sum} (${((sum / total) * 100).toFixed(1)}%)`)
  for (const r of list) {
    const avg = (r.trend.reduce((a, b) => a + b, 0) / r.trend.length).toFixed(1)
    const n = r.trend.length
    const slope = n > 3 ? (r.trend[n - 1] - r.trend[0]) / r.trend[0] : 0
    const mark = slope > 0.5 ? ' ▲' : slope < -0.4 ? ' ▼' : ''
    console.log(`  ${String(r.volume).padStart(6)}  ${r.kw}  (${n}期 均${avg})${mark}`)
  }
  console.log()
}
