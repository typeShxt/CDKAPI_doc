---
title: "Gemini API"
seoTitle: "Gemini API via CDKAPI: generateContent Setup Guide"
summary: "Call Gemini models through CDKAPI's Gemini-compatible endpoint: base URL, authentication, cURL example and common error fixes."
keywords: "gemini api proxy, gemini api, gemini generateContent, gemini api tutorial"
icon: braces
sort: 2
---

# Gemini API

CDKAPI exposes the Gemini native format, with the same paths and request bodies as Google's `generateContent`. Existing Gemini code usually needs only a new base URL and key.

Just want Gemini in your terminal? See [Gemini CLI setup](/en/cli/gemini-cli) instead of writing requests by hand.

## URL and authentication

| Item | Value |
| --- | --- |
| API root | `https://www.cdkapi.com` |
| Route | `POST /v1beta/models/{model}:{action}` |
| Common actions | `generateContent` (single response), `streamGenerateContent` (streaming) |
| Auth | `x-goog-api-key: sk-YOUR_KEY` header, or the `key` query parameter |

Use an API key created in the CDKAPI console, not a Google AI Studio key. See [API key management](/en/guides/api-keys).

Prefer the header. A key in the query string ends up in the full URL, where logs, proxies and screenshots can leak it.

## First request

Replace `MODEL_NAME` with a Gemini model available to your group, and `sk-YOUR_KEY` with your key:

```bash
curl "https://www.cdkapi.com/v1beta/models/MODEL_NAME:generateContent" \
  -H "x-goog-api-key: sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"contents": [{"parts": [{"text": "Hello"}]}]}'
```

The model name goes in the URL path, not the body. This is the easiest place to mix up Gemini and OpenAI formats.

## List available models

```bash
curl "https://www.cdkapi.com/v1beta/models" -H "x-goog-api-key: sk-YOUR_KEY"
```

Returns the Gemini-format model list. Which models you can call depends on the group bound to the key; see [Models](/en/ai-api/models) and [Models and groups](/en/guides/models).

## Current limits

- `:countTokens` is not available and will fail. For usage figures, rely on the [usage log](/en/guides/usage).
- Whether a given action works also depends on the channel behind the selected model.

## Common errors

| Symptom | Check first |
| --- | --- |
| 401 / auth failure | Key copied in full and still enabled; header name is `x-goog-api-key` |
| 404 / wrong path | A stray `/v1`. Gemini uses `/v1beta/models/...` on the bare root |
| Model not found | Model name in the URL path; model inside the key's group |
| Connection timeout | Network and proxy rules, see [Endpoints](/en/guides/endpoints) |

More in the [Gemini CLI FAQ](/en/faq/gemini-cli).

## Related

- [Gemini CLI setup](/en/cli/gemini-cli)
- [Claude API](/en/ai-api/claude)
- [OpenAI-compatible API](/en/ai-api/openai)
- [Endpoints](/en/guides/endpoints)
