---
title: "Python, Node.js and cURL"
summary: "Connect with the official OpenAI SDKs."
sort: 0
---

# Python, Node.js and cURL

Use the official OpenAI SDKs and change only the `base_url` and the key. The SDK `base_url` must include `/v1`.

## Python

```python
from openai import OpenAI

client = OpenAI(base_url="https://YOUR_DOMAIN/v1", api_key="sk-YOUR_KEY")
resp = client.chat.completions.create(
    model="MODEL_NAME",
    messages=[{"role": "user", "content": "Hello"}],
)
print(resp.choices[0].message.content)
```

## Node.js

```javascript
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://YOUR_DOMAIN/v1", apiKey: "sk-YOUR_KEY" });
const resp = await client.chat.completions.create({
  model: "MODEL_NAME",
  messages: [{ role: "user", content: "Hello" }],
});
console.log(resp.choices[0].message.content);
```

## cURL

See [OpenAI-compatible API](/en/ai-api/openai).
