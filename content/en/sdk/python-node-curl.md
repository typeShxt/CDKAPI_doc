---
title: "Python, Node.js and cURL"
seoTitle: "Python and Node.js SDK Examples for CDKAPI"
summary: "Connect to CDKAPI with the official OpenAI Python and Node.js SDKs: change only the base URL and key, with environment variables, streaming and error fixes."
keywords: "openai sdk, python openai, nodejs openai, curl api"
icon: package
sort: 0
---

# Python, Node.js and cURL

Use the official OpenAI SDKs and change only the base URL and the key; the rest of your code stays the same. The SDK base URL must include `/v1`.

## Before you start

1. Create an API key in the console, see [API key management](/en/guides/api-keys).
2. Look up an available model name, see [Models](/en/ai-api/models).
3. Install the SDK:

```bash
pip install openai        # Python
npm install openai        # Node.js
```

## Keep the key in environment variables

Do not hard-code the key or commit it. The OpenAI SDKs read these two variables automatically:

```bash
export OPENAI_BASE_URL="https://www.cdkapi.com/v1"
export OPENAI_API_KEY="sk-YOUR_KEY"
```

Windows PowerShell:

```powershell
$env:OPENAI_BASE_URL="https://www.cdkapi.com/v1"
$env:OPENAI_API_KEY="sk-YOUR_KEY"
```

With these set, you can drop the `base_url` and `api_key` arguments below.

## Python

```python
from openai import OpenAI

client = OpenAI(base_url="https://www.cdkapi.com/v1", api_key="sk-YOUR_KEY")
resp = client.chat.completions.create(
    model="MODEL_NAME",
    messages=[{"role": "user", "content": "Hello"}],
)
print(resp.choices[0].message.content)
```

Streaming:

```python
stream = client.chat.completions.create(
    model="MODEL_NAME",
    messages=[{"role": "user", "content": "Hello"}],
    stream=True,
)
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

## Node.js

```javascript
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://www.cdkapi.com/v1", apiKey: "sk-YOUR_KEY" });
const resp = await client.chat.completions.create({
  model: "MODEL_NAME",
  messages: [{ role: "user", content: "Hello" }],
});
console.log(resp.choices[0].message.content);
```

Streaming:

```javascript
const stream = await client.chat.completions.create({
  model: "MODEL_NAME",
  messages: [{ role: "user", content: "Hello" }],
  stream: true,
});
for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
}
```

## cURL

See [OpenAI-compatible API](/en/ai-api/openai).

## Common errors

| Symptom | Check first |
| --- | --- |
| 401 / auth failure | Key complete; environment variables active in this terminal |
| 404 / `/v1/v1/...` | The base URL already has `/v1`; do not add it to the path again |
| Model not found | Model name taken from [Models](/en/ai-api/models); model inside the key's group |
| Connection timeout | Network and proxy rules, see [Endpoints](/en/guides/endpoints) |

## Related

- [OpenAI-compatible API](/en/ai-api/openai)
- [Claude API](/en/ai-api/claude)
- [Gemini API](/en/ai-api/gemini)
