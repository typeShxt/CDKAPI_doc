---
title: "数据 API"
summary: "CDKAPI 数据 API：用一个 Key 调用 Instagram、TikTok、亚马逊、YouTube 等 33 个平台的数据接口，含调用示例、计费规则和业务返回码。"
seoTitle: "社交媒体数据 API：多平台接口 | CDKAPI"
keywords: "数据 api，社交媒体数据 api，scraping api，数据抓取 api，instagram api，tiktok api，amazon scraping api"
sort: 0
---

# 数据 API

数据 API 把各平台的数据接口统一在 `/data/v1/` 下，使用同一把密钥和余额。

## 调用方式

```bash
# GET：参数写在查询串里
curl "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION?param=value" \
  -H "Authorization: Bearer sk-YOUR_KEY"

# POST：参数通常用表单编码（application/x-www-form-urlencoded）
curl -X POST "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION" \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  --data-urlencode "objectId=YOUR_VALUE"
```

POST 接口的请求体编码以接口页的示例为准：绝大多数用表单，个别接口（如 `1688/convert-image/v1`）用 JSON。用错编码会返回 `400 Unsupported media type`。

## 平台与接口

每个接口的请求地址、参数、响应字段、单次价格和调用示例，见下面各平台页。

@@data-api-platforms@@

## 规则

- 密钥的业务范围必须包含「数据」，否则返回 403。密钥还可以限制可访问的平台。
- 请求方法必须与接口定义一致，否则返回 404。
- 不要传 `token` 查询参数，网关会丢弃它，上游密钥只在服务端使用。
- 每次请求按接口价格从钱包余额预扣；上游返回业务成功才扣费，其余情况退款。
- 数据 API 暂不提供短链接服务。

## 错误响应

```json
{"code": 404, "message": "endpoint not found"}
```

| 状态码 | 说明 |
| --- | --- |
| 403 | 密钥不允许访问该业务或平台 |
| 404 | 接口不存在、未启用或方法不匹配 |
| 413 | 请求体过大 |
| 503 | 服务暂不可用 |

## 业务返回码

接口调用成功时 HTTP 状态码为 200，业务结果以响应里的 `code` 为准。`code` 为 0 才按接口价格计费，其余返回码都不计费。

```json
{"code": 400, "message": "param [id] can not be empty"}
```

| 分类 | `code` | 说明 |
| --- | --- | --- |
| 成功 | 0 | 调用成功，按接口价格计费 |
| 认证与权限 | 100 | 令牌无效或已失效 |
| 认证与权限 | 101 | 白名单校验失败 |
| 认证与权限 | 600 | 接口权限不足 |
| 请求与版本 | 202 | 当前接口版本不支持该参数值 |
| 请求与版本 | 300 | 接口不存在或已失效 |
| 请求与版本 | 400 | 请求参数错误 |
| 请求与版本 | 404 | 请求地址或资源不存在 |
| 限流与费用 | 302 | 请求频率超限 |
| 限流与费用 | 303 | 已达当日调用上限 |
| 限流与费用 | 601 | 账户余额不足 |
| 限流与费用 | 602 | 当前密钥已达消费上限 |
| 采集与服务 | 301 | 本次采集失败，可立即重试；长时间反复出现请联系客服 |
| 采集与服务 | 500 | 服务器内部错误 |
| 采集与服务 | 503 | 服务暂不可用 |

建议把请求超时时间设为 120 秒。平台没有统一的频率限制，部分接口有单独的限流规则，以接口页说明为准。
