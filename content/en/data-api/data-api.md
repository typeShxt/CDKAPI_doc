---
title: "Data API"
summary: "CDKAPI Data API: one key for data endpoints on Instagram, TikTok, Amazon, YouTube and 33 platforms in total, with examples, billing rules and business codes."
seoTitle: "Social Media Data API for Instagram, TikTok and More | CDKAPI"
keywords: "data api, social media data api, scraping api, data scraping api, instagram api, tiktok api, amazon scraping api"
sort: 0
---

# Data API

The Data API puts platform data endpoints under `/data/v1/` and uses the same API key and balance.

## Calling

```bash
# GET: parameters in the query string
curl "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION?param=value" \
  -H "Authorization: Bearer sk-YOUR_KEY"

# POST: parameters are usually form-encoded (application/x-www-form-urlencoded)
curl -X POST "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION" \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  --data-urlencode "objectId=YOUR_VALUE"
```

The body encoding of each POST endpoint follows the example on its page: almost all use form encoding, a few (such as `1688/convert-image/v1`) use JSON. The wrong encoding returns `400 Unsupported media type`.

## Platforms and endpoints

Each endpoint page lists the request URL, parameters, response fields, price per call and examples. Pick a platform below.

@@data-api-platforms@@

## Rules

- The key business scope must include Data, otherwise the call returns 403. A key can also be limited to certain platforms.
- The request method must match the endpoint definition, otherwise the call returns 404.
- Do not send a `token` query parameter. The gateway drops it; the upstream key is only used on the server.
- Each request is pre-charged from the wallet at the endpoint price; you are charged only when the upstream reports business success, otherwise the charge is refunded.
- The Data API does not offer a short-link service.

## Error response

```json
{"code": 404, "message": "endpoint not found"}
```

| Status | Meaning |
| --- | --- |
| 403 | The key may not use this business or platform |
| 404 | Endpoint missing, disabled or method mismatch |
| 413 | Request body too large |
| 503 | Service temporarily unavailable |

## Business codes

A successful call returns HTTP 200; the business result is the `code` in the response body. Only `code` 0 is billed at the endpoint price. Every other code is free.

```json
{"code": 400, "message": "param [id] can not be empty"}
```

| Group | `code` | Meaning |
| --- | --- | --- |
| Success | 0 | Call succeeded and is billed at the endpoint price |
| Auth and permissions | 100 | Key invalid or expired |
| Auth and permissions | 101 | Whitelist check failed |
| Auth and permissions | 600 | Insufficient endpoint permission |
| Request and version | 202 | This endpoint version does not support the parameter value |
| Request and version | 300 | Endpoint does not exist or was retired |
| Request and version | 400 | Invalid request parameters |
| Request and version | 404 | Request path or resource not found |
| Limits and balance | 302 | Rate limit exceeded |
| Limits and balance | 303 | Daily call limit reached |
| Limits and balance | 601 | Insufficient account balance |
| Limits and balance | 602 | The key has reached its spending limit |
| Collection and service | 301 | Collection failed; retry right away, and contact support if it keeps happening |
| Collection and service | 500 | Internal server error |
| Collection and service | 503 | Service temporarily unavailable |

Set the request timeout to 120 seconds. There is no platform-wide rate limit; some endpoints have their own limits, described on the endpoint page.
