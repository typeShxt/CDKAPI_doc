---
title: "获取 API Key 与 Base URL"
summary: "创建令牌并发起第一个请求。"
sort: 0
---

# 获取 API Key 与 Base URL

1. 登录控制台，进入「令牌」页面，创建一个令牌，复制以 `sk-` 开头的密钥。
2. 创建令牌时可以限制可用模型和业务范围（AI、数据或全部）。
3. Base URL 是你的站点域名，下文用 `https://www.cdkapi.com` 表示。

## 第一个请求

```bash
curl https://www.cdkapi.com/v1/chat/completions \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MODEL_NAME",
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

`MODEL_NAME` 请换成模型列表中的名称，见[模型列表](/zh/ai-api/models)。

::: warning
密钥等同于账户余额，不要写进前端代码或公开仓库。
:::
