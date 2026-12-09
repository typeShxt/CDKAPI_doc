---
title: "Usage & Troubleshooting"
summary: "Find the tokens and real cost of a single request, query balance and key quota through the API, and troubleshoot failures by balance, key, group and protocol."
icon: chart-no-axes-combined
sort: 8
---

# Usage and troubleshooting

Have the approximate request time, model and key name ready. Open [Usage Logs](https://YOUR_DOMAIN/dashboard/analytics?tab=logs) after a reply or when investigating an error.

## Find a request

1. In Analytics, choose a date range covering the request and open the logs tab.
2. Select the relevant API key, or All Keys if unsure.
3. Adjust the page size and browse pages to find the time and model. The key card's View Logs action can also help.
4. Check the model, time, status, token usage and cost; review the cost and usage details provided on the page.

![Analytics date range, Logs tab, key filter and column headings](/img/guides/usage-filters.jpg)

*Figure 1: Choose dates at the top right, then key and page size on Logs. Private request rows are cropped out.*

**Success check:** you locate the matching request and verify its model and cost. If it is missing, broaden the date range, clear the key filter and refresh. Missing logs alone do not prove that a request was free or never sent.

### Set dates and read the table

Open the date button at the top right and select the start and end dates so the range includes the request. Broaden the range and check the key filter when a record is missing.

![Start-date and end-date calendars](/img/guides/usage-dates.png)

*Figure 2: Select the start and end separately. Use your request dates rather than the example dates.*

| Column | What to verify |
| --- | --- |
| Time, key / group, model | Whether this is your request and which key and group it used. |
| Input / output, cache | Token usage, with cache writes and reads shown separately. |
| Duration / speed | Request duration, time to first token and output speed when available. |
| Cost | Actual charge. Click the amount to expand the calculation and inspect rates, usage and multipliers. |

Non-success status codes may appear beside model information. Interpret them alongside the client error text.

## Query balance and quota through the API

Send a `GET` request with an existing API key. Replace `sk-user-example` with your complete key. `Authorization` accepts the key directly or `Bearer sk-user-example`.

```bash
curl "https://YOUR_DOMAIN/api/v1/user/subscription-info" \
  -H "Authorization: sk-user-example" \
  -H "Accept: application/json"
```

| Response field | Meaning |
| --- | --- |
| `normal_balance.amount_dollar` | Account normal balance in USD |
| `api_key_quota.quota_used_dollar` | This key's used quota in USD |
| `api_key_quota.remaining_dollar` | This key's remaining quota in USD; this field alone does not determine availability for unlimited keys |
| `subscription_window.five_hour` / `weekly` | 5-hour / weekly subscription `used`, `limit` and `remaining`; divide by `1000000` for USD |
| `reset_at` | Window reset time as a Unix timestamp in seconds; may be `null` |

This endpoint returns a balance and quota snapshot. Use the logs above for individual request models, tokens and charges. Account balance and key quota are separate; `quota_limit_units: -1` means the key has no quota ceiling.

### Client balance-query script

Clients supporting the `request` / `extractor` format can use this script. Replace the sample key. `extra` shows subscription usage as “used / limit”, or a message when no subscription quota is active.

```
({
  request: {
    url: "https://YOUR_DOMAIN/api/v1/user/subscription-info",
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

## Understand unexpected costs

Input, output, cache usage, billing mode and group rules can affect cost. Long conversations may include previous context; the characters you just typed do not determine the total token count. See [Pricing](/en/guides/pricing).

Distinguish one request's cost, the selected date range's total and account balance: they cover different scopes. For repeated charges, check whether the client retried or sent concurrent requests.

## Troubleshoot in order

| Symptom | Check first | Next action |
| --- | --- | --- |
| 402 / Insufficient account balance | Whether [wallet balance](/en/guides/wallet) is still above $1 | $1 is the admission threshold; below it every request is rejected. Top up, see [Wallet and balance](/en/guides/wallet). |
| 402 / Account debt limit exceeded | Whether the balance is already negative | Past $2 of debt everything is rejected; a recharge clears the debt first. |
| Key quota exhausted | Used quota and ceiling in [API Keys](/en/guides/api-keys) | Adjust the ceiling if appropriate and keep sufficient account credit. |
| 401 / Invalid API Key | Incomplete copying, spaces, disabled or deleted credentials | Update the client key and send one short test request. |
| Missing model or unsupported protocol | Model identifier, key group and client protocol | Match them using [Models and groups](/en/guides/models). |
| 429 / Too many requests | Concurrency and automatic retries | Reduce concurrency and wait as instructed; contact support if persistent. |
| Timeout, connection failure or 5xx | Network, API address and [Service Status](https://YOUR_DOMAIN/dashboard/service-status) | Check the address and path against the client guide; record the time and avoid endless retries. |
| Reply received but no log yet | Date range, key filter and refresh | Check again later; provide the request time if it remains missing. |

Read the returned error text: the same status code can have several causes.

## Submit a useful support ticket

Open [Tickets](https://YOUR_DOMAIN/dashboard/tickets) and include:

- Time and timezone, client name and version.
- Model, group, and a key name or redacted identifier.
- Reproduction steps, error text, and a request identifier if already provided by the page or error response.
- Balance, key status, endpoint and service-status checks you have made, plus redacted screenshots.

Never include full API keys, passwords, verification codes, card details or private conversations. For payment issues, add the order number and a redacted receipt as described in [Wallet and balance](/en/guides/wallet).

## Next step

After fixing configuration, send one short request and confirm the reply and log before resuming regular use. See the [FAQ](/en/faq/general) for tool-specific issues.

- [Tickets and service status](/en/guides/support)
