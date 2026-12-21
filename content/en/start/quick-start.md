---
title: "Quick Start"
seoTitle: "Quick Start: Register, Create an API Key, Add a Client | CDKAPI"
summary: "For readers who already know APIs: register, check your credits, create a key bound to a group, then point Claude Code, Codex or Gemini CLI at CDKAPI."
keywords: "cdkapi quick start, api key, claude code setup, codex setup"
icon: rocket
sort: 2
---

# CDKAPI quick start

This checklist is for readers who already know what an API is: get a working key and connect your client.

::: tip
### New to AI tools? {.ignore-header}

New to AI tools? Start with the [beginner guide](/en/start/beginner) — no software installation needed. To use a command-line tool, read [terminal basics](/en/start/terminal) first.
:::

## Setup Process

:::: steps
::: step Register an Account
Open [registration](https://cdkapi.com/sign-up), choose email or an available provider, and complete verification, invitation and agreement requirements. Existing users can [sign in](https://cdkapi.com/sign-in).

**Success check:** you reach the dashboard and can open My Wallet. For detailed steps and password recovery, see [Account registration and login](/en/guides/account).
:::

::: step Check account credits
Open [My Wallet](https://cdkapi.com/wallet) to check your current balance. If you need more, choose an amount under **Add Funds**, click **Recharge now** and review **Amount to pay** and the payment method before paying.

Requests consume account credits; a key quota is only a usage cap for that one key, and raising it does not add balance. For payment methods, crediting and redemption codes, see [Wallet and balance](/en/guides/wallet).
:::

::: step Create an API Key
Open [API Keys](https://cdkapi.com/keys), click **Create API Key**, enter a name and choose a group supporting your model and client protocol. **Unlimited Quota** is on by default; turn it off and enter a limit to cap this key.

Each key binds to one group, and the group determines the available models and the billing multiplier. If you are not sure which group carries your model, check [Models and groups](/en/guides/models) or [Model Plaza](https://cdkapi.com/pricing).

**Success check:** the new key appears in the list and can be copied into your client. See [API key management](/en/guides/api-keys) for full instructions and replacement steps.

![Creating an API key](/img/guides/create-api-key.png)

*Check the name, limit and model group when creating a key.*
:::

::: step Configure a client
Choose one tutorial below, install the tool and enter the base URL and the key you just created. The base URL for each protocol is listed in [Endpoints](/en/guides/endpoints).

- [Claude Code](/en/cli/claude-code)：Anthropic's official command-line tool
- [Codex](/en/cli/codex)：OpenAI's official command-line tool
- [Gemini CLI](/en/cli/gemini-cli)：Google's official command-line tool

For other clients and image models, see Official Clients and Client Integrations in the left sidebar.
:::
::::

## Verify your first request

Send a short question once the client is configured. After receiving a normal reply, open [Consumption details](https://cdkapi.com/usage-logs/common) and check the request time, model, usage and cost.

If no reply arrives, follow [Usage and troubleshooting](/en/guides/usage) to check your balance, key and group, then read the FAQ for your client.

## Having Issues?

Check the [FAQ](/en/faq/general), or use one of these support channels:

- [Pre-sales Telegram group](https://t.me/+2NwwNIbNKUE2NjY5): ask about integration, models and pricing.
- [After-sales Telegram group entry](https://t.me/cdkapiwatchdogbot): verify your order number with the bot, then follow its instructions to join the group.
- [After-sales QQ group](https://qm.qq.com/q/LtqENEojCu): get after-sales and technical support.

## What to read next

- [Endpoints](/en/guides/endpoints)
- [Models and groups](/en/guides/models)
- [Pricing](/en/guides/pricing)
- [Usage and troubleshooting](/en/guides/usage)
