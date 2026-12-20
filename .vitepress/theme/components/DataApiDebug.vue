<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useData } from 'vitepress'

// Online debugging for Data API endpoint pages. Endpoint facts come from the page
// frontmatter (`dataApi`, written by scripts/data-api/render.mjs). The API key is held
// in component memory only: never stored, never put in a URL, never logged.
type Param = { hint?: { zh?: string; en?: string }; name: string; in: string; type: string; required: boolean; enum: string[] | null; default: unknown }
type Spec = { method: 'GET' | 'POST'; path: string; body: 'json' | 'form' | null; price: number; params: Param[] }

const ORIGIN = 'https://www.cdkapi.com'
const PATH_OK = /^[a-z0-9][a-z0-9/_.-]*$/i
const MAX_SHOWN = 200_000

const { page, frontmatter } = useData()
const open = ref(false)
const tab = ref<'params' | 'code'>('params')
const spec = computed<Spec | null>(() => {
  const s = frontmatter.value?.dataApi as Spec | undefined
  return s && (s.method === 'GET' || s.method === 'POST') && PATH_OK.test(s.path) && !s.path.includes('..') ? s : null
})
const zh = computed(() => page.value.relativePath.startsWith('zh/'))

const T = computed(() => zh.value
  ? { title: '在线调试', params: '请求参数', code: '生成代码', base: 'API 地址', key: 'API 密钥', keyPh: '请输入 API 密钥（sk-…）', hint: '发送请求后，响应结果会显示在这里', send: '发送', sending: '请求中…', curl: '复制 curl', copied: '已复制', cost: (p: number) => `本次调用约 $${p}，仅业务返回码为 0 时计费。`, status: '状态码', time: '耗时', enter: '请输入 ', defaultIs: '默认 ', need: '请先填写必填项：', noKey: '请先输入 API 密钥。', result: '响应', empty: '（空）', netErr: '请求没有送达，可能是网络问题，或浏览器拦截了跨域请求。', t401: '密钥无效，请检查是否完整复制。', t403: '密钥没有数据业务权限，或余额不足。', timeout: '请求超时（120 秒）。' }
  : { title: 'Try it', params: 'Request parameters', code: 'Generated code', base: 'API address', key: 'API key', keyPh: 'Enter your API key (sk-…)', hint: 'The response appears here after you send the request', send: 'Send', sending: 'Sending…', curl: 'Copy curl', copied: 'Copied', cost: (p: number) => `This call costs about $${p}, billed only when the business code is 0.`, status: 'Status', time: 'Time', enter: 'Enter ', defaultIs: 'default ', need: 'Fill in the required fields: ', noKey: 'Enter your API key first.', result: 'Response', empty: '(empty)', netErr: 'The request did not arrive. This may be a network problem or a blocked cross-origin request.', t401: 'Invalid key. Check that it was copied in full.', t403: 'The key has no data scope, or the balance is insufficient.', timeout: 'Request timed out (120 s).' })

function hintOf(p: Param): string {
  return (zh.value ? p.hint?.zh : p.hint?.en) || T.value.enter + p.name
}

const apiKey = ref('')
const values = reactive<Record<string, string>>({})
const loading = ref(false)
const copied = ref(false)
const problem = ref('')
const result = ref<{ status: number; ms: number; text: string; truncated: boolean; json: boolean } | null>(null)

function reset() {
  open.value = false
  tab.value = 'params'
  apiKey.value = ''
  for (const k of Object.keys(values)) delete values[k]
  result.value = null
  problem.value = ''
  loading.value = false
}
watch(() => page.value.relativePath, reset)

const missing = computed(() => (spec.value?.params ?? []).filter((p) => p.required && !(values[p.name] ?? '').trim()).map((p) => p.name))

function typed(p: Param, v: string): unknown {
  if (p.type.startsWith('integer') || p.type.startsWith('number')) { const n = Number(v); return Number.isNaN(n) ? v : n }
  if (p.type.startsWith('boolean')) return v === 'true'
  return v
}
function filled() {
  return (spec.value?.params ?? []).filter((p) => (values[p.name] ?? '').trim() !== '')
}
function buildUrl(): string {
  const s = spec.value!
  const q = new URLSearchParams()
  for (const p of filled()) if (p.in === 'query' || (s.method === 'GET' && p.in !== 'path')) q.set(p.name, values[p.name].trim())
  const qs = q.toString()
  return `${ORIGIN}/data/v1/${s.path}${qs ? `?${qs}` : ''}`
}
function buildBody(): { headers: Record<string, string>; body?: string } {
  const s = spec.value!
  const fields = filled().filter((p) => p.in === 'body')
  if (s.method === 'GET' || fields.length === 0) return { headers: {} }
  if (s.body === 'json') {
    return { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(fields.map((p) => [p.name, typed(p, values[p.name].trim())]))) }
  }
  const f = new URLSearchParams()
  for (const p of fields) f.set(p.name, values[p.name].trim())
  return { headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: f.toString() }
}

