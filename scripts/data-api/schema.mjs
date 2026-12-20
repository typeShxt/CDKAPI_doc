// Turns the OpenAPI fragments of one operation into plain rows for markdown tables.
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

export function typeOf(s) {
  if (!isObj(s)) return ''
  const list = Array.isArray(s.type) ? s.type : s.type ? [s.type] : isObj(s.properties) ? ['object'] : []
  const nullable = list.includes('null')
  let base = list.filter((t) => t !== 'null').join(' | ')
  if (base === 'array') base = `array<${typeOf(s.items) || 'any'}>`
  return nullable && base ? `${base} | null` : base
}

function paramRow(name, where, schema, required, description) {
  const s = isObj(schema) ? schema : {}
  return {
    name,
    in: where,
    type: typeOf(s),
    required: Boolean(required),
    default: s.default ?? null,
    enum: Array.isArray(s.enum) ? s.enum : null,
    description: description ?? s.description ?? '',
  }
}

// Request parameters, without the upstream `token` (callers authenticate with a Bearer key).
export function paramRows(op) {
  const rows = []
  for (const p of op?.parameters ?? []) {
    if (p.name === 'token') continue
    rows.push(paramRow(p.name, p.in, p.schema, p.required, p.description))
  }
  const content = op?.requestBody?.content ?? {}
  const media = content['application/json'] ?? Object.values(content)[0]
  const body = media?.schema
  if (isObj(body?.properties)) {
    const required = new Set(body.required ?? [])
    for (const [name, s] of Object.entries(body.properties)) {
      if (name === 'token') continue
      rows.push(paramRow(name, 'body', s, required.has(name), s?.description))
    }
  }
  return rows
}

function findData(s, depth = 0) {
  if (!isObj(s) || depth > 5) return null
  if (isObj(s.properties) && isObj(s.properties.data)) return s.properties.data
  for (const next of [s.then, ...(s.allOf ?? []), ...(s.oneOf ?? [])]) {
    const found = findData(next, depth + 1)
    if (found) return found
  }
  return null
}

// Flattens the `data` schema of a 200 response into dotted-path rows.
export function responseRows(op, { maxDepth = 3, maxRows = 120 } = {}) {
  const schema = op?.responses?.['200']?.content?.['application/json']?.schema
  const data = findData(schema)
  const rows = []
  let truncated = false
  const visit = (props, base, depth) => {
    for (const [key, s] of Object.entries(props)) {
      if (rows.length >= maxRows) { truncated = true; return }
      const path = base ? `${base}.${key}` : key
      rows.push({ path, type: typeOf(s), description: s?.description ?? '' })
      if (depth >= maxDepth) continue
      if (isObj(s?.properties)) visit(s.properties, path, depth + 1)
      else if (isObj(s?.items?.properties)) visit(s.items.properties, `${path}[]`, depth + 1)
    }
  }
  if (isObj(data?.properties)) visit(data.properties, '', 1)
  else if (isObj(data?.items?.properties)) visit(data.items.properties, '[]', 1)
  return { rows, truncated }
}

// 'json' | 'form' | null (no request body).
export function bodyType(op) {
  const types = Object.keys(op?.requestBody?.content ?? {})
  if (types.length === 0) return null
  return types.includes('application/json') ? 'json' : 'form'
}
