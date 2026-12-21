---
title: "ChatGPT Desktop Setup"
seoTitle: "ChatGPT Desktop: Connect to ChatGPT API | CDKAPI"
summary: "Configure CDKAPI Responses models for ChatGPT Desktop versions using Codex configuration, through CC Switch or config.toml."
keywords: "chatgpt desktop, chatgpt desktop setup, chatgpt api, chatgpt desktop config"
icon: brands/chatgpt-desktop.png
sort: 2
---

# ChatGPT Desktop with CDKAPI

## About the app

ChatGPT Desktop is OpenAI’s desktop work assistant. It organizes work into conversations, provides Codex capabilities for local projects and supports custom Responses model providers.

This guide targets newer ChatGPT Desktop versions using Codex configuration. See the macOS and Windows paths below. Browser chat does not read these local settings. The [official model documentation](https://learn.chatgpt.com/docs/models) confirms that the desktop app, Codex CLI and IDE extension share `config.toml`.

## Before you start

Install or update [ChatGPT Desktop](https://chatgpt.com/download/) and prepare a [CDKAPI API key](/en/guides/api-keys) with GPT Responses access. Check the supported model ID in [Model Plaza](https://cdkapi.com/pricing).

| Setting | Example |
| --- | --- |
| API URL | `https://www.cdkapi.com/v1` |
| Protocol | **Responses (native)** |
| Model | `gpt-6.1-sol`, subject to group availability |
| API key | Your own key; `sk-user-example` is a non-working placeholder |

## Option 1: CC Switch

### 1. Import the Codex configuration

In [API key management](https://cdkapi.com/keys), click **Import CC-Switch** for the matching key and select **Codex**. The desktop app reads the same configuration.

![CDKAPI key import into the Codex section of CC Switch](/img/guides/cc-switch-import.png)

*Use the Codex configuration entry for the desktop app.*

### 2. Check the model and protocol

Open **CC Switch → Codex**, edit the imported CDKAPI provider and check its URL and key. Set the default model to an ID supported by your group and choose **Responses (native)**. Save and switch to that provider.

![Default model configuration in CC Switch Codex](/img/guides/cc-switch-model.jpg)

*Choose a model supported by your key group.*

![Native Responses protocol selection in CC Switch](/img/guides/cc-switch-protocol.jpg)

*Use Responses for GPT integration.*

### 3. Restart the desktop app

Fully quit ChatGPT Desktop, reopen it and start a new conversation. Existing conversations may retain their previous model. This change also affects Codex CLI and IDE sessions using the same configuration directory.

## Option 2: manual configuration

Skip this if CC Switch already configured the provider. Paths follow the [official gateway setup guide](https://learn.chatgpt.com/docs/enterprise/connect-to-a-gateway).

| System | File |
| --- | --- |
| macOS | `~/.codex/config.toml` |
| Windows | `%USERPROFILE%\.codex\config.toml` |

In Finder press `Command + Shift + G` and enter `~/.codex`. On Windows, enter `%USERPROFILE%\.codex` in File Explorer’s address bar. Create the directory/file if missing.

Back up the existing file and merge these fields. Keep `model` and `model_provider` before the first TOML table. Preserve existing permissions, plugins and other providers; do not define the same table twice.

```toml
model_provider = "cdkapi"
model = "gpt-6.1-sol"

[model_providers.cdkapi]
name = "CDKAPI"
base_url = "https://www.cdkapi.com/v1"
wire_api = "responses"
requires_openai_auth = false
experimental_bearer_token = "sk-user-example"
```

Replace the example key, save and fully restart the app. This example reads the key directly from local configuration without terminal environment variables. Do not share or commit the credential-containing file. Remove other authentication settings such as `env_key` from the same provider. The [field reference](https://learn.chatgpt.com/docs/config-file/config-reference) marks the direct-token field as experimental; when using CC Switch, let it maintain authentication.

## Verify the connection

1. Start a new local conversation and check the selected model.
2. Send `hi` and wait for a complete reply.
3. Check the matching time, model and key in CDKAPI [Consumption details](https://cdkapi.com/usage-logs/common). A matching record confirms CDKAPI handled the request.

A working model connection does not guarantee access to every desktop plugin or cloud feature; availability also depends on the client, account and provider.

## Troubleshooting

| Issue | Action |
| --- | --- |
| No ChatGPT Desktop tab in CC Switch | Use **Codex** to manage the shared configuration |
| Old model still selected | Fully restart, use a new conversation and check configuration overrides |
| 401 / authentication failure | Check key, group and authentication fields; avoid mixing mechanisms |
| 404 / incompatible endpoint | Use `/v1` with `responses` |
| Model unavailable | Use a full supported ID from Model Plaza |
| CLI works but desktop does not | Check terminal-only environment variables and whether both use the same configuration directory |
