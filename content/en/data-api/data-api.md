---
title: "Data API"
summary: "Call platform data endpoints under /data/v1/: GET and POST examples, key scope rules, billing and error codes."
seoTitle: "Data API: Call Platform Data Endpoints under /data/v1/ | CDKAPI"
keywords: "data api, cdkapi data, data endpoints"
sort: 0
---

# Data API

The Data API puts platform data endpoints under `/data/v1/` and uses the same API key and balance.

## Calling

```bash
# GET: parameters in the query string
curl "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION?param=value" \
  -H "Authorization: Bearer sk-YOUR_KEY"

# POST: parameters in a JSON body
curl -X POST "https://www.cdkapi.com/data/v1/PLATFORM/ENDPOINT/VERSION" \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/item"}'
```

Available paths, methods, parameters and per-call prices are listed on the Data Endpoints page of the console.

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
