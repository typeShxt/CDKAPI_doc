// Markdown for platform pages and endpoint pages. Raw HTML is disabled in this site,
// so everything here is markdown plus the site's own ::: tabs containers.
import fs from 'node:fs'

const BASE = 'https://www.cdkapi.com/data/v1/'
const INTROS = JSON.parse(fs.readFileSync(new URL('./platform-intros.json', import.meta.url), 'utf8'))

// Search keywords for a platform ("xxx api" style terms people actually type).
function keywords(platform, locale, title) {
  const n = platform.name[locale].replace(/\s*[（(].*?[）)]/g, '')
  const list = locale === 'zh'
    ? [`${n} api`, `${n} 数据接口`, `${n} 数据采集`, `${n} data api`]
    : [`${n} api`, `${n} data api`, `${n} scraper api`, `${n} scraping api`]
  if (title) list.unshift(`${n} ${title}`)
  return list.join(locale === 'zh' ? '，' : ', ')
}

const T = {
  zh: {
    price: '单次价格', perCall: '美元/次', url: '请求地址', method: '请求方法', params: '请求参数', noParams: '无需额外参数。',
    name: '参数', in: '位置', type: '类型', required: '必填', desc: '说明', yes: '是', no: '否', def: '默认值', values: '可选值',
    example: '请求示例', resp: '响应字段', respHint: '成功时 `code` 为 0，业务数据在 `data` 中。下表列出 `data` 内的字段。',
    path: '字段', truncated: '字段较多，只列出前面的部分。', unmatched: '该接口的参数与响应字段请在控制台的数据接口页面查看。',
    deprecated: '该接口已下线，仅保留说明。', overview: '总览', platform: '平台', endpoint: '接口', count: '接口数',
    pIntro: (n, c) => `${n} 数据接口，共 ${c} 个，使用同一把 CDKAPI 密钥调用。`,
    where: { query: '查询串', body: '请求体', path: '路径', header: '请求头' },
    pSummary: (n, c) => `${n} 数据 API：${c} 个接口的请求地址、参数、单次价格与调用示例。`,
    back: '返回[数据 API 总览](/zh/data-api/data-api)',
    keyHint: '`sk-YOUR_KEY` 换成你的密钥；密钥的业务范围需要包含「数据」。',
  },
  en: {
    price: 'Price per call', perCall: 'USD', url: 'Request URL', method: 'Method', params: 'Request parameters', noParams: 'No extra parameters.',
    name: 'Parameter', in: 'In', type: 'Type', required: 'Required', desc: 'Description', yes: 'Yes', no: 'No', def: 'Default', values: 'Values',
    example: 'Request examples', resp: 'Response fields', respHint: 'On success `code` is 0 and the payload is in `data`. The table lists the fields inside `data`.',
    path: 'Field', truncated: 'Long response; only the first fields are listed.', unmatched: 'See the Data API page in the console for this endpoint\'s parameters and response fields.',
    deprecated: 'This endpoint is retired; the description is kept for reference.', overview: 'Overview', platform: 'Platform', endpoint: 'Endpoint', count: 'Endpoints',
    pIntro: (n, c) => `${c} ${n} data endpoints, all called with the same CDKAPI key.`,
    where: { query: 'query', body: 'body', path: 'path', header: 'header' },
    pSummary: (n, c) => `${n} Data API: request URL, parameters, price per call and examples for ${c} endpoints.`,
    back: 'Back to the [Data API overview](/en/data-api/data-api)',
    keyHint: 'Replace `sk-YOUR_KEY` with your key; its business scope must include "data".',
  },
}

