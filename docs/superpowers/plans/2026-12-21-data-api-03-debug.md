# 数据 API 文档：第 3 阶段 在线调试

> 高风险点是 key 处理，该部分给完整约束；UI 代码开工时再写。

## 组件

`.vitepress/theme/components/DataApiDebug.vue`，在 `theme/index.ts` 注册为全局组件。

Props：`{ method:'GET'|'POST', path:string, params: Param[], price:number }`，`Param` 同 `paramRows` 返回。

## 行为

1. 折叠面板"在线调试"，默认收起。
2. 输入框：`sk-…` key（`type=password`、`autocomplete=off`）；按参数表生成表单，必填项标星，枚举用下拉。
3. 发送：`fetch('https://www.cdkapi.com' + path, {method, headers:{Authorization:'Bearer '+key}})`；GET 参数拼 query，POST 按接口的请求体类型编码：默认 `application/x-www-form-urlencoded`（实测 JSON 会被 400 拒绝），仅 `1688/convert-image/v1` 用 JSON。结果区同时识别两种错误格式：网关 `{error:{message}}` 和业务 `{code,message}`。
4. 结果：状态码、耗时、格式化 JSON、"复制 curl"（key 用 `$CDKAPI_KEY` 占位，不把真实 key 写进复制内容）。
5. 提示："本次调用约 $x"；"请使用带「数据」范围的 key，勿在公共设备输入"。不做二次确认（你已决定）。

## key 处理约束（必须满足）

- 只放组件内 `ref`，不写 `localStorage` / `sessionStorage` / cookie / URL / 日志。
- 页面切换（路由变化）时清空。
- 不在 `console` 输出请求头。
- 请求只发往 `www.cdkapi.com`，写死域名，不允许由页面内容改变目标。
- 响应渲染用文本节点，不用 `v-html`。

## 验收

1. 真实调用一个便宜接口，显示状态码、耗时、JSON。
2. 调用后检查 `localStorage`、`sessionStorage`、cookie 均无 key。
3. 错误路径：无 key、key 无数据范围、余额不足，页面分别给出可读提示（HTTP 401/403 与业务码都要覆盖）。
4. 验证 `doc.cdkapi.com` 的 CSP / Cloudflare 规则不拦截跨域请求（部署后在线测）。
5. 手机宽度下表单不溢出。
