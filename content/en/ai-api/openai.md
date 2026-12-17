---
title: "OpenAI-compatible API"
seoTitle: "OpenAI-compatible API via CDKAPI: GPT Setup Guide"
summary: "Call GPT and other models through CDKAPI's OpenAI-compatible API: base URL, auth, Chat Completions and Responses examples, streaming and error fixes."
keywords: "gpt api proxy, openai compatible api, chat completions, responses api"
icon: braces
sort: 0
---

# OpenAI-compatible API

CDKAPI exposes an OpenAI-compatible API with the same paths and request bodies as OpenAI. If you already use the OpenAI SDK or another compatible client, change only the base URL and key.

Just want Codex? See [Codex setup](/en/cli/codex) instead of writing requests by hand.

## URL and authentication

| Item | Value |
| --- | --- |
| Base URL | `https://www.cdkapi.com/v1` |
| Auth | `Authorization: Bearer sk-YOUR_KEY` |

Use an API key created in the CDKAPI console, not an OpenAI key. See [API key management](/en/guides/api-keys).

The OpenAI-format base URL **includes `/v1`**, unlike the Claude and Gemini formats.

## Registered routes

| Path | Method | Description |
| --- | --- | --- |
| `/v1/chat/completions` | POST | Chat completions |
| `/v1/completions` | POST | Text completions |
| `/v1/responses` | POST | Responses API |
| `/v1/responses/compact` | POST | Responses compaction |
| `/v1/embeddings` | POST | Embeddings |
| `/v1/moderations` | POST | Moderation |
| `/v1/audio/transcriptions` | POST | Speech to text |
| `/v1/audio/translations` | POST | Speech translation |
| `/v1/audio/speech` | POST | Text to speech |
| `/v1/rerank` | POST | Rerank |
| `/v1/models` | GET | Model list |

File and fine-tuning routes are registered but return "not implemented". Whether a route succeeds also depends on the channel behind the selected model.

## Chat Completions request

Replace `MODEL_NAME` with a model available to your group:

```bash
curl https://www.cdkapi.com/v1/chat/completions \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "MODEL_NAME", "messages": [{"role": "user", "content": "Hello"}]}'
```

The response is standard Chat Completions JSON:

```json
{
  "id": "chatcmpl-...",
  "object": "chat.completion",
  "choices": [{"index": 0, "message": {"role": "assistant", "content": "..."}, "finish_reason": "stop"}],
  "usage": {"prompt_tokens": 9, "completion_tokens": 12, "total_tokens": 21}
}
```

## Responses request

Prefer the Responses format for GPT models; Codex uses it too. The group page lists the formats each model supports, see [Models and groups](/en/guides/models).

```bash
curl https://www.cdkapi.com/v1/responses \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "MODEL_NAME", "input": "Hello"}'
```

## Streaming

Add `"stream": true`. The response is `text/event-stream` and ends with `data: [DONE]`.

## Common errors

| Symptom | Check first |
| --- | --- |
| 401 / auth failure | Key copied in full and still enabled; header is `Authorization: Bearer` |
| 404 / duplicated path | `/v1/v1/...` means both the base URL and the path include `/v1` |
| Model unavailable | Model name matches the model list; model inside the key's group; format matches |
| Connection timeout | Network and proxy rules, see [Endpoints](/en/guides/endpoints) |

For Codex errors see the [Codex FAQ](/en/faq/codex).

## Related

- [Python, Node.js and cURL](/en/sdk/python-node-curl)
- [Codex setup](/en/cli/codex)
- [Claude API](/en/ai-api/claude)
- [Gemini API](/en/ai-api/gemini)
