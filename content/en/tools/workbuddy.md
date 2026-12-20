---
title: "WorkBuddy Setup"
seoTitle: "WorkBuddy Setup: Connect to an API Gateway | CDKAPI"
summary: "Add a CDKAPI custom model in the WorkBuddy desktop app: enter the base URL, key and model name, run a first chat and a file-tool check, and troubleshoot auth and model errors."
keywords: "workbuddy, workbuddy setup, workbuddy custom model, workbuddy api, workbuddy tutorial"
icon: brands/workbuddy.svg
sort: 6
---

# Connect WorkBuddy to CDKAPI

## About

**What it is**: WorkBuddy is a desktop AI assistant that supports custom models. This guide connects it to CDKAPI and runs one check that it works.

**How it connects**: WorkBuddy's custom models use the OpenAI-compatible Chat Completions protocol. Enter the base URL up to `/v1`; the client appends `/chat/completions` itself.

## 1. Prepare the client and a key

Install and sign in to the WorkBuddy desktop app, then create a key on the CDKAPI [API Key page](https://cdkapi.com/keys).

Pick a group that offers the model you want. This guide uses `gpt-6.3-astra`, so choose a GPT group; the exact model IDs are listed in [Model Plaza](https://cdkapi.com/pricing).

::: warning
A key is a credential for your account. Do not commit it to a repository or share it.
:::

## 2. Add a custom model

In WorkBuddy, click **Configure custom model** at the bottom of the model picker.

![Click Configure custom model at the bottom of the WorkBuddy model picker](/img/workbuddy/01-custom-model.jpg)

*"Configure custom model" at the bottom of the model picker.*

Fill in the add-model window:

| Field | Value |
| --- | --- |
| Provider | `Custom` |
| Base URL | `https://www.cdkapi.com/v1` |
| API Key | Your own CDKAPI key, e.g. `sk-user-example` (example, will not work) |
| Model name | `gpt-6.3-astra` |

![WorkBuddy add-model window with a custom provider, base URL, API key and model name](/img/workbuddy/02-add-model.jpg)

*Choose "Custom" as the provider and fill in the other three fields as in the table; enter your own key.*

After saving, the model appears in the **Custom models** group of the chat model picker.

::: warning
- Enter only `https://www.cdkapi.com/v1`. Do not write `/v1/chat/completions` or `/v1/responses` yourself.
- The "custom protocol" switch only controls whether the path is appended. It does not turn Chat Completions into Responses.
:::

If the connection is unstable, switch to a backup domain from [Endpoints](/en/guides/endpoints) and keep the `/v1` path.

## 3. Start chatting

1. Create a new conversation.
2. Open the model picker and choose the model you just saved under **Custom models**.
3. Send `hi`. A reply means the connection works.

![Choose the added model under Custom models in the WorkBuddy model picker](/img/workbuddy/03-select-model.jpg)

*Pick the model you just saved under "Custom models". The screenshot is from an older version and only shows where to click.*

Then check the actual model, request time and key in [Usage analytics](https://cdkapi.com/usage-logs/common).

## 4. Check the file tools

One reply only proves the chat request worked, not that tool calls do. If you need file reading or writing, check that too:

1. Put a text file with no sensitive content in a temporary folder.
2. Ask WorkBuddy to read the file and summarize it.
3. Confirm the full sequence happened: file tool call, result returned, model continues.

## Using Claude models

WorkBuddy custom models always use Chat Completions. When you pick Claude, CDKAPI converts between that protocol and Anthropic Messages. The connection and ordinary chat work, but tasks with chained tool calls or multi-step file writes may show "done" too early.

If that happens, expand the tool-call log and check whether the last step succeeded; for tasks that write files, open the target file and check it. Then send this in the same conversation:

```text
First check the existing files and the result of the last tool call, and list the steps that are not finished. Keep the existing content and continue from the first unfinished step.
```

If you mainly use Claude, [Claude Code](/en/cli/claude-code) uses the native Anthropic protocol and avoids this conversion.

## Troubleshooting

| Symptom | Check first |
| --- | --- |
| 401 / auth failed | Is the key complete and enabled, and not a key from another platform |
| 404 / endpoint not found | Does the base URL have an extra or missing `/v1`, or a manual `/chat/completions` |
| Model not found or no access | Is the model name the full ID, and does the key's group offer it |
| Balance or quota exhausted | Check both the account balance and the key's remaining quota |
| No model in the picker | Was it saved, and are you looking under **Custom models** |
| Timeouts or instability | Change the domain following [Endpoints](/en/guides/endpoints) |

When asking for help, include the WorkBuddy version, model name, time of the error and the error text. Never send the full key.
