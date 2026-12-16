---
title: "Get an API key and Base URL"
summary: "Create a token and send your first request."
sort: 0
---

# Get an API key and Base URL

1. Sign in to the console, open the Tokens page, create a token and copy the key that starts with `sk-`.
2. When creating a token you can restrict its models and its business scope (AI, Data or all).
3. The Base URL is your site domain, written as `https://www.cdkapi.com` below.

## First request

```bash
curl https://www.cdkapi.com/v1/chat/completions \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MODEL_NAME",
    "messages": [{"role": "user", "content": "Hello"}]
  }'
```

Replace `MODEL_NAME` with a name from the model list, see [Models](/en/ai-api/models).

::: warning
A key is equivalent to your balance. Never put it in front-end code or a public repository.
:::
