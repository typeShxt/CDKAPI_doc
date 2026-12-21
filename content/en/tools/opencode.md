---
title: "OpenCode CLI Setup"
seoTitle: "OpenCode CLI Setup: Connect to CDKAPI and Models | CDKAPI"
summary: "Install OpenCode V2 and point it at CDKAPI: configure the provider, API key and model name either way, send a first message to verify, and fix common errors."
keywords: "opencode, opencode cli, opencode install, opencode api, opencode setup"
icon: brands/opencode-app.png
sort: 1
---

# Connect OpenCode CLI to CDKAPI

## About OpenCode

**What it is**: [OpenCode](https://opencode.ai/) is an open-source AI coding assistant for writing, debugging and improving code in a terminal, IDE or desktop environment.

**Key features**:

- **Terminal interface**: a native TUI lets you ask questions, edit code and run commands from your project directory.
- **Language servers (LSP)**: when enabled, matching servers start for supported file types and provide diagnostics to the agent. See [LSP configuration](https://opencode.ai/v1/docs/lsp/).
- **Parallel sessions**: run multiple sessions in the same project, and export conversations as Markdown to save or share them.
- **Model choice**: supports 200+ providers, including local models. Connect CDKAPI as a custom provider.
- **Subscription access**: connect an existing GitHub Copilot or ChatGPT Plus/Pro subscription, or use an API key. See the [official overview](https://opencode.ai/).
- **Extensions**: add MCP tools, Skills and custom agents to tailor your coding workflow.

**Platforms**: terminal CLI, desktop apps, and [IDE extensions](https://opencode.ai/v1/docs/ide/) for VS Code, Cursor and other editors. This guide uses **OpenCode CLI V2**.

The walkthrough uses `gpt-6.1-sol` from a CDKAPI Codex group, with either **manual configuration** or **CC Switch**. Prepare an [API key](/en/guides/api-keys) and available balance first.

## 1. Install OpenCode

On macOS / Linux with npm installed:

```bash
npm install -g @opencode/cli
opencode --version
```

Skip this if you already have **2.x**. On Windows, use the [official binary](https://opencode.ai/docs/) and add it to PATH. V1 users should follow the [migration guide](https://opencode.ai/docs/migrate-v1/) first.

## 2. Configure CDKAPI: choose one method

Complete either method below, then proceed to step 3 to start OpenCode.

### Method 1: Configure manually

Create `~/.config/opencode/opencode.json` to share settings across projects. Create the directory if needed; merge into existing configuration instead of replacing it.

On macOS, press `Command + Shift + G` in Finder and enter `~/.config/opencode`.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "cdkapi/gpt-6.1-sol",
  "providers": {
    "cdkapi": {
      "name": "CDKAPI",
      "package": "@opencode/ai/providers/openai-compatible/responses",
      "settings": {
        "baseURL": "https://www.cdkapi.com/v1",
        "apiKey": "sk-user-example"
      },
      "models": {
        "gpt-6.1-sol": {
          "name": "GPT-6.1 Sol (CDKAPI)"
        }
      }
    }
  }
}
```

Replace `sk-user-example` with your own CDKAPI API key and save. The key is stored locally; do not share the configuration.

This example uses **Responses**. Your key group must support `gpt-6.1-sol`; when changing models, update both model IDs using the [model plaza](https://cdkapi.com/pricing).

### Method 2: Use CC Switch

Install a [current CC Switch release](https://github.com/farion1231/cc-switch) with OpenCode V2 support. You do not need to create the configuration file yourself.

1. Select **OpenCode → Add provider → Custom configuration**.
2. Enter `cdkapi` as the **Provider ID** and `CDKAPI` as the **Name**. If CDKAPI already exists, edit its card instead. The screenshot uses `cdkapi-example` to demonstrate another unique ID.

![Provider ID and name in the CC Switch OpenCode custom provider form](/img/guides/cc-switch-opencode-create.jpg)

*Choose custom configuration and enter a provider ID and name.*

3. Replace the entire **Configuration JSON** with the following, then replace `sk-user-example` with your key. This is a single provider object, not the complete file from method 1.

```json
{
  "name": "CDKAPI",
  "package": "@opencode/ai/providers/openai-compatible/responses",
  "settings": {
    "baseURL": "https://www.cdkapi.com/v1",
    "apiKey": "sk-user-example"
  },
  "models": {
    "gpt-6.1-sol": {
      "name": "GPT-6.1 Sol (CDKAPI)"
    }
  }
}
```

![Native OpenCode V2 provider JSON with an example key and Responses package](/img/guides/cc-switch-opencode-json.jpg)

*Replace the example key, check the endpoint and model, then click Add.*

4. Click **Add**. If the card appears under **Available**, click **Add** on the card too. Once it appears under **Added**, its configuration has been written to OpenCode.

![CDKAPI in the CC Switch OpenCode Added list](/img/guides/cc-switch-opencode-added.jpg)

*Confirm CDKAPI is under Added, then start OpenCode and select its model.*

## 3. Start OpenCode

Open a terminal in your project directory and run:

```
opencode
```

## 4. Send your first message

Check that the bottom bar shows **GPT-6.1 Sol (CDKAPI)**, then send `hi`. To switch models, enter `/models` and choose a CDKAPI model.

![OpenCode terminal interface using GPT-6.1 Sol through CDKAPI](/img/guides/opencode-cli-chat.jpg)

*The OpenCode CLI interface: enter your task at the bottom and select a model.*

Open CDKAPI [Consumption details](https://cdkapi.com/usage-logs/common) to check the model and tokens for your request. The image below shows a separate connection test; CDKAPI logs determine actual charges.

![CDKAPI usage log showing a gpt-6.1-sol request and token counts](/img/guides/opencode-cdkapi-usage.jpg)

*Match the usage record by request time.*

## Common questions

| Question | Answer |
| --- | --- |
| Do I need opencode.jsonc? | No. This guide uses `opencode.json`; JSONC additionally allows comments and trailing commas |
| Missing model or ignored settings? | Check version 2.x, the file path, and JSON syntax. Project settings can override user settings; see [configuration](https://opencode.ai/docs/config/) |
| 401 or unavailable model? | Check the key, balance, group, and full model ID. Make sure you replaced the example key with your own key |

For connection or tool errors, see [usage troubleshooting](/en/guides/usage) and [endpoints](/en/guides/endpoints).
