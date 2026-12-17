---
title: "Usage & Troubleshooting"
seoTitle: "Usage & Troubleshooting: Logs, Balance and Errors | CDKAPI"
summary: "Find the tokens and real cost of a request, query balance and key quota via the API, and troubleshoot failures by balance, key, group and protocol."
keywords: "usage logs, api errors, 402 error, 401 error, token usage"
icon: chart-no-axes-combined
sort: 8
---

# Usage and troubleshooting

Have the approximate request time, model and key name ready. After a reply arrives or when an error occurs, open the [Analytics logs page](https://cdkapi.com/usage-logs/common) to check.

## Find a request

1. In Analytics, choose a date range covering the request time.
2. Select the relevant key in the API Key filter.
3. Adjust the page size and browse pages to find the record for the target time and model.
4. Check the model, time, status, token usage and cost; review the cost and usage details provided on the page.

![Analytics date range, Logs tab, key filter and column headings](/img/guides/usage-filters.jpg)

**Success check:** you locate the matching request and verify its model and cost. If it is missing, broaden the date range, clear the key filter and refresh.

### Set dates and read the table

Click the date button at the top right and select Start date and End date separately so the range covers the request time. When a record is missing, broaden the range first, then check the key filter.

| Column | What to verify |
| --- | --- |
| Time, key / group, model | Whether this is your request, and which key and group it actually used. |
| Input / output, cache | Token usage; cache writes and reads are shown separately. |
| Duration / speed | Request duration, time to first token and output speed (when the page has data). |
| Cost | Actual charge for this request. Click the amount to expand the calculation and inspect rates, usage and multipliers. |

Non-success status codes may appear beside model information. Interpret them together with the error text returned by the client.

## Query balance and quota through the API

Send a `GET` request with an existing API key. Replace `sk-user-example` with your complete key. `Authorization` accepts the key directly or `Bearer sk-user-example`.

```bash
curl "https://www.cdkapi.com/api/v1/user/subscription-info" \
  -H "Authorization: sk-user-example" \
  -H "Accept: application/json"
```

| Response field | Meaning |
| --- | --- |
| `normal_balance.amount_dollar` | Account normal balance in USD |
| `api_key_quota.quota_used_dollar` | This key's used quota in USD |
| `api_key_quota.remaining_dollar` | This key's remaining quota in USD; for an unlimited key, availability cannot be judged from this field alone |
| `subscription_window.five_hour` / `weekly` | 5-hour / weekly subscription `used`, `limit` and `remaining`; divide by `1000000` for USD |
| `reset_at` | Window reset time as a Unix timestamp in seconds; may be `null` |

The endpoint returns a balance and quota snapshot. Individual request models, tokens and charges are still found in the usage logs above. Account normal balance is not the key's remaining quota; `quota_limit_units: -1` means the key has no quota ceiling.

### Client balance-query script

Clients supporting the `request` / `extractor` format can use this script. Replace the sample key. `extra` shows subscription usage as “used / limit”, or a message when no subscription quota is active.

```
({
  request: {
    url: "https://www.cdkapi.com/api/v1/user/subscription-info",
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: "sk-user-example",
      "Content-Type": "application/json",
    },
  },
  extractor: function (response) {
    const windows = response.subscription_window;
    const fiveHour = windows.five_hour;
    const weekly = windows.weekly;
    const usd = (units) => (units / 1000000).toFixed(2);

    return {
      remaining: response.normal_balance.amount_dollar,
      unit: "USD",
      extra: fiveHour.limit > 0 || weekly.limit > 0
        ? `Subscription [5h $${usd(fiveHour.used)}/$${usd(fiveHour.limit)} | week $${usd(weekly.used)}/$${usd(weekly.limit)}]`
        : "No active subscription quota",
    };
  },
});
```

`remaining` shows normal balance without adding subscription quota. For `401`, check the complete key; for `403`, check key and account status.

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
