---
title: "Codex Setup"
seoTitle: "Codex Setup: Connect Codex to GPT API | CDKAPI"
summary: "Install Codex on Windows, macOS or Linux and point it at CDKAPI: import a profile with CC Switch or write the config by hand, then verify a first request."
keywords: "codex setup, codex install, codex cli, codex api, codex gateway"
icon: brands/codex-color.svg
sort: 2
---

# Codex Setup

## About the tool

**Purpose**: [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) is OpenAI’s terminal coding agent for inspecting, editing and running code in a local repository.

**Key features**:

- **Interactive development**: explore a project, plan changes and inspect diffs in one session.
- **Code review**: use `/review` to inspect working changes, commits or branches.
- **Execution controls**: choose the model, reasoning effort and permissions.
- **Automation**: use `codex exec` in scripts or CI, and extend workflows with Skills and plugins.

**Platforms**: The CLI has macOS, Linux and Windows installation options. IDE and cloud interfaces are also available; this guide uses the CLI with CDKAPI.

## Before you start

**Use Responses for GPT models.** The configuration below uses this protocol.

Prepare a [CDKAPI API key](/en/guides/api-keys). See [environment setup](/en/start/environment) for terminal prerequisites and [endpoints](/en/guides/endpoints) for alternate routes.

## Installation

Read [Environment preparation](/en/start/environment) first. Back up existing settings and merge the fields below, preserving permissions, plugins and other providers. Show filename extensions on Windows to avoid `.json.txt` or `.toml.txt` files.

```bash
npm install -g @openai/codex
```

---

## Option 1: CC Switch (recommended)

### 1. Import your key

Install and open [CC Switch](/en/cli/cc-switch). On the CDKAPI [API Keys page](https://cdkapi.com/keys), click **Import CC-Switch**, choose **Codex**, and confirm the import.

![Importing an existing config in CC Switch](/img/guides/cc-switch-import.png)

*Choose Codex and allow the browser to open CC Switch.*

### 2. Switch to CDKAPI

Select **Codex** in CC Switch. Check the imported endpoint, key and model, then switch to the CDKAPI provider until it shows **In use**.

![Provider list in CC Switch](/img/guides/cc-switch-providers.jpg)

*Find CDKAPI Codex; use the pencil to edit its configuration.*

Set a model ID available to your key group and choose **Responses (native)**.

![Choosing a model in CC Switch](/img/guides/cc-switch-model.jpg)

*Default model setting.*

![Choosing the API protocol in CC Switch](/img/guides/cc-switch-protocol.jpg)

*Use Responses (native) for a direct Codex connection.*

### 3. Start the client

Close existing sessions, reopen the terminal, and run in your project directory:

```bash
codex
```

Send `hi` and confirm that a reply arrives.

![Codex terminal showing a successful reply to hi](/img/guides/codex-cli-chat.png)

*An actual Codex conversation using GPT-6-Astra.*

## Option 2: Manual configuration

Skip this if you configured CC Switch.

:::::::: details Show manual configuration steps
The examples use `gpt-6.1-sol`. Before configuring it, confirm in [Model Plaza](https://cdkapi.com/pricing) that your key’s group supports this model and the Responses protocol. To use another model, replace `model` with its exact ID from the current catalog.

Save two files in `.codex`: `auth.json` holds your key, and `config.toml` selects the model and endpoint. Back up existing files first. If you previously signed in with ChatGPT, the `auth.json` below switches authentication to your CDKAPI API key.

::::::: tabs
:::::: tab Windows
::::: steps
:::: step Open Configuration Directory
Go to the `.codex` folder in your user directory: `C:\Users\YourUsername\.codex`

::: warning
If you cannot see the folder, you need to enable "Show hidden items" in File Explorer. If the folder doesn't exist, create it manually.
:::
::::

::: step Create config.toml
Create `config.toml` file:

**config.toml**

```toml
model_provider = "cdkapi"
model = "gpt-6.1-sol"
model_reasoning_effort = "high"
cli_auth_credentials_store = "file"

[model_providers.cdkapi]
name = "cdkapi"
base_url = "https://www.cdkapi.com/v1"
wire_api = "responses"
requires_openai_auth = true
```
:::

::: step Create auth.json
Create `auth.json` in the same `.codex` directory. Replace the example value with your CDKAPI key; keep the field name `OPENAI_API_KEY` unchanged.

**auth.json**

```json
{
  "OPENAI_API_KEY": "sk-user-replace-with-your-key"
}
```
:::

::: step Verify Configuration
Save both files, run `codex` in your project directory, and send `hi` to check the reply.
:::
:::::
::::::

::::: tab macOS / Linux
:::: steps
::: step Create Configuration Directory
Create configuration directory:

```bash
mkdir -p ~/.codex
```
:::

::: step Create config.toml
Create `~/.codex/config.toml` file:

**config.toml**

```toml
model_provider = "cdkapi"
model = "gpt-6.1-sol"
model_reasoning_effort = "high"
cli_auth_credentials_store = "file"

[model_providers.cdkapi]
name = "cdkapi"
base_url = "https://www.cdkapi.com/v1"
wire_api = "responses"
requires_openai_auth = true
```
:::

::: step Create auth.json
Create `auth.json` in the same `.codex` directory. Replace the example value with your CDKAPI key; keep the field name `OPENAI_API_KEY` unchanged.

**auth.json**

```json
{
  "OPENAI_API_KEY": "sk-user-replace-with-your-key"
}
```
:::

::: step Verify Configuration
Save both files, run `codex` in your project directory, and send `hi` to check the reply.
:::
::::
:::::
:::::::

---

### Check configuration and authentication

`cli_auth_credentials_store = "file"` selects `auth.json` for credentials, and `requires_openai_auth = true` lets the CDKAPI provider use that API key. Remove the old `env_key` field from the CDKAPI provider; no terminal key variable is needed. If you set a custom `CODEX_HOME`, place both files there. See [official authentication documentation](https://learn.chatgpt.com/docs/auth#alternative-model-providers).

Run `codex --version` after installation. Inside the CLI, use `/status` to inspect session settings and confirm the intended model and provider.
::::::::

## Advanced reading

[Codex context management: setup and usage](/en/advanced/context-management): configuration, eligibility, and troubleshooting. This experiment does not support the CDKAPI custom provider.

## Verify the first request

1. Start the client in an empty practice directory and check the model against the key group.
2. Send `hi` and wait for the full reply.
3. Inspect the matching time, model, key and status in [Consumption details](https://cdkapi.com/usage-logs/common). Tests may incur charges.
4. After basic connectivity works, test file or tool features in the practice directory.

**Success check**: a reply arrives and CDKAPI records the matching request. A startup screen alone does not verify integration.

| Problem | Check first |
| --- | --- |
| Command not found | Installation, PATH and terminal restart; see [Environment preparation](/en/start/environment) |
| Old service still used | Shell variables, project settings, file location and client restart |
| 401 | Complete enabled key and whether it belongs to CDKAPI |
| Model unavailable | Exact model ID, group and client restrictions |
| 404 / timeout | [Protocol paths and routes](/en/guides/endpoints) |

Validate credential-bearing configuration locally, not through an online validator.

## Having Issues?

Check the [FAQ](/en/faq/general), or get help through [pre-sales and after-sales support](/en/faq/general#pre-sales-and-after-sales-support).

Want to call GPT from your own code? See [OpenAI-compatible API](/en/ai-api/openai) and [Python and Node.js examples](/en/sdk/python-node-curl).
