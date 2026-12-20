# 数据 API 文档：第 1 阶段 数据层与页面生成

> **For agentic workers:** 使用 superpowers:executing-plans 逐任务执行，复选框跟踪进度。

**Goal:** 构建时拉取目录与上游规格，生成 32 个平台页和 313 个接口页（中英）。
**Architecture:** `scripts/data-api/` 下三个模块：`schema.mjs`（规格转表格行）、`fetch.mjs`（拉取+缓存）、`render.mjs`（渲染 markdown）；`generate.mjs` 只多一次调用。
**Tech Stack:** Node ESM，`node:test`，无新依赖。

---

## 文件

- Create: `scripts/data-api/schema.mjs`（代码已在原型验证，见任务 1）
- Create: `scripts/data-api/fetch.mjs`、`render.mjs`、`index.mjs`
- Create: `scripts/data-api/__tests__/schema.test.mjs`
- Modify: `scripts/generate.mjs`（分类循环之后接入）
- Cache: `.cache/data-api/{catalog,spec-zh,spec-en}.json`

## 任务 1：schema.mjs

- [ ] 把 `/tmp/proto/schema.mjs` 复制到 `scripts/data-api/schema.mjs`。导出 `typeOf`、`paramRows`、`responseRows`；`paramRows` 跳过 `token`，处理 `requestBody` 的 json 与 form 两种内容类型（取第一个媒体类型）。
- [ ] 写测试 `schema.test.mjs`：
```js
import test from 'node:test'
import assert from 'node:assert/strict'
import { paramRows, responseRows, typeOf } from '../schema.mjs'

test('paramRows skips token and keeps required flag', () => {
  const op = { parameters: [
    { name: 'token', in: 'query', required: true, schema: { type: 'string' } },
    { name: 'itemId', in: 'query', required: true, schema: { type: 'string' }, description: '商品ID' },
  ] }
  const rows = paramRows(op)
  assert.equal(rows.length, 1)
  assert.deepEqual([rows[0].name, rows[0].required], ['itemId', true])
})
test('paramRows reads form-urlencoded body', () => {
  const op = { requestBody: { content: { 'application/x-www-form-urlencoded': {
    schema: { required: ['q'], properties: { q: { type: 'string' } } } } } } }
  assert.deepEqual(paramRows(op).map(r => [r.name, r.in, r.required]), [['q', 'body', true]])
})
test('responseRows flattens nested data', () => {
  const op = { responses: { 200: { content: { 'application/json': { schema: {
    then: { properties: { data: { properties: { a: { type: 'string' },
      b: { type: 'object', properties: { c: { type: 'number' } } } } } } } } } } } } }
  assert.deepEqual(responseRows(op).rows.map(r => r.path), ['a', 'b', 'b.c'])
})
test('typeOf marks nullable arrays', () => {
  assert.equal(typeOf({ type: ['array', 'null'], items: { type: 'string' } }), 'array<string> | null')
})
```
- [ ] 运行 `node --test scripts/data-api/__tests__/schema.test.mjs` 期望 4 个通过。

## 任务 2：fetch.mjs（接口，实现时按真实文件补全）

- `loadCatalog()`、`loadSpec(locale)`：先 `fetch` 网络，成功则写 `.cache/data-api/`，失败读缓存，缓存也没有则抛错并让构建失败（不静默生成空页）。
- 规格 22MB：只保留目录里出现的路径，缓存精简后的子集（约 1/10），避免每次构建重复解析大文件。
- 验收：断网（`HTTPS_PROXY` 指到无效地址）时能用缓存构建；无缓存时报错退出码非 0。

## 任务 3：build.mjs / render.mjs（接口）

- `slug` 规则：`<接口名>-<版本>`，须满足 `SLUG` 正则；平台 slug 直接取目录里的 `platform`。
- 平台显示名：zh/en 取上游 `tags[0]`；取不到（linkedin 等）用手写映射表 `platformNames.json` 兜底。
- 接口页 frontmatter：`title`、`summary`、`sort`（上游 `x-order`，缺省按名称）、`description`，`deprecated` 的接口标题加"已下线"徽标。
- 页面正文：价格行、请求地址、参数表、三语言标签（沿用现有 `::: tabs` 语法）、响应字段表、`<DataApiDebug>` 占位（第 3 阶段接入）。因 `html:false`，组件用 markdown-it 自定义容器或 `:::` 语法注入，不写原始 HTML。
- 未匹配的 4 个接口：`matched:false`，跳过参数与响应章节，加一句说明。

## 任务 4：接入 generate.mjs

- 在分类循环之后调用 `await buildDataApi(...)`，把页面写入 `.src/<locale>/data-api/…`，并把侧栏项并入 `sidebar['/<locale>/']` 的 `data-api` 分类（嵌套结构见第 2 阶段）。
- 验收：见 00 文档第六节 1、2 项。

## 风险点

- 上游规格结构变动：`schema.mjs` 对缺字段全部容错，渲染层对空表写"无"。
- 构建时长：626 页额外渲染预计增加 < 1 分钟，先测再说。
- 提交约定：每个任务单独提交，备注短写。
