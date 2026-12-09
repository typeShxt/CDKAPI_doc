---
title: "Python、Node.js 与 cURL"
summary: "用官方 OpenAI SDK 接入。"
sort: 0
---

# Python、Node.js 与 cURL

使用 OpenAI 官方 SDK，只需要改 `base_url` 和密钥。注意 SDK 的 `base_url` 需要带 `/v1`。

## Python

```python
from openai import OpenAI

client = OpenAI(base_url="https://YOUR_DOMAIN/v1", api_key="sk-YOUR_KEY")
resp = client.chat.completions.create(
    model="MODEL_NAME",
    messages=[{"role": "user", "content": "你好"}],
)
print(resp.choices[0].message.content)
```

## Node.js

```javascript
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://YOUR_DOMAIN/v1", apiKey: "sk-YOUR_KEY" });
const resp = await client.chat.completions.create({
  model: "MODEL_NAME",
  messages: [{ role: "user", content: "你好" }],
});
console.log(resp.choices[0].message.content);
```

## cURL

见[OpenAI 兼容接口](/zh/ai-api/openai)。
