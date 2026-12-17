---
title: "Beginner: Your First AI Chat"
seoTitle: "Beginner Guide: Your First AI Chat Step by Step | CDKAPI"
summary: "No API or command-line experience needed: learn about keys, models, groups and credits, send your first chat in Cherry Studio and check its cost."
keywords: "ai api beginner, claude code sign up, first ai chat, api tutorial"
icon: message-circle
sort: 1
---

# Beginner guide: your first AI chat

No coding or command line needed: you will prepare your account and key on the website, then send your first message from Cherry Studio, a graphical chat client. By the end, you will know how to choose a model, check its cost and choose your next tutorial.

## Choose your path

- **I want to try AI:** follow the steps below to send your first chat.
- **I want help with coding:** complete one chat first, read [terminal basics](/en/start/terminal), then choose just one coding tool to install.
- **I already use APIs:** go straight to the [quick start](/en/start/quick-start).

## A few words you will see

You do not need to memorize these. Come back whenever a label is unfamiliar.

| Term | What it means |
| --- | --- |
| Model | The AI that answers your question. Models differ in capabilities, price and availability. |
| API | An interface software uses to send requests to AI and receive answers. A client such as Cherry Studio handles this for you. |
| API Key | A credential that lets a tool make requests against your usage allowance. It is separate from your login password and must not be shared. |
| Group | The route and billing configuration used for a model. Each key belongs to one group, which affects available models and charges. |
| Account credits / balance | Your account's allowance for paying for requests. Check the checkout screen for the payment amount and credits you will receive. |
| Key quota | The usage limit for one key. Increasing it does not add credits to your account. |
| Token | A unit used to measure text processed by a model, not a fixed number of words. Both input and output can incur charges. |
| Base URL / API endpoint | The service address a client sends requests to. This walkthrough uses `https://www.cdkapi.com` in Step 4; follow your tool's guide for other clients. |

::: info
### Understand the cost first {.ignore-header}

Model requests sent from a client also consume account credits. Creating an account or key does not mean you have free usage credits. Start with one short question and check your selected model and group's rates before sending. See [pricing](/en/guides/pricing).
:::

## Step 1 register and open the dashboard

1. Open the [registration page](https://cdkapi.com/sign-up). If you already have an account, [sign in](https://cdkapi.com/sign-in).
2. Use email or one of the providers shown on the page. Follow the verification, invitation-code and policy prompts. The [quick start](/en/start/quick-start) explains the registration fields.
3. After signing in, open the [dashboard](https://cdkapi.com/dashboard/overview).

**You are ready when:** you can see the dashboard menu and open Wallet Management. If you still see a sign-in page, finish signing in before continuing.

![Account registration page](/img/guides/account-register.png)

*Register using the form, or sign in with an existing account.*

## Step 2 check your credits

Open [Wallet Management](https://cdkapi.com/wallet) and check your available account credits. If you need more, pick an amount preset under **Add funds**, check **Amount due** and the payment method, then click **Recharge now**.

**You are ready when:** the wallet shows available credits. If a payment has not appeared yet, check the order status or contact support before making another payment.

![Wallet recharge page with amount options](/img/guides/wallet-recharge.png)

*Pick an amount preset and check the amount due and payment method.*

## Step 3 create a key and pick a model

1. Open [Key Management](https://cdkapi.com/keys), click **Create API Key**, choose the scope, enter a name and pick a group, then click **Create key**. The group decides which models the key can use and how requests are billed.
2. Copy the key after creating it. Keep it only on your own device; never share it or leave it visible in screenshots.
3. Check the text models and prices available to that group in [Model Plaza](https://cdkapi.com/pricing). For your first try, pick one text model; do not just copy someone else's model name.

**You are ready when:** the new key appears in your key list and you have noted the model you want. If you see an insufficient-balance message, return to Step 2; raising a key's quota does not add credits to your account.

![Creating an API key](/img/guides/create-api-key.png)

*In Key Management, choose a name, quota and group.*

::: tip
### When you connect other tools later {.ignore-header}

Use a separate key for each purpose so you can set limits and troubleshoot independently. See [API key management](/en/guides/api-keys).
:::

## Step 4 connect CDKAPI in Cherry Studio

[Cherry Studio](https://www.cherryai.com/) is a graphical AI chat client. After installing it:

1. Open **Settings → Model Services → Add provider**.
2. Enter `CDKAPI` as the provider name and paste the key from the previous step. Expand **More settings**, enter `https://www.cdkapi.com` in **OpenAI Responses endpoint**, leave the other endpoints empty and select **Add**.
3. Select **Sync models**, then search for and add the model you chose in Step 3.

For every field, protocol choice and troubleshooting, see [Cherry Studio Chat Setup](/en/tools/cherry-studio).

**You are ready when:** you can find and add your chosen model in the list. If syncing fails, check the address and key first, then use the manual option in that guide.

## Step 5 send your first message

Return to the chat page, start a new conversation, choose a model under **CDKAPI**, type the following and send it:

```
hi
```

Wait for the reply to finish rather than sending repeatedly. If an error appears, note it and use the table below.

**You are ready when:** you see a normal text reply. Then open the [usage log page](https://cdkapi.com/usage-logs/common) and check the model, time, usage and cost of that request. If the record has not appeared yet, refresh a little later.

![Filters on the usage statistics page](/img/guides/usage-filters.jpg)

*After chatting, filter usage records by model and time.*

## If you get stuck

| What you see | What to do next |
| --- | --- |
| Insufficient balance | Check available credits in the wallet. Raising a key's quota does not add account credits. |
| Key quota exceeded | Check this key's remaining quota and limit in Key Management, as well as your account balance. |
| No model or matching key available | Check model availability and whether the key's group matches. Create or switch to a compatible key in Key Management. |
| A client reports 401 or Invalid API Key | Check for an unchanged example key, extra spaces or an invalidated key. |
| 429 or too many requests | Stop repeated retries and try again later. If it continues, record the time, model and group for support. |
| Connection failure or no normal reply | Note the error, check your connection and service status. In an external client, also check the endpoint and protocol against its setup guide. |

For help, contact support or visit the [FAQ and support channels](/en/faq/general). Include the step that failed, time, model, group and error message. Hide full API keys, passwords, verification codes and private conversation content in screenshots.

## What to learn next

::: cards
- [Terminal basics](/en/start/terminal)：Prepare for a coding tool: open a terminal, enter commands and understand file paths.
- [Claude Code setup](/en/cli/claude-code)：With your account and key ready, follow the steps for your operating system.
- [Codex setup](/en/cli/codex)：Connect Codex to CDKAPI and verify the client connection.
- [Gemini CLI setup](/en/cli/gemini-cli)：Install the tool, configure a key and verify your first request.
:::

To understand charges and service addresses first, read [pricing](/en/guides/pricing) and [endpoints](/en/guides/endpoints).

## Detailed usage guides

- [Account registration and login](/en/guides/account)
- [Wallet and balance](/en/guides/wallet)
- [API key management](/en/guides/api-keys)
- [Models and groups](/en/guides/models)
- [Usage and troubleshooting](/en/guides/usage)
