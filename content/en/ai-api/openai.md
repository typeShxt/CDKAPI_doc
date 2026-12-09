---
title: "OpenAI-compatible API"
summary: "Chat Completions, Responses, Embeddings and more."
sort: 0
---

# OpenAI-compatible API

Authentication: `Authorization: Bearer sk-YOUR_KEY`.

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
| `/v1/models` | GET | List models |

File and fine-tune routes are registered but answer "not implemented". Whether a route succeeds also depends on whether the channel behind your chosen model supports it.

## Request example

```bash
curl https://YOUR_DOMAIN/v1/chat/completions \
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

## Streaming

Add `"stream": true` to the request. The response is `text/event-stream` and ends with `data: [DONE]`.
