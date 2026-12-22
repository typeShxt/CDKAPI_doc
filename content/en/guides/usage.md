---
title: "Usage & Troubleshooting"
seoTitle: "Usage & Troubleshooting: Logs, Balance and Errors | CDKAPI"
summary: "Find the tokens and real cost of a request, query balance and key quota via the API, and troubleshoot failures by balance, key, group and protocol."
keywords: "usage logs, api errors, 402 error, 401 error, token usage"
icon: chart-no-axes-combined
sort: 8
---

# Usage and troubleshooting

Have the approximate request time, model and key name ready. After a reply arrives or when an error occurs, open [Consumption details](https://cdkapi.com/usage-logs/common) to check.

## Find a request

1. Click the date button and set the start and end time, or pick Today, 7 days, This week, 30 days or This month, then click Confirm.
2. Click Expand, enter the key's name in Token Name (you can also filter by Model Name or Group), then click Search.
3. Browse the table to find the record for the target time and model.
4. Click Details on that row to check the request ID, token, group, response time, token breakdown and billing details.

**Success check:** you locate the matching request and verify its model and cost. If it is missing, broaden the date range, clear the filters and click Reset.

### Read the table

The tabs at the top, All Consumption, Model, Data APIs and Other Logs, switch the log type. For model calls, use Model or All Consumption.

| Column | What to verify |
| --- | --- |
| Time, Token / Group, Model | Whether this is your request, and which key and group it actually used. |
| Input, Output, Cache | Token usage; cache reads and writes are shown separately in the Cache column. |
| First token / Duration, Throughput | Time to first token, total request duration and output speed. |
| Cost | Actual charge for this request. Click Details on the row to see the billing mode, rates, group multiplier and total. |

Non-success status codes may appear beside model information. Interpret them together with the error text returned by the client.

## Query balance and quota through the API

Send a `GET` request with an existing API key. Replace `sk-user-example` with your complete key. `Authorization` must use the `Bearer` prefix.

```bash
curl "https://www.cdkapi.com/api/usage/token/" \
  -H "Authorization: Bearer sk-user-example" \
  -H "Accept: application/json"
```

| Response field | Meaning |
| --- | --- |
| `data.user_quota.total_available` | Account available balance in quota units; divide by `500000` for CNY (￥) |
| `data.user_quota.total_used` | Account total used quota; divide by `500000` for CNY (￥) |
| `data.total_used` | This key's total used quota; divide by `500000` for CNY (￥) |
| `data.total_granted` / `data.total_available` | This key's total and remaining quota; for an unlimited key the remaining value can be negative, so use `unlimited_quota` instead |
| `data.unlimited_quota` | `true` means this key has no quota ceiling and is limited only by the account balance |
| `data.name` | Name of the current key |

The endpoint returns a balance and quota snapshot. Individual request models, tokens and charges are still found in the usage details above. Account balance is not the key's remaining quota; for an unlimited key `total_available` is not meaningful, so judge availability by the account balance.

### Client balance-query script

Clients supporting the `request` / `extractor` format can use this script. Replace the sample key. `remaining` shows the account available balance; for an unlimited key, `extra` shows the account's used quota.

```
({
  request: {
    url: "https://www.cdkapi.com/api/usage/token/",
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: "Bearer sk-user-example",
      "Content-Type": "application/json",
    },
  },
  extractor: function (response) {
    const yuan = (q) => (q / 500000).toFixed(2);
    return {
      remaining: yuan(response.data.user_quota.total_available),
      unit: "CNY",
      extra: response.data.unlimited_quota
        ? `Account used ￥${yuan(response.data.user_quota.total_used)}`
        : `Key used ￥${yuan(response.data.total_used)}`,
    };
  },
});
```

`remaining` shows the account available balance. For `401`, check that the key is complete and that the `Bearer` prefix is present.

## Why the cost differs from expectations

Input, output, cache, the model's billing mode and group rules can all affect cost. Long conversations carry historical context; the number of characters you type this time does not determine the token count. See [Pricing](/en/guides/pricing) for the rules.

Distinguish one request log, the total for the selected date range and account balance: they cover different scopes. For repeated charges, check whether the client retried or sent multiple requests concurrently.

## Troubleshoot in order

| Symptom | Check first | Next step |
| --- | --- | --- |
| 402 / Insufficient account balance | Available balance in [Wallet](/en/guides/wallet) | Top up and retry; see [Wallet and balance](/en/guides/wallet). |
| 402 / Account debt limit exceeded | Whether the balance is already negative | After a recharge, the debt is offset first; retry once the balance is positive. |
| Key quota exhausted | Used quota and ceiling in [API Keys](/en/guides/api-keys) | Adjust the ceiling if appropriate, keeping enough account balance. |
| 401 / Invalid API Key | Incomplete copying, extra spaces, disabled or deleted key | Update the client credentials and send one short test request. |
| Missing model or unsupported protocol | Model identifier, key group, client protocol | Match them again using [Models and groups](/en/guides/models). |
| 429 / Too many requests | Whether concurrency is too high or the client retries repeatedly | Reduce concurrency and wait as instructed; contact support if it persists. |
| Timeout, connection failure or 5xx | Network, API address and Service Status | Check address and path against the client guide and record the time; do not retry endlessly. |
| Reply received but no log yet | Time range, key filter and page refresh | Check again later; if still missing, provide the request time for support to verify. |

The returned message is authoritative for the error cause; the same status code can have different causes.

## What to prepare before contacting support

Include:

- When the issue occurred and the timezone, plus the client and version you used.
- Model name, group name, a redacted key identifier or key name.
- Reproduction steps, the complete error text, and any request identifier already shown on the page or in the error response.
- Balance, key status, endpoint and service status checks you have already done, plus redacted screenshots.

Do not submit full API keys, passwords, verification codes, card details or private conversations. For payment issues also provide the order number and a redacted receipt; see [Wallet and balance](/en/guides/wallet).

## Next step

After fixing configuration, send one short request to confirm a normal reply and log entry before resuming regular use. For tool-specific issues continue to the [FAQ](/en/faq/general).

- [Contact support and service status](/en/guides/support)
