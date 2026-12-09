---
title: "Claude API"
summary: "Anthropic Messages format."
sort: 1
---

# Claude API

Route: `POST /v1/messages`. Authenticate with the `x-api-key` header (send `anthropic-version` too); `Authorization: Bearer` also works.

```bash
curl https://YOUR_DOMAIN/v1/messages \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MODEL_NAME",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello"}]
  }'
```

When both `x-api-key` and `anthropic-version` are present, `GET /v1/models` returns the Claude-format model list.

`/v1/messages/count_tokens` is not available.
