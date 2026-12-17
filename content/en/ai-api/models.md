---
title: "Models"
seoTitle: "List Available Models in Three API Formats | CDKAPI"
summary: "Query which models your CDKAPI key can call, in OpenAI, Claude and Gemini formats, and learn where the model name goes in each request."
keywords: "model list, list models api, cdkapi models"
icon: list
sort: 3
---

# Models

The models you can call depend on the group bound to your key. Query the list before writing code and paste model names exactly as returned; that avoids most "model not found" errors.

## Query in each format

**OpenAI format**:

```bash
curl https://www.cdkapi.com/v1/models -H "Authorization: Bearer sk-YOUR_KEY"
```

**Claude format**: with both `x-api-key` and `anthropic-version`, the list comes back in Claude format.

```bash
curl https://www.cdkapi.com/v1/models \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01"
```

**Gemini format**:

```bash
curl "https://www.cdkapi.com/v1beta/models" -H "x-goog-api-key: sk-YOUR_KEY"
```

## Where the model name goes

| Format | Model name location |
| --- | --- |
| OpenAI (Chat Completions, Responses) | `model` field in the body |
| Claude (Messages) | `model` field in the body |
| Gemini (generateContent) | URL path: `/v1beta/models/{model}:generateContent` |

## Pricing and groups

Prices are on the Model Pricing page of the console. Groups, multipliers and formats are explained in [Models and groups](/en/guides/models); billing in [Pricing](/en/guides/pricing).

## Related

- [OpenAI-compatible API](/en/ai-api/openai)
- [Claude API](/en/ai-api/claude)
- [Gemini API](/en/ai-api/gemini)
