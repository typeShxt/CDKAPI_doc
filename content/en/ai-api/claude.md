---
title: "Claude API"
seoTitle: "Claude API via CDKAPI: Messages Endpoint Guide"
summary: "Call Claude models through CDKAPI's Anthropic Messages endpoint: base URL, auth headers, cURL example, model list and error fixes."
keywords: "claude api proxy, claude api, claude messages api, claude api tutorial"
icon: braces
sort: 1
---

# Claude API

CDKAPI exposes the Anthropic Messages format, with the same request body as Anthropic's `/v1/messages`. Existing Claude code usually needs only a new base URL and key.

Just want Claude in your terminal? See [Claude Code setup](/en/cli/claude-code) instead of writing requests by hand.

## URL and authentication

| Item | Value |
| --- | --- |
| API root | `https://www.cdkapi.com` |
| Route | `POST /v1/messages` |
| Auth | `x-api-key: sk-YOUR_KEY` plus `anthropic-version`, or `Authorization: Bearer sk-YOUR_KEY` |

Use an API key created in the CDKAPI console, not an Anthropic key. See [API key management](/en/guides/api-keys).

## First request

Replace `MODEL_NAME` with a model available to your group, and `sk-YOUR_KEY` with your key:

```bash
curl https://www.cdkapi.com/v1/messages \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MODEL_NAME",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello"}]
  }'
```

Messages requires `max_tokens`, unlike OpenAI's Chat Completions.

## List available models

With both `x-api-key` and `anthropic-version`, `GET /v1/models` returns the Claude-format list:

```bash
curl https://www.cdkapi.com/v1/models \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01"
```

Which models you can call depends on the key's group; see [Models](/en/ai-api/models) and [Models and groups](/en/guides/models).

## Current limits

- `/v1/messages/count_tokens` is not available and will fail. For usage figures, rely on the [usage log](/en/guides/usage).
- Whether a request succeeds also depends on the channel behind the selected model.

## Common errors

| Symptom | Check first |
| --- | --- |
| 401 / auth failure | Key copied in full and still enabled; header is `x-api-key` or `Authorization: Bearer` |
| 404 / duplicated path | Full URL is `https://www.cdkapi.com/v1/messages`. When a client asks for the root, do not append `/v1` yourself |
| Model unavailable | Model name matches the model list; model inside the key's group |
| Connection timeout | Network and proxy rules, see [Endpoints](/en/guides/endpoints) |

For Claude Code errors see the [Claude Code FAQ](/en/faq/claude-code).

## Related

- [Claude Code setup](/en/cli/claude-code)
- [OpenAI-compatible API](/en/ai-api/openai)
- [Gemini API](/en/ai-api/gemini)
- [Endpoints](/en/guides/endpoints)
