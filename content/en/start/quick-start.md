---
title: "Quick Start"
summary: "For readers who already know APIs: register, check your credits, create a key bound to a group, then point Claude Code, Codex or Gemini CLI at CDKAPI."
icon: rocket
sort: 2
---

# CDKAPI quick start

This checklist is for readers who already know what an API is. The goal is the shortest path to a working key and a connected client.

::: tip
### New to AI tools? {.ignore-header}

Start with the [beginner guide](/en/start/beginner): understand APIs, keys and credits, then have your first chat in the browser without installing anything. Read [terminal basics](/en/start/terminal) before installing a command-line tool for the first time.
:::

## Setup Process

:::: steps
::: step Register an Account
Open [registration](https://cdkapi.com/sign-up), choose email or an available provider, and complete verification, invitation and agreement requirements. Existing users can [sign in](https://cdkapi.com/sign-in).

**Success check:** you reach the dashboard and can open Wallet. For detailed steps and password recovery, see [Account registration and login](/en/guides/account).
:::

::: step Check account credits
Open [Wallet Management](https://cdkapi.com/wallet) to check available credits. If you need more, select **Recharge** on the wallet page and review the checkout details before paying.

Requests consume account credits; a key quota is only a usage cap for that one key, and raising it does not add balance. For payment methods, crediting and redemption codes, see [Wallet and balance](/en/guides/wallet).
:::

::: step Create an API Key
Open [API Keys](https://cdkapi.com/keys), click Create Key, enter a name, set a quota and choose a group supporting your model and client protocol. The form defaults to Unlimited; uncheck it and enter a limit to cap this key.

Each key binds to one group, and the group determines the available models and the billing multiplier. If you are not sure which group carries your model, check [Models and groups](/en/guides/models) or [Model Plaza](https://cdkapi.com/pricing).

**Success check:** the new key appears in the list and can be copied into your client. See [API key management](/en/guides/api-keys) for full instructions and replacement steps.

![Creating an API key](/img/guides/create-api-key.jpg)

*Check the name, limit and model group when creating a key.*
:::

::: step Configure a client
Choose one of the tutorials below, install the tool and enter the base URL and the key you just created; you do not need all of them. The base URL for each protocol is listed in [Endpoints](/en/guides/endpoints).

- [Claude Code](/en/cli/claude-code)：Anthropic's official command-line tool
- [Codex](/en/cli/codex)：OpenAI's official command-line tool
- [Gemini CLI](/en/cli/gemini-cli)：Google's official command-line tool

For other clients and image models, see the Official Clients and Client Integrations sections in the sidebar.
:::
::::

## Verify your first request

Send a short question once the client is configured. After receiving a normal reply, open [Usage Analytics logs](https://cdkapi.com/usage-logs/common) and check the request time, model, usage and cost.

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
