---
title: "DeepSeek Harness · Codex Setup"
seoTitle: "DeepSeek Harness · Codex Setup: Connect Codex Models | CDKAPI"
summary: "Use CDKAPI Codex models in DSH through a custom model API or CC Switch, with OpenAI Responses and model-list fetching."
keywords: "deepseek harness, codex setup, deepseek claude code"
icon: brands/deepseek-color.svg
sort: 2
---

# Use Codex models in DeepSeek Harness

## About the tool

**Purpose**: [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) is an open-source agent workspace for conversations, coding and tool-based tasks.

**Key features**:

- **Plugins**: extend models, tools and workflows.
- **Workspaces and sessions**: organize tasks and inspect execution traces.
- **Custom APIs**: connect CDKAPI models using the matching protocol.

**Platforms**: desktop, Web UI, headless and ACP entry points. This guide uses the desktop app; download it from the [official releases](https://github.com/deepseek-ai/deepseek-harness/releases).

## 1. Prepare the app and key

Open DeepSeek Harness and prepare a [CDKAPI API key](/en/guides/api-keys). Search for `gpt-6.1-sol` in the [Model Plaza](https://cdkapi.com/pricing) and check that your key permits a group supporting **Responses**. Choose either setup method below.

## Option 1: Configure inside Harness

### 2. Add a custom model API

Open **Account menu → Settings → Models → Add model provider → Custom model API**.

| Field | Codex model example |
| --- | --- |
| Provider ID | `cdkapi-example`, or another unused lowercase identifier |
| Display name | `CDKAPI` |
| API URL | `https://www.cdkapi.com/v1` |
| API protocol | **OpenAI Responses** |
| API key | Your key; `sk-user-example` is a non-working placeholder |

![DSH custom API with the CDKAPI endpoint and OpenAI Responses selected](/img/guides/harness-custom.jpg)

*For Codex models, select OpenAI Responses and include /v1 in the API URL.*

### 3. Fetch models and create the provider

Click **Fetch available models**, select `gpt-6.1-sol`, then **Create provider**. Use manual model entry only when fetching fails or a model is missing.

This example uses `gpt-6.1-sol`, the same ID as the [Codex setup guide](/en/cli/codex). For other models, check the fetched list and group permissions. DSH is the client name; it is not limited to DeepSeek models.

## Option 2: Use CC Switch

### 2. Choose the CDKAPI preset

Open **CC Switch → DeepSeek Harness → Add provider**, search for **CDKAPI**, and select it.

![CDKAPI preset under DeepSeek Harness in CC Switch](/img/guides/harness-preset.jpg)

*Check that the header says DeepSeek Harness before selecting the preset.*

### 3. Check the protocol and add models

Enter your key and Base URL, then select the API format. The CDKAPI preset may default to Anthropic Messages. For this Codex model example, choose **OpenAI Responses**, include `/v1` in the endpoint, and remove unneeded Claude preset models.

Click **Fetch model list**, select `gpt-6.1-sol` or another available Codex model, and save. Confirm the provider appears under **Added**. Multiple providers coexist; choose the model inside Harness. Reopen Harness if its list has not refreshed.

## 4. Choose a model and start chatting

Create a session, open the model picker below the prompt, and select `gpt-6.1-sol` under **CDKAPI**. Send `hi` and wait for a reply. Check the matching request in [Consumption details](https://cdkapi.com/usage-logs/common).

![DeepSeek Harness running CDKAPI gpt-6.1-sol with a successful reply to hi](/img/guides/harness-codex-chat.png)

*Select gpt-6.1-sol and send hi to confirm it works. Click the screenshot to view the original resolution.*

## Troubleshooting

| Issue | Action |
| --- | --- |
| CDKAPI missing from model picker | Confirm the provider has models and appears under Added in CC Switch |
| 404 | Check protocol and URL; Codex models use Responses with a /v1 endpoint |
| Model fetching fails | Check key and endpoint; confirm an available ID in the [Model Plaza](https://cdkapi.com/pricing) |
| 401 or model access denied | Check key status, group and model availability |
