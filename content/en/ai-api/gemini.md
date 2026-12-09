---
title: "Gemini API"
summary: "Gemini generateContent format."
sort: 2
---

# Gemini API

Route: `POST /v1beta/models/{model}:{action}`, for example `generateContent` or `streamGenerateContent`. Authenticate with the `x-goog-api-key` header or the `key` query parameter.

```bash
curl "https://YOUR_DOMAIN/v1beta/models/MODEL_NAME:generateContent" \
  -H "x-goog-api-key: sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"contents": [{"parts": [{"text": "Hello"}]}]}'
```

`GET /v1beta/models` returns the Gemini-format model list. `:countTokens` is not available.
