---
title: "Grok Build Setup"
seoTitle: "Grok Build Setup: Connect to CDKAPI | CDKAPI"
summary: "Install Grok Build and point it at CDKAPI: prepare an API key, set the Base URL and model name, verify a first request, then tune reasoning effort."
keywords: "grok build, grok build setup, grok api, grok build install"
icon: brands/grok.svg
sort: 8
---

# Grok Build Setup

## About the tool

**Purpose**: [Grok Build](https://docs.x.ai/build/overview) is a coding agent with an interactive terminal interface, scripting support and integrations with other apps.

**Key features**:

- **Interactive terminal**: a fullscreen, mouse-enabled TUI for working with project files.
- **Task planning**: plan mode, subagents, background tasks and worktrees.
- **Custom models**: configure the model, endpoint and credential source.
- **Extensions**: headless execution, MCP, Skills, Hooks and ACP integration.

**Platforms**: macOS, Linux, WSL and Windows PowerShell. This guide connects its terminal CLI to CDKAPI.

::: info
### Base URL and routes {.ignore-header}

The examples use the API endpoint `https://www.cdkapi.com/v1`. Keep `/v1` and any request path when switching routes. See [API endpoints and Base URL configuration](/en/guides/endpoints).
:::

---

## 1. Install

:::::: tabs
::::: tab Windows
:::: steps
::: step Run the Official Installer
Open PowerShell and run:

```powershell
irm https://x.ai/cli/install.ps1 | iex
```
:::

::: step Verify the Installation
Reopen PowerShell, then run:

```
grok --version
```
:::
::::
:::::

::::: tab macOS / Linux / WSL
:::: steps
::: step Run the Official Installer
Open a terminal and run:

```bash
curl -fsSL https://x.ai/cli/install.sh | bash
```
:::

::: step Verify the Installation
Reopen the terminal, then run:

```
grok --version
```
:::
::::
:::::
::::::

---

## 2. Prepare a key

Create a dedicated key on the [API Keys page](https://cdkapi.com/keys), choosing a group that supports your model.

![CDKAPI key creation form](/img/guides/create-api-key.png)

*Select a supported group, create the key and copy it.*

## 3. Configure

:::::: steps
::::: step Create the Configuration File
:::: tabs
::: tab Windows
Grok Build reads `%USERPROFILE%\.grok\config.toml`. Create the directory and open the file from PowerShell:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.grok"
notepad "$env:USERPROFILE\.grok\config.toml"
```
:::

::: tab macOS / Linux / WSL
Grok Build reads `~/.grok/config.toml`. Create the directory and open the file with your preferred editor:

```bash
mkdir -p ~/.grok
nano ~/.grok/config.toml
```
:::
::::
:::::

:::: step Add the CDKAPI Model
This example uses `grok-4.7`. Confirm in [Model Plaza](https://cdkapi.com/pricing) that your key’s group supports the model and the Responses protocol. If you choose another model, update the defaults, search model, model entry and verification commands together.

Paste the following configuration into `config.toml`:

**config.toml**

```toml
[models]
default = "grok-4.7"
web_search = "grok-4.7"

[endpoints]
models_base_url = "https://www.cdkapi.com/v1"

[model."grok-4.7"]
model = "grok-4.7"
name = "Grok 4.7"
description = "Grok 4.7 via CDKAPI"
api_key = "Enter your key"
api_backend = "responses"
context_window = 500000
supports_reasoning_effort = true
```

::: warning
Replace `Enter your key` with your CDKAPI API Key. Never share or commit your real key, screenshots containing it, or your completed configuration file.
:::
::::
::::::

---

## 4. Start and verify

First inspect the configuration Grok Build loaded:

```
grok inspect
```

Then send a minimal request:

```
grok -p "Reply with ok only" -m grok-4.7
```

The response should be `ok`. If it is, Grok Build is using the configured CDKAPI model successfully.

---

## Change Reasoning Effort

In the interactive terminal UI, change the current effort level with one of these commands:

```
/effort low
/effort medium
/effort high
/effort xhigh
```

You can also select a model and effort together:

```
/model grok-4.7 high
```

For a headless request, pass `--effort`:

```
grok -p "Reply with ok only" -m grok-4.7 --effort high
```

These controls require `supports_reasoning_effort = true` and a model that supports reasoning effort.

---

## Troubleshooting

- **API Key is not detected:** Use `api_key = "Enter your key"` for an inline key and replace the placeholder with your CDKAPI API key, or set `env_key = "CDKAPI_API_KEY"` and set that variable's value to your key before launching Grok Build. Keep `CDKAPI_API_KEY` unchanged as the variable name.
- **Model or permission error:** Confirm the CDKAPI key has access to the selected model, the endpoint uses your selected route with `/v1` (such as `https://www.cdkapi.com/v1` for Mainland China), the model name is correct, and the key has no missing characters or surrounding whitespace.
- **`/effort` is unavailable:** Confirm `supports_reasoning_effort = true`, verify that the model supports effort controls, save the file, and restart Grok Build.

---

## Having Issues?

Check the [FAQ](/en/faq/general), or get help through [pre-sales and after-sales support](/en/faq/general#pre-sales-and-after-sales-support).