async function send() {
  const s = spec.value
  if (!s || loading.value) return
  problem.value = ''
  if (!apiKey.value.trim()) { problem.value = T.value.noKey; return }
  if (missing.value.length) { problem.value = T.value.need + missing.value.join(', '); return }
  loading.value = true
  result.value = null
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), 120_000)
  const t0 = performance.now()
  try {
    const { headers, body } = buildBody()
    const res = await fetch(buildUrl(), { method: s.method, headers: { Authorization: `Bearer ${apiKey.value.trim()}`, ...headers }, body, signal: ctl.signal })
    const raw = await res.text()
    let text = raw
    let json = false
    try { text = JSON.stringify(JSON.parse(raw), null, 2); json = true } catch { /* not JSON: show as is */ }
    const truncated = text.length > MAX_SHOWN
    result.value = { status: res.status, ms: Math.round(performance.now() - t0), text: truncated ? text.slice(0, MAX_SHOWN) : text, truncated, json }
    if (res.status === 401) problem.value = T.value.t401
    else if (res.status === 403) problem.value = T.value.t403
  } catch (e) {
    problem.value = (e as Error)?.name === 'AbortError' ? T.value.timeout : T.value.netErr
  } finally {
    clearTimeout(timer)
    loading.value = false
  }
}

const curlText = computed(() => {
  const s = spec.value
  if (!s) return ''
  const { headers, body } = buildBody()
  const parts = [`curl${s.method === 'POST' ? ' -X POST' : ''} "${buildUrl()}"`, '  -H "Authorization: Bearer $CDKAPI_KEY"']
  for (const [k, v] of Object.entries(headers)) parts.push(`  -H "${k}: ${v}"`)
  if (body) parts.push(`  -d '${body.replace(/'/g, `'\\''`)}'`)
  return parts.join(' \\\n')
})

function onKey(e: KeyboardEvent) { if (e.key === 'Escape') open.value = false }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
const drawer = ref<HTMLElement | null>(null)
watch(open, async (v) => { if (v) { await nextTick(); drawer.value?.focus() } })

async function copyCurl() {
  try {
    await navigator.clipboard.writeText(curlText.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1500)
  } catch { /* clipboard unavailable */ }
}
</script>

<template>
  <div v-if="spec" class="cdk-debug-anchor">
    <button type="button" class="cdk-debug-trigger" @click="open = true">{{ T.title }}</button>
  </div>
  <Teleport to="body">
    <div v-if="spec && open" class="cdk-debug-overlay" @mousedown.self="open = false">
      <aside ref="drawer" class="cdk-debug-drawer" tabindex="-1" role="dialog" aria-modal="true" :aria-label="T.title">
        <header class="cdk-debug-head">
          <div>
            <strong>{{ T.title }}</strong>
            <span class="cdk-debug-sub">{{ frontmatter.title }}</span>
          </div>
          <button type="button" class="cdk-debug-close" aria-label="Close" @click="open = false">×</button>
        </header>
        <div class="cdk-debug-body">
          <div class="cdk-debug-base"><span>{{ T.base }}</span><code>{{ ORIGIN }}</code></div>
          <form class="cdk-debug-bar" autocomplete="off" @submit.prevent="send">
            <span class="cdk-debug-method" :data-m="spec.method">{{ spec.method }}</span>
            <code class="cdk-debug-path">/data/v1/{{ spec.path }}</code>
            <button type="submit" class="cdk-debug-send" :disabled="loading">{{ loading ? T.sending : T.send }}</button>
          </form>
          <div class="cdk-debug-tabs" role="tablist">
            <button type="button" role="tab" :class="{ on: tab === 'params' }" @click="tab = 'params'">{{ T.params }}</button>
            <button type="button" role="tab" :class="{ on: tab === 'code' }" @click="tab = 'code'">{{ T.code }}</button>
          </div>
          <form v-show="tab === 'params'" class="cdk-debug-form" autocomplete="off" @submit.prevent="send">
            <label class="cdk-debug-row">
              <span class="cdk-debug-name">{{ T.key }}<em>*</em></span>
              <input v-model="apiKey" type="password" autocomplete="off" spellcheck="false" :placeholder="T.keyPh" />
            </label>
            <label v-for="p in spec.params" :key="p.name" class="cdk-debug-row">
              <span class="cdk-debug-name">{{ p.name }}<em v-if="p.required">*</em></span>
              <select v-if="p.enum" v-model="values[p.name]">
                <option value="">{{ p.default != null ? `${hintOf(p)}（${T.defaultIs}${p.default}）` : hintOf(p) }}</option>
                <option v-for="o in p.enum" :key="o" :value="String(o)">{{ o }}</option>
              </select>
              <input v-else v-model="values[p.name]" type="text" autocomplete="off" spellcheck="false" :placeholder="hintOf(p)" />
            </label>
            <button type="submit" hidden></button>
          </form>
          <div v-show="tab === 'code'" class="cdk-debug-code">
            <pre>{{ curlText }}</pre>
            <button type="button" class="cdk-debug-copy" @click="copyCurl">{{ copied ? T.copied : T.curl }}</button>
          </div>
          <p class="cdk-debug-note">{{ T.cost(spec.price) }}</p>
          <p v-if="problem" class="cdk-debug-problem" role="alert">{{ problem }}</p>
          <h3 class="cdk-debug-h">{{ T.result }}</h3>
          <p v-if="result" class="cdk-debug-meta">{{ T.status }} <strong>{{ result.status }}</strong>，{{ T.time }} <strong>{{ result.ms }} ms</strong></p>
          <pre v-if="result" class="cdk-debug-pre">{{ result.text || T.empty }}</pre>
          <p v-else class="cdk-debug-empty">{{ T.hint }}</p>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<style>
.cdk-debug-anchor { position: relative; height: 0; }
.cdk-debug-trigger { position: absolute; right: 0; top: 4px; z-index: 2; padding: 6px 14px; font-size: 14px; font-weight: 500; color: #fff; background: var(--vp-c-brand-1); border: 0; border-radius: 6px; cursor: pointer; }
.cdk-debug-trigger:hover { background: var(--vp-c-brand-3); }
.cdk-debug-overlay { position: fixed; inset: 0; z-index: 200; background: rgba(0, 0, 0, 0.35); }
.cdk-debug-drawer { position: absolute; top: 0; right: 0; bottom: 0; display: flex; flex-direction: column; width: min(600px, 100vw); background: var(--vp-c-bg); border-left: 1px solid var(--vp-c-divider); box-shadow: -8px 0 24px rgba(0, 0, 0, 0.12); outline: none; }
.cdk-debug-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 20px; border-bottom: 1px solid var(--vp-c-divider); font-size: 15px; color: var(--vp-c-text-1); }
.cdk-debug-sub { margin-left: 12px; font-size: 14px; color: var(--vp-c-text-1); }
.cdk-debug-close { width: 32px; height: 32px; font-size: 22px; line-height: 1; color: var(--vp-c-text-1); background: none; border: 0; border-radius: 6px; cursor: pointer; }
.cdk-debug-close:hover { background: var(--vp-c-bg-soft); }
.cdk-debug-body { flex: 1; overflow-y: auto; padding: 16px 20px 32px; font-size: 14px; color: var(--vp-c-text-1); }
.cdk-debug-base { display: flex; gap: 12px; align-items: center; margin-bottom: 10px; }
.cdk-debug-bar { display: flex; align-items: center; gap: 10px; padding: 6px 6px 6px 12px; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); border-radius: 8px; }
.cdk-debug-method { font-weight: 600; color: #16a34a; }
.cdk-debug-method[data-m='POST'] { color: #d97706; }
.cdk-debug-path { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; background: none; padding: 0; color: var(--vp-c-text-1); }
.cdk-debug-send, .cdk-debug-copy { padding: 7px 16px; font-size: 14px; font-weight: 500; border-radius: 6px; cursor: pointer; }
.cdk-debug-send { color: #fff; background: var(--vp-c-brand-1); border: 1px solid var(--vp-c-brand-1); }
.cdk-debug-send:disabled { opacity: 0.6; cursor: wait; }
.cdk-debug-copy { margin-top: 8px; color: var(--vp-c-text-1); background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); }
.cdk-debug-tabs { display: flex; gap: 20px; margin: 16px 0 8px; border-bottom: 1px solid var(--vp-c-divider); }
.cdk-debug-tabs button { padding: 8px 0; font-size: 14px; color: var(--vp-c-text-1); background: none; border: 0; border-bottom: 2px solid transparent; cursor: pointer; }
.cdk-debug-tabs button.on { font-weight: 600; border-bottom-color: var(--vp-c-brand-1); }
.cdk-debug-row { display: grid; grid-template-columns: 155px minmax(0, 1fr); gap: 12px; align-items: center; padding: 6px 0; }
.cdk-debug-name { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px; word-break: break-all; }
.cdk-debug-name em { color: #dc2626; font-style: normal; }
.cdk-debug-row input, .cdk-debug-row select { width: 100%; box-sizing: border-box; padding: 8px 10px; font-size: 14px; color: var(--vp-c-text-1); background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.cdk-debug-row input::placeholder { font-size: 13px; }
.cdk-debug-row input:focus, .cdk-debug-row select:focus { outline: 2px solid var(--vp-c-brand-1); outline-offset: -1px; }
.cdk-debug-note { margin: 10px 0; line-height: 1.7; }
.cdk-debug-problem { margin: 10px 0; padding: 8px 12px; background: var(--vp-c-danger-soft); border-radius: 6px; }
.cdk-debug-h { margin: 20px 0 8px; font-size: 15px; font-weight: 600; }
.cdk-debug-empty { padding: 28px 0; text-align: center; color: var(--vp-c-text-2); }
.cdk-debug-code pre, .cdk-debug-pre { margin: 8px 0 0; padding: 12px; font-size: 13px; line-height: 1.6; color: var(--vp-c-text-1); background: var(--vp-c-bg-soft); border-radius: 6px; white-space: pre-wrap; word-break: break-all; }
.cdk-debug-pre { max-height: 60vh; overflow: auto; }
@media (max-width: 520px) { .cdk-debug-row { grid-template-columns: 1fr; gap: 4px; } }
</style>
