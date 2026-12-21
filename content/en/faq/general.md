---
title: "General"
seoTitle: "CDKAPI FAQ: API Keys, Billing, Errors and Client Setup | CDKAPI"
summary: "Common CDKAPI questions by topic: API keys and groups, recharging and pay-as-you-go billing, request errors, client setup for Claude Code and Codex."
keywords: "cdkapi faq, api key, claude code errors, api errors"
icon: circle-help
sort: 0
---

# Frequently Asked Questions

Here are common questions and solutions when using the CDKAPI platform.

For questions or help, choose a channel under [pre-sales and after-sales support](#pre-sales-and-after-sales-support).

::: info
### Base URL and routes {.ignore-header}

The examples use the API endpoint `https://www.cdkapi.com`. Codex requires `/v1` after the selected endpoint; Claude Code and Gemini CLI use the root URL. For clients that append paths automatically, such as Cherry Studio, follow their dedicated guide. See [API endpoints and Base URL configuration](/en/guides/endpoints).
:::

---

## API Key Related

::: details What to do if I lost my API key?
Open [API Keys](https://cdkapi.com/keys) and use the copy button on the matching card. If you suspect exposure, disable the old key immediately, create a replacement, update clients and inspect unusual usage. Delete the old key after migration. See [API key management](/en/guides/api-keys).
:::

::: details How to set key permissions and limits?
Set a name and quota limit, then select one group. The group determines available models, protocols and restrictions. Edit the key card to change these settings. A quota limit does not add account credit or set a per-request budget. See [API keys](/en/guides/api-keys) and [Models and groups](/en/guides/models).
:::

::: details How many keys can one account create?
CDKAPI supports creating multiple API keys. It's recommended to create independent keys for different projects or environments (development, testing, production) for easier management and security control.
:::

---

## Billing and Payment

::: details How to recharge or purchase credits?
Open [Wallet](https://cdkapi.com/wallet), select an amount and review the payment method and amount at checkout. Check your balance and transaction records afterward. See [Wallet and balance](/en/guides/wallet).
:::

::: details Does CDKAPI offer subscriptions?
CDKAPI uses pay-as-you-go billing and does not offer monthly subscriptions. Recharge your balance as needed and review the [current rates](https://cdkapi.com/pricing).
:::

::: details How to view consumption records?
Open [Consumption details](https://cdkapi.com/usage-logs/common) for request logs and charges. Recharge transactions are in Wallet. See [Usage and troubleshooting](/en/guides/usage).
:::

::: details How do referral rewards work?
Share your referral link from the console. Eligibility, rates and settlement depend on the applicable program and order; review the current rules and your reward records in the console.
:::

---

## API Call Related

::: details What to do if API call fails?
Please troubleshoot with these steps:

1. **Check if API Token is correct**

   - Confirm Token is copied correctly without extra spaces
   - Confirm the key is enabled, has not been deleted and has available quota

2. **Check if Base URL is correct**

   - Confirm the endpoint matches your selected route; see [Endpoints](/en/guides/endpoints)
   - Claude Code and Gemini CLI use the root URL; Codex requires `/v1`; check the final request path using the dedicated guide for other clients

3. **Check account balance**

   - Confirm account has sufficient balance
   - Check balance status in the console

4. **Check rate limits**

   - Check error messages to confirm if rate limit is exceeded
   - Reduce request frequency or contact support to increase limits
:::

::: details How do I connect an existing API client?
Use the protocol and Base URL documented for your selected client and model, together with a CDKAPI API key. Compatibility depends on the endpoint and supported features. Follow the relevant setup guide rather than assuming every upstream API feature is supported.
:::

::: details Which models are supported?
See the public [model catalog](https://cdkapi.com/models) for active model identifiers and the [pricing page](https://cdkapi.com/pricing) for base rates. Confirm group access and regional availability in Model Plaza before use.
:::

::: details How to view API call logs?
Open the logs section in [Consumption details](https://cdkapi.com/usage-logs/common), filter by time, key or model, and inspect:

- Request time
- Model used
- Token consumption
- Response status
- Error messages (if any)
:::

---

## CLI Tool Configuration

::: details What to do if CLI tool configuration fails?
Please follow the configuration tutorial for the corresponding tool. Supported tools include: Claude Code, Codex, Gemini CLI.

Common configuration issues:

1. **API Token not set correctly**: Check configuration files or environment variables
2. **Base URL error**: Confirm the selected route; Claude Code and Gemini CLI use the root URL, while Codex requires `/v1`
3. **Wrong configuration file path**: Check if the configuration file is in the correct location
4. **Permission issues**: Ensure configuration files have correct read/write permissions
:::

:::: details How to use on multiple devices?
Each device needs to configure CLI tools separately:

1. Create API Token in CDKAPI console
2. Follow the configuration tutorial on the new device
3. You can use the same Token or create independent Tokens for different devices

::: info
It's recommended to create independent Tokens for different devices for easier management and security control.
:::
::::

---

## Technical Support

### Pre-sales and After-sales Support {#pre-sales-and-after-sales-support}

- [Pre-sales Telegram group](https://t.me/+2NwwNIbNKUE2NjY5): ask about integration, models and pricing.
- [After-sales Telegram group entry](https://t.me/cdkapiwatchdogbot): verify your order number with the bot, then follow its instructions to join the group.
- [After-sales QQ group](https://qm.qq.com/q/LtqENEojCu): get after-sales and technical support.

::: details What to do if page loads slowly?
Try these methods:

- Access via mobile device

- Force refresh on PC:

  - **Windows**: `Ctrl + F5` or `Ctrl + Shift + R`
  - **Mac**: `Cmd + Shift + R`

- Mobile: Long press refresh button and select "Force Refresh"

- Clear browser cache and revisit
:::

::: details How to contact customer service?
Use the pre-sales Telegram group for questions before purchasing. For account, order or API issues, use the after-sales Telegram group entry or QQ group listed under [pre-sales and after-sales support](#pre-sales-and-after-sales-support).
:::

::: details Where to find platform updates?
Check published announcements on the CDKAPI website and the relevant setup documentation.
:::

---

## Other Questions

::: details Can't find the answer I need?
If the above content doesn't solve your problem, choose a channel under [pre-sales and after-sales support](#pre-sales-and-after-sales-support), or check other documentation for more information.
:::

## Detailed usage guides

- [Account registration and login](/en/guides/account)
- [Wallet and balance](/en/guides/wallet)
- [API key management](/en/guides/api-keys)
- [Models and groups](/en/guides/models)
- [Usage and troubleshooting](/en/guides/usage)
