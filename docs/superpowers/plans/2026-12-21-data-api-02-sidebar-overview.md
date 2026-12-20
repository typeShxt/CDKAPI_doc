# 数据 API 文档：第 2 阶段 侧栏与总览

> 只写接口与验收；具体代码到开工时按当时的 `generate.mjs` 补。

## 侧栏三层

- 数据结构：`{text:'数据 API', collapsed:false, items:[总览, {text:平台名, collapsed:true, items:[接口…]}…]}`。VitePress 原生支持 `items` 嵌套，只需改 `generate.mjs` 生成处，其他分类不动。
- 平台排序：沿用控制台分组（电商 / 社交与内容 / 视频 / 其他）的顺序，在 `platformNames.json` 里加 `group` 与 `sort`，不依赖接口返回顺序。
- 当前页所在平台自动展开（VitePress 默认行为，验收时确认）。

## 总览页（手写，中英）

沿用 `content/{zh,en}/data-api/data-api.md`，补充：鉴权 Bearer、计费（成功才计费、失败退款）、超时建议 120 秒、业务码表（0 成功；100/101/600 鉴权类；202/400 参数类；302/303/601/602 额度频率类；301 可重试；500/503）、平台总表（链接到各平台页）。不写 SDK、MCP、第三方推荐。

## 验收

1. 侧栏出现三层，点击任一接口页高亮正确。
2. 总览页平台表链接无 404（用 `链接核对清单.md` 的方法抽查 + 构建期死链检查）。
3. `seo:audit` 通过，每页 title/description 唯一。
4. 先决条件：确认 `generate.mjs` 的 `nav.json`/搜索索引对 626 个新页面是否需要排除或限制。
