---
title: "Beginner: Your First AI Chat"
summary: "No API or command-line experience needed: learn about keys, models, groups and credits, send a Playground chat and check its cost."
icon: message-circle
sort: 1
---

# Beginner guide: your first AI chat

Start in your browser, with no coding or software installation required. By the end, you will know how to choose a model, send your first message, check its cost and choose your next tutorial.

## Choose your path

- **I want to try AI:** follow the browser walkthrough below.
- **I want help with coding:** complete one browser chat, read [terminal basics](/en/start/terminal), then choose just one coding tool to install.
- **I already use APIs:** go straight to the [quick start](/en/start/quick-start).

## A few words you will see

You do not need to memorize these. Come back whenever a label is unfamiliar.

| Term | What it means |
| --- | --- |
| Model | The AI that answers your question. Models differ in capabilities, price and availability. |
| API | An interface software uses to send requests to AI and receive answers. The browser handles this for you during this walkthrough. |
| API Key | A credential that lets a tool make requests against your usage allowance. It is separate from your login password and must not be shared. |
| Group | The route and billing configuration used for a model. Each key belongs to one group, which affects available models and charges. |
| Account credits / balance | Your account's allowance for paying for requests. Check the checkout screen for the payment amount and credits you will receive. |
| Key quota | The usage limit for one key. Increasing it does not add credits to your account. |
| Token | A unit used to measure text processed by a model, not a fixed number of words. Both input and output can incur charges. |
| Base URL / API endpoint | The service address a client sends requests to. Playground handles it automatically; follow your tool's guide when configuring a client. |

::: info
##### Understand the cost first

Playground model requests also consume account credits. Creating an account or key does not mean you have free usage credits. Start with one short question and check your selected model and group's rates before sending. See [pricing](/en/guides/pricing).
:::

## Step 1 register and open the dashboard

1. Open the [registration page](https://cdkapi.com/auth/register). If you already have an account, [sign in](https://cdkapi.com/auth/login).
2. Use email or one of the providers shown on the page. Follow the verification, invitation-code and policy prompts. The [quick start](/en/start/quick-start) explains the registration fields.
3. After signing in, open the [dashboard](https://cdkapi.com/dashboard).

**You are ready when:** you can see the dashboard menu and open Wallet Management. If you still see a sign-in page, finish signing in before continuing.

![](/img/guides/account-register.jpg)

*Register using the form, or sign in with an existing account.*

## Step 2 check your credits

Open [Wallet Management](https://cdkapi.com/dashboard/subscription) and check your available account credits. If you need more, select **Recharge** on the wallet page. Review the payment amount, credits to be received and payment method before proceeding.

**You are ready when:** the wallet shows available credits and Playground no longer reports insufficient balance. If a payment has not appeared yet, check the order status or contact support before making another payment.

![](/img/guides/wallet-recharge.png)

*If needed, open Recharge and check the payment and credited amounts.*

## Step 3 choose a model and group

1. Open [Playground](https://cdkapi.com/dashboard/playground) and select **Chat**. Start with a text conversation.
2. Select **Select a model**, then choose an available text model and its group. You do not need to copy a model name from someone else's example.
3. Check the model and group's rates and availability. Open [Model Plaza](https://cdkapi.com/dashboard/model-plaza) if you want to compare options.

**You are ready when:** your chosen model and group appear in the chat. If the list is empty or the model is unavailable, read the page's message and select an available model or group.

![](/img/guides/playground-model-search.png)

*Search for a model, check its group and switch to a matching key.*

## Step 4 select or create a key

The page asks for a key compatible with your model and group. If you do not have one, use **Create key** in the prompt banner. Playground creates a key for the selected group with a default quota.

**You are ready when:** the chat has a usable key selected and no longer asks you to create or select one. Your browser handles the credential; you do not need to copy a secret or enter a Base URL here.

If key creation reports insufficient balance, return to step 2. If there is no matching key, check whether you changed the model or group. You can also inspect a key's group and quota in [API Keys](https://cdkapi.com/dashboard/keys).

::: tip
##### When you connect another tool later

Follow the [quick start](/en/start/quick-start) to create and copy a key for your own client. Separate keys for different purposes make it easier to manage limits and investigate problems.
:::

![](/img/guides/create-api-key.jpg)

*To create a key manually, set its name, limit and group in Key Management.*

## Step 5 send your first message

Enter this in the message box and select Send:

```
hi
```

Wait for the reply to finish before sending again. If an error appears, note its message and use the checks below.

**Success looks like:** a normal AI text reply with its actual cost available to view. Then open [Usage Analytics logs](https://cdkapi.com/dashboard/analytics?tab=logs) to check the model, time, usage and cost of the request. If the record has not appeared yet, refresh a little later.

You have now completed the full flow: account → model and group → key → chat → usage record.

![](/img/guides/usage-filters.jpg)

*After chatting, filter usage records by model and time.*

## If you get stuck

| What you see | What to do next |
| --- | --- |
| Insufficient balance | Check available credits in the wallet. Raising a key's quota does not add account credits. |
| Key quota exceeded | Check this key's remaining quota and limit in Key Management, as well as your account balance. |
| No model or matching key available | Check model availability and whether the key's group matches. Select or create a compatible key in Playground. |
| A client reports 401 or Invalid API Key | Check for an unchanged example key, extra spaces or an invalidated key. |
| 429 or too many requests | Stop repeated retries and try again later. If it continues, record the time, model and group for support. |
| Connection failure or no normal reply | Note the error, check your connection and service status. In an external client, also check the endpoint and protocol against its setup guide. |

For help, open [Support Tickets](https://cdkapi.com/dashboard/tickets) or visit the [FAQ and support channels](/en/faq/general). Include the step that failed, time, model, group and error message. Hide full API keys, passwords, verification codes and private conversation content in screenshots.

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
- [Full Playground guide](/en/guides/playground)