const q = (s) => `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`
// Vue would evaluate "{{ }}" in page text; keep table cells and prose inert.
const brand = (s) => String(s ?? '').replace(/JustOne\s?API/gi, 'CDKAPI')
const cell = (s) => brand(s).replace(/\r?\n+/g, ' ').replace(/\|/g, '\\|').replace(/\{\{/g, '{ {').replace(/</g, '&lt;').trim()
const money = (n) => `$${n}`
const sample = (p) => String(p.default ?? p.enum?.[0] ?? 'VALUE')

const front = (title, summary, sort, seoTitle, extra = '', kw = '') => `---\ntitle: ${q(title)}\nsummary: ${q(summary)}\n${seoTitle ? `seoTitle: ${q(seoTitle)}\n` : ''}${kw ? `keywords: ${q(kw)}\n` : ''}${extra}sort: ${sort}\n---\n\n`

function table(head, rows) {
  if (rows.length === 0) return ''
  return `| ${head.join(' | ')} |\n| ${head.map(() => '---').join(' | ')} |\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n`
}

function examples(ep, locale) {
  const url = BASE + ep.path
  const queryParams = ep.zh.params.filter((p) => p.in === 'query' && p.required)
  const bodyParams = ep.zh.params.filter((p) => p.in === 'body' && p.required)
  const qs = queryParams.map((p) => `${p.name}=${encodeURIComponent(sample(p))}`).join('&')
  const full = qs ? `${url}?${qs}` : url
  const get = ep.method === 'GET'
  const json = ep.body === 'json'
  const obj = Object.fromEntries(bodyParams.map((p) => [p.name, sample(p)]))

  let curl
  if (get) curl = `curl "${full}" \\\n  -H "Authorization: Bearer sk-YOUR_KEY"`
  else if (json) curl = `curl -X POST "${full}" \\\n  -H "Authorization: Bearer sk-YOUR_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(obj)}'`
  else curl = `curl -X POST "${full}" \\\n  -H "Authorization: Bearer sk-YOUR_KEY" \\\n${bodyParams.map((p) => `  --data-urlencode "${p.name}=${sample(p)}"`).join(' \\\n') || '  -d ""'}`

  const pyQuery = Object.fromEntries(queryParams.map((p) => [p.name, sample(p)]))
  const py = [
    'import requests', '',
    `resp = requests.${get ? 'get' : 'post'}(`, `    "${url}",`,
    '    headers={"Authorization": "Bearer sk-YOUR_KEY"},',
    ...(Object.keys(pyQuery).length ? [`    params=${JSON.stringify(pyQuery)},`] : []),
    ...(!get && bodyParams.length ? [`    ${json ? 'json' : 'data'}=${JSON.stringify(obj)},`] : []),
    '    timeout=120,', ')', 'print(resp.json())',
  ].join('\n')

  const jsQs = Object.keys(pyQuery).length ? `?\${new URLSearchParams(${JSON.stringify(pyQuery)})}` : ''
  const jsBody = get || bodyParams.length === 0 ? [] : json
    ? [`  headers: { Authorization: 'Bearer sk-YOUR_KEY', 'Content-Type': 'application/json' },`, `  body: JSON.stringify(${JSON.stringify(obj)}),`]
    : [`  headers: { Authorization: 'Bearer sk-YOUR_KEY' },`, `  body: new URLSearchParams(${JSON.stringify(obj)}),`]
  const js = [
    `const resp = await fetch(\`${url}${jsQs}\`, {`,
    `  method: '${ep.method}',`,
    ...(jsBody.length ? jsBody : [`  headers: { Authorization: 'Bearer sk-YOUR_KEY' },`]),
    '})', 'console.log(await resp.json())',
  ].join('\n')

  void locale
  return `:::: tabs\n\n::: tab curl\n\n\`\`\`bash\n${curl}\n\`\`\`\n\n:::\n\n::: tab Python\n\n\`\`\`python\n${py}\n\`\`\`\n\n:::\n\n::: tab JavaScript\n\n\`\`\`js\n${js}\n\`\`\`\n\n:::\n\n::::\n`
}

// Frontmatter consumed by DataApiDebug.vue (JSON is valid YAML flow syntax).
function debugFront(ep) {
  if (!ep.matched || ep.deprecated) return ''
  // Input placeholder: the first sentence of the parameter description.
  const hint = (s) => brand(String(s ?? '')).split(/可用值|Available values|Allowed values|Supported values|Valid values/i)[0].replace(/\s+/g, ' ').trim().split(/(?<=[。.！!？?])\s*/)[0].slice(0, 80)
  const mk = (locale) => ep[locale].params.map((p) => hint(p.description))
  const zh = mk('zh')
  const en = mk('en')
  const params = ep.zh.params.map((p, i) => ({ name: p.name, in: p.in, type: p.type, required: p.required, enum: p.enum, default: p.default, hint: { zh: zh[i], en: en[i] ?? '' } }))
  return `dataApi: ${JSON.stringify({ method: ep.method, path: ep.path, body: ep.body, price: ep.price, params })}\n`
}

export function renderEndpoint(ep, platform, locale, sort) {
  const t = T[locale]
  const d = ep[locale]
  const pname = platform.name[locale]
  const title = d.title
  const summary = brand(`${pname} ${title}${locale === 'zh' ? '：' : ': '}${d.summary || (locale === 'zh' ? '请求地址、请求方法和单次价格，使用同一把 CDKAPI 密钥调用，参数与响应字段见控制台数据接口页面。' : 'request URL, method and price per call, called with the same CDKAPI key. See the console Data API page for parameters and response fields.')}`).replace(/\s+/g, ' ').slice(0, locale === 'zh' ? 105 : 160)
  const short = pname.replace(/\s*[（(].*?[）)]/g, '')
  const seo = `${short} ${title} | CDKAPI`
  let out = front(title, summary, sort, seo.length > 60 ? `${platform.slug} ${title} | CDKAPI` : seo, debugFront(ep), keywords(platform, locale, title)) + `# ${title}\n\n${d.summary ? `${cell(d.summary)}\n\n` : ''}`
  if (ep.deprecated) out += `> ${t.deprecated}\n\n`
  out += `| | |\n| --- | --- |\n| ${t.method} | \`${ep.method}\` |\n| ${t.url} | \`${BASE}${ep.path}\` |\n| ${t.price} | ${money(ep.price)} ${t.perCall} |\n\n`
  if (!ep.matched) return out + `${t.unmatched}\n\n${t.back}\n`

  out += `## ${t.params}\n\n`
  const rows = d.params.map((p) => [
    `\`${p.name}\``, t.where[p.in] ?? p.in, `\`${cell(p.type) || 'string'}\``, p.required ? t.yes : t.no,
    cell([p.enum ? p.description.split(/(?:可用值|Available values|Allowed values|Supported values|Valid values)\s*[:：]/i)[0] : p.description, p.enum ? `${t.values}：${p.enum.map((v) => `\`${v}\``).join('、')}` : '', p.default != null ? `${t.def}：\`${p.default}\`` : ''].filter(Boolean).join(' ')),
  ])
  out += rows.length ? table([t.name, t.in, t.type, t.required, t.desc], rows) : `${t.noParams}\n`
  out += `\n## ${t.example}\n\n${t.keyHint}\n\n${examples(ep, locale)}\n`
  if (d.response.rows.length) {
    out += `## ${t.resp}\n\n${t.respHint}\n\n${table([t.path, t.type, t.desc], d.response.rows.map((r) => [`\`${r.path}\``, `\`${cell(r.type) || 'any'}\``, cell(r.description)]))}`
    if (d.response.truncated) out += `\n${t.truncated}\n`
  }
  return out + `\n${t.back}\n`
}

export function renderPlatform(platform, locale) {
  const t = T[locale]
  const n = platform.name[locale]
  const rows = platform.endpoints.map((e) => [`[${cell(e.zh && e[locale].title)}](/${locale}/data-api/${platform.slug}/${e.slug})`, `\`${e.method}\``, money(e.price)])
  return front(`${n} ${locale === 'zh' ? '数据 API' : 'Data API'}`, t.pSummary(n, platform.endpoints.length), 0, `${n} ${locale === 'zh' ? '数据 API' : 'Data API'} | CDKAPI`, '', keywords(platform, locale))
    + `# ${n}\n\n${t.pIntro(n, platform.endpoints.length)}\n\n${INTROS[platform.slug]?.[locale] ? `${INTROS[platform.slug][locale]}\n\n` : ''}${table([t.endpoint, t.method, t.price], rows)}\n${t.back}\n`
}
