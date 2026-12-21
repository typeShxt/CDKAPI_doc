---
title: "Cherry Studio Chat Setup"
seoTitle: "Cherry Studio Setup: Connect to CDKAPI and Chat | CDKAPI"
summary: "Add a CDKAPI provider in Cherry Studio: enter the endpoint and API key, fetch the model list, hold a first conversation, and fix missing models or auth."
keywords: "cherry studio, cherry studio setup, cherry studio api, cherry studio tutorial"
icon: brands/cherrystudio-color.svg
sort: 3
---

# Connect Cherry Studio to CDKAPI

## About the tool

**Purpose**: [Cherry Studio](https://github.com/CherryHQ/cherry-studio) is a graphical AI workspace for multi-model chat, documents and knowledge-base questions.

**Key features**:

- **Model connections**: use cloud providers, compatible APIs, or local Ollama and LM Studio models.
- **Assistants and comparisons**: customize assistants and compare model responses in one conversation.
- **Knowledge bases**: organize files, folders and web pages for retrieval and questions.
- **Tools and creation**: MCP, Skills, translation and image generation, depending on the model and configuration.

**Platforms**: Windows, macOS and Linux desktop clients, with mobile apps also available. This guide covers desktop text chat through CDKAPI.

## 1. Prepare the app and key

Install [Cherry Studio](https://www.cherryai.com/), prepare a key on the CDKAPI [API Keys page](https://cdkapi.com/keys). Fetch the model list directly after configuring the provider.

## 2. Add the CDKAPI provider

This walkthrough uses **GPT models with Responses**. Open **Settings → Model service → Add provider**, expand **More settings**, and enter:

| Field | Value |
| --- | --- |
| Provider name | `CDKAPI` |
| API key | Your CDKAPI key; `sk-user-example` is only a placeholder |
| OpenAI Responses endpoint | `https://www.cdkapi.com` |

![Adding the OpenAI Responses endpoint in Cherry Studio](/img/guides/cherry-responses.jpg)

*Expand More settings, enter OpenAI Responses, check /v1/responses, then click Add.*

Select **Responses** for GPT models. In this example, fill only **OpenAI Responses** and leave OpenAI and Anthropic blank. The preview should show `https://www.cdkapi.com/v1/responses`. Enable the saved provider.

Configure other models for their own protocol: Claude uses Anthropic Messages; use the ordinary OpenAI endpoint for models requiring Chat Completions.

## 3. Fetch models

Click **Sync models** (called **Fetch models** in some versions) to load the list from the API. Search for and add the GPT models you want to use; there is no need to type model IDs manually.

![Cherry Studio showing fetched CDKAPI models filtered by gpt-6](/img/guides/cherry-fetched-models.png)

*After fetching, search for a model and click + to add it. Green rows are already added.*

::: details Manual entry if fetching fails or a model is missing
Check the endpoint and key first. Confirm the model is available to your group in the [Model Plaza](https://cdkapi.com/pricing), click **+**, enter its complete ID, and select **Chat** as the purpose.

![Cherry Studio manual model form](/img/guides/cherry-model.jpg)

*Replace YOUR\_MODEL\_ID with an available model ID.*
:::

## 4. Start a conversation

Create a new chat, select your model under **CDKAPI**, and send `hi`. Check the matching request in [Consumption details](https://cdkapi.com/usage-logs/common) after receiving a reply.

![Cherry Studio using CDKAPI GPT-6.1 Sol with a successful reply to hi](/img/guides/cherry-codex-chat.png)

*Select GPT-6.1 Sol under your CDKAPI provider and send hi to verify the connection.*

## Troubleshooting

| Symptom | Check first |
| --- | --- |
| CDKAPI is absent from the model selector | Enable the provider, add a model and search for the provider name |
| Model synchronization fails | Check endpoint and key; manually add an ID confirmed available in Model Plaza |
| 401 / authentication failed | Check the complete, enabled key and whether it belongs to CDKAPI |
| 404 / endpoint not found | Check duplicate `/v1` segments and protocol selection |
| Model unavailable or access denied | Check model ID, key group and client restrictions |
| Insufficient balance or quota | Check both account balance and remaining key quota |
| Model check works but chat fails | Check the model actually selected in chat and retry without extra tools |
| Timeout | Change the hostname using [Endpoints](/en/guides/endpoints), preserving the correct path |

After replacing a key, update the provider's key and verify another short conversation. For support, provide the client version, error text, model ID and redacted endpoint. Do not share complete keys or screenshots of private conversations.

See the [official custom provider guide](https://www.cherryai.com/docs/en/pre-basic/providers/zi-ding-yi-fu-wu-shang/) for interface details.
