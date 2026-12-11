// Crawls every URL in the live sitemap and checks the SEO essentials.
const SITE = 'https://doc.cdkapi.com'

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const results = { ok: 0, bad: [] }
const DEFAULT_DESC = /^(AI 模型 API 与数据 API 接入文档|Documentation for the AI model API and the Data API)$/

const check = async (url) => {
  try {
    const res = await fetch(url, { redirect: 'manual' })
    if (res.status !== 200) return results.bad.push(`${res.status} ${url}`)
    const html = await res.text()
    const canon = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1]
    const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? ''
    const title = /<title>([^<]*)/.exec(html)?.[1] ?? ''
    const hreflang = [...html.matchAll(/rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1])
    if (canon !== url) results.bad.push(`canonical ${url} -> ${canon}`)
    if (!title) results.bad.push(`no title ${url}`)
    if (!desc || DEFAULT_DESC.test(desc)) results.bad.push(`default/empty desc ${url}`)
    if (/<meta name="robots"[^>]*noindex/i.test(html)) results.bad.push(`noindex ${url}`)
    const single = /\/(zh|en)\/blog\//.test(url) // one-language articles carry no hreflang pair
    if (!single && (!hreflang.includes('zh-CN') || !hreflang.includes('en-US'))) results.bad.push(`hreflang ${url} ${hreflang}`)
    results.ok++
  } catch (e) {
    results.bad.push(`error ${url} ${e.message}`)
  }
}

for (let i = 0; i < urls.length; i += 8) await Promise.all(urls.slice(i, i + 8).map(check))
console.log(`urls=${urls.length} ok=${results.ok} problems=${results.bad.length}`)
for (const b of results.bad.slice(0, 20)) console.log('  ' + b)
