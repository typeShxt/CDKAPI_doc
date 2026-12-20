# 数据 API 文档：决策与接口（第 0 阶段，需先确认）

> 本文件是一页决策稿。确认后再展开 01～03 阶段。执行前不改任何仓库文件。

**目标**：在文档站新增一个大分类「数据 API」，参照上游文档结构，展示 CDKAPI 目录里的 313 个接口，并支持在线调试。

## 一、事实依据（已核对）

- CDKAPI 目录：`https://www.cdkapi.com/api/data_endpoint/public`，313 条，32 个平台，路径形如 `/data/v1/<平台>/<接口>/<版本>`。字段：`name / description / method / path / platform / price`。
- 上游 OpenAPI：中文 `https://docs.justoneapi.com/openapi-zh.json`（22.7MB），英文 `https://docs.justoneapi.com/openapi.json`（22.9MB）。路径对应关系：CDKAPI `path` = 上游 `/api/` + `path`，309/313 能对上，4 条对不上：`jd/get-item-price/v1`、`linkedin/get-post-comments/v1`、`linkedin/get-user-posts/v1`、`taobao/get-shop-item-list/v4`。
- 上游 POST 共 18 个，其中 17 个请求体是 `application/x-www-form-urlencoded`，1 个是 `application/json`；而现有 `data-api.md` 写的是"POST 参数放 JSON 体"。**已实测（2026-12-21）**：POST 发 JSON 返回 400 `Unsupported media type`，发 `application/x-www-form-urlencoded` 返回 `code:0`。所以 17 个 POST 接口必须用 form，仅 `1688/convert-image/v1` 用 JSON；现有 `data-api.md` 的“JSON 体”描述需改。
- 浏览器跨域：`www.cdkapi.com` 与 `api.cdk.rest` 对来自 `https://doc.cdkapi.com` 的预检返回 204 和 `access-control-allow-origin: *`，无需代理。

## 二、页面结构（一个大分类、三层）

| 层 | URL | 来源 |
|---|---|---|
| 总览 | `/zh/data-api/data-api` | 手写，沿用现有页并补全（鉴权、计费、超时 120s、错误码） |
| 平台页 | `/zh/data-api/<平台>/` | 构建时生成：平台简介 + 接口表（名称、方法、价格） |
| 接口页 | `/zh/data-api/<平台>/<接口>-<版本>` | 构建时生成：参数表、curl/Python/JS 三个标签、响应字段表、价格、在线调试 |

中英文各一套（313 × 2 = 626 个接口页 + 64 个平台页）。

## 三、侧栏

「数据 API」→ 总览 → 各平台（默认折叠）→ 该平台接口。需要把 `generate.mjs` 的侧栏从两层扩成三层，只对 `data-api` 分类生效，其他分类保持不变。

## 四、不变量

1. 页面里不出现上游名称、域名；示例地址一律 `https://www.cdkapi.com/data/v1/...`。
2. 不显示上游的 `token` 参数，鉴权统一 `Authorization: Bearer sk-...`。
3. 生成物写进 `.src/`，不写进 `content/`；上游规格缓存在 `.cache/`（已被 gitignore），离线构建回退缓存，行为与 `models-groups.mjs` 一致。
4. 不写入、不保存任何用户 key。

## 五、接口（后续阶段共用）

```js
// scripts/data-api/schema.mjs
paramRows(op)      -> [{name,in,type,required,default,enum,description}]
responseRows(op,o) -> {rows:[{path,type,description}], truncated:boolean}

// scripts/data-api/build.mjs
buildDataApi({catalog, specZh, specEn}) ->
  { platforms: [{slug, nameZh, nameEn, endpoints:[Endpoint]}] }
Endpoint = { slug, path, method, price, zh:{title,summary,params,response}, en:{...}, matched:boolean }

// 前端组件
<DataApiDebug :endpoint="{method,path,params}" />   // 仅接收 props，不读全局状态
```

## 六、验收标准（客观）

1. `node scripts/generate.mjs .src` 退出码 0，`.src/zh/data-api/` 下平台页数 = 32，接口页数 = 313；英文同。
2. 生成页的全文检索无 `justoneapi`、`token=`。
3. `npx vitepress build .src` 通过，且 `npm run seo:audit` 不新增错误。
4. 在线调试：用带"数据"范围的 key 对一个便宜接口发请求，页面显示状态码、耗时、JSON；关闭页面后 `localStorage` 无 key。

## 七、已采用的默认值（请逐项确认或改）

1. 粒度：每个接口一页（不是每平台一页）。
2. 示例语言：curl / Python / JavaScript。
3. 响应字段：展示到 3 层、最多 120 行，超出标注"已截断"。
4. 价格：显示，单位美元/次。
5. 英文：同步生成，英文名取上游英文规格的 tag 与 summary。
6. 4 个对不上上游的接口：只列名称、方法、价格，不展示参数表，页面标注"参数详见控制台"。
7. 在线调试（你已确认要做）：key 只存内存、不二次确认、直连 `www.cdkapi.com`。

## 八、待你确认

- **A.** 上面 1～6 项默认值是否接受？
- **B.** （已完成）实测结果：成功为 HTTP 200 + `code:0`；业务错误为 `{code,message}` 且 HTTP 同为 400；网关错误为 `{error:{message,type}}`，HTTP 401/403 等。
- **C.** 通过后按 01 数据层 → 02 侧栏与总览 → 03 在线调试 的顺序执行，每阶段停下等你验收。
