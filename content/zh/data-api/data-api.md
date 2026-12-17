---
title: "数据 API"
summary: "通过 /data/v1/ 调用平台数据接口：GET 与 POST 示例、业务范围与权限规则、计费方式和常见错误码。"
seoTitle: "数据 API：/data/v1/ 数据接口 | CDKAPI"
keywords: "数据 api，data api，cdkapi 数据接口"
sort: 0
---

# 数据 API

数据 API 把各平台的数据接口统一在 `/data/v1/` 下，使用同一把密钥和余额。

## 调用方式

```bash
# GET：参数写在查询串里
curl "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION?param=value" \
  -H "Authorization: Bearer sk-YOUR_KEY"

# POST：参数写在 JSON 请求体里
curl -X POST "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION" \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/item"}'
```

可用的路径、请求方法、参数和单次价格，见控制台的数据接口页面。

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
