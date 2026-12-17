---
title: "OpenClaw Setup"
seoTitle: "OpenClaw Setup: Install and Connect to CDKAPI | CDKAPI"
summary: "Install OpenClaw and point it at CDKAPI: create a Telegram bot, get an API key, write the model and Base URL config, then pair the bot and send a message."
keywords: "openclaw, openclaw install, openclaw setup, openclaw gateway, openclaw ai"
icon: brands/openclaw-color.svg
sort: 4
---

# OpenClaw Setup

## About the tool

**Purpose**: [OpenClaw](https://openclaw.ai/) is an open-source assistant that runs on your own machine and receives tasks through messaging channels such as Telegram, Discord and WhatsApp.

**Key features**:

- **Multiple channels**: use the assistant in direct messages and group chats.
- **Persistent memory**: retain preferences and project context between conversations.
- **Task execution**: work with files, shell commands and browsers with configurable access.
- **Models and extensions**: connect hosted or local models, Skills and plugins, including CDKAPI.

**Platforms**: Runs on macOS, Windows and Linux. This walkthrough uses Linux / macOS for CDKAPI model setup and Telegram pairing.

## Before you start

::: warning
Only CDKAPI **non-Max** share groups are supported.
:::

::: info
### Base URL and routes {.ignore-header}

The examples use the API endpoint `https://www.cdkapi.com`. OpenAI-compatible clients such as Codex require `/v1` after the selected endpoint; Claude Code and Gemini CLI use the root URL. See [API endpoints and Base URL configuration](/en/guides/endpoints).
:::

---

## 1. Install

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

:::: steps
::: step Security disclaimer → Yes
![OpenClaw disclaimer shown before setup](/img/openclaw/01-disclaimer.png)

*Disclaimer*
:::

::: step Setup mode → QuickStart
![Choosing the setup mode](/img/openclaw/02-setup-mode.png)

*QuickStart*
:::

::: step Model provider → Skip for now
CDKAPI is added through the config file later.

![Skipping model provider setup in the quick start](/img/openclaw/03-quickstart-skip-provider.png)

*Skip provider*
:::
::::

---

## 2. Configure Telegram bot

:::: steps
::: step Channel → Telegram (Bot API)
![Selecting Telegram as the messaging channel](/img/openclaw/04-channel-telegram.png)

*Telegram channel*
:::

::: step Keep the default model
CDKAPI will override this later — just press Enter.

![Setting the default model](/img/openclaw/05-default-model.png)

*Default model*
:::

::: step Create the bot via @BotFather
In Telegram, search for **@BotFather**, send `/newbot`, follow the prompts to set a display name and username (username must end with `bot`).

![Creating a bot with /newbot in BotFather](/img/openclaw/06-bot-newbot.png)

*/newbot*

BotFather returns an HTTP API token (`digits:string`). **Keep it secret** — anyone with it can drive your bot.

![Copying the bot token from BotFather](/img/openclaw/07-bot-token.png)

*Bot token*

Paste the token back into the OpenClaw wizard.
:::

::: step Web Search → Skip
Skip the last wizard prompt. After it finishes you're back in the terminal with the OpenClaw Gateway running in the background.

![Skipping web search setup](/img/openclaw/08-web-search-skip.png)

*Skip Web Search*
:::
::::

---

## 3. Get a CDKAPI API Key

Create a key on the [API Keys page](https://cdkapi.com/keys). Choose a **non-Max group** and copy the key for the next step.

![Create a CDKAPI key](/img/guides/create-api-key.png)

*Choose a non-Max group that supports your model.*

## 4. Write OpenClaw config

Edit `~/.openclaw/openclaw.json`. If the file has no `models` / `agents` fields yet, append the block below; if they exist, merge the `providers` and `defaults` (the `models.mode: "merge"` setting handles deep merging across sources). **Replace `apiKey` with your own** and on macOS change `workspace` to `/Users/your-name/.openclaw/workspace`.

::: info
### Check the model and group first {.ignore-header}

The examples use `claude-opus-5-5` and `gpt-6.1-sol`, checked against the [public model catalog](https://cdkapi.com/models) on **2026-11-02**. Before use, sign in to [Model Plaza](https://cdkapi.com/pricing) and confirm that the model, your key's group, and the API protocol match: Claude uses `anthropic-messages`, and GPT uses `openai-responses`. These examples are not guaranteed to be available to every key.
:::

```json
{
  "models": {
    "mode": "merge",
    "providers": {
      "cdkapi": {
        "baseUrl": "https://www.cdkapi.com",
        "apiKey": "sk-user-replace-with-your-own-key",
        "api": "anthropic-messages",
        "models": [
          {
            "id": "claude-opus-5-5",
            "name": "Claude Opus 5.5 (CDKAPI)",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "cost": {
              "input": 4,
              "output": 20,
              "cacheRead": 0.2,
              "cacheWrite": 5
            },
            "contextWindow": 200000,
            "maxTokens": 32000
          }
        ]
      },
      "cdkapi-codex": {
        "baseUrl": "https://www.cdkapi.com/v1",
        "apiKey": "sk-user-replace-with-your-own-key",
        "api": "openai-responses",
        "models": [
          {
            "id": "gpt-6.1-sol",
            "name": "GPT-6.1 Sol (CDKAPI)",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "cost": {
              "input": 0,
              "output": 0,
              "cacheRead": 0,
              "cacheWrite": 0
            },
            "contextWindow": 200000,
            "maxTokens": 32000
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "cdkapi-codex/gpt-6.1-sol"
      },
      "models": {
        "cdkapi/claude-opus-5-5": {
          "alias": "opus"
        },
        "cdkapi-codex/gpt-6.1-sol": {
          "alias": "codex",
          "params": {
            "reasoning": {
              "effort": "medium"
            }
          }
        }
      },
      "workspace": "/root/.openclaw/workspace",
      "contextPruning": {
        "mode": "cache-ttl",
        "ttl": "1h"
      },
      "compaction": {
        "mode": "safeguard"
      },
      "typingMode": "instant",
      "heartbeat": {
        "every": "1h"
      },
      "maxConcurrent": 4,
      "subagents": {
        "maxConcurrent": 8
      }
    }
  }
}
```

The `contextWindow: 200000` and `maxTokens: 32000` values are conservative local configuration limits, not the provider's maximum capabilities. For model capabilities, see the [Claude Opus 5.5 documentation](https://platform.claude.com/docs/en/models/opus-5-5/overview) and [GPT-6.1 Sol documentation](https://developers.openai.com/api/docs/models/gpt-6.1-sol).

The `cost` fields are only for OpenClaw's local estimates. The GPT example's `0` values are placeholders and do not mean free usage. Actual charges depend on the selected group and other billing conditions; check usage and charge records in the CDKAPI dashboard.

Codex `baseUrl` must end with `/v1`; Claude does not. The `alias` values control what you type after `/models` in Telegram (e.g. `/models opus`, `/models codex`). To add more Claude versions like Sonnet, append another object to `cdkapi.models[]` and give it an alias under `agents.defaults.models`.

Restart the gateway to apply:

```
openclaw gateway restart
```

---

## 5. Pair the bot and test

:::: steps
::: step Send /start in the bot
The bot has no owner yet, so it replies with a pairing code and the exact command to run.

![Entering the pairing code to link the bot](/img/openclaw/09-pairing-code.png)

*Pairing code*
:::

::: step Run approve locally
Copy the command and run it in the terminal on the machine where OpenClaw is installed:

```
openclaw pairing approve telegram SX...
```

The bot is now bound to your OpenClaw instance and will start processing your messages.
:::

::: step Switch model and chat
Back in Telegram:

- `/new` — start a fresh session
- `/models opus` — switch to Claude (same as `/models cdkapi/claude-opus-5-5`)
- `/models codex` — switch to Codex
- Send any message to test

![Chatting with the bot in Telegram](/img/openclaw/10-telegram-chat.png)

*Telegram chat*
:::
::::
