---
title: "Gemini CLI Setup"
seoTitle: "Gemini CLI Setup: Connect to the Gemini API Gateway | CDKAPI"
summary: "Install Gemini CLI on Windows, macOS or Linux and point it at CDKAPI: import a profile with CC Switch or write the config by hand, then verify a request."
keywords: "gemini cli setup, gemini cli install, gemini cli api, gemini cli config"
icon: brands/gemini-color.svg
sort: 7
---

# Gemini CLI Setup

## About the tool

**Purpose**: [Gemini CLI](https://github.com/google-gemini/gemini-cli) is Google’s open-source terminal agent for code analysis, project edits and automation.

**Key features**:

- **Code understanding**: explore large codebases, generate code and debug issues.
- **Project context**: store conventions in `GEMINI.md` and reuse custom commands.
- **Tool integrations**: connect external capabilities through MCP.
- **Automation**: run non-interactively and save or resume conversations.

**Platforms**: A terminal CLI distributed through npm. The official repository is currently maintained for enterprise Gemini Code Assist workflows. This guide covers CDKAPI API-key access, subject to your key group’s model and client permissions.

## Before you start

Prepare a [CDKAPI API key](/en/guides/api-keys). See [environment setup](/en/start/environment) for terminal prerequisites and [endpoints](/en/guides/endpoints) for alternate routes.

## Installation

Read [Environment preparation](/en/start/environment) first. Back up existing settings and merge the fields below, preserving permissions, plugins and other providers. Show filename extensions on Windows to avoid `.json.txt` or `.toml.txt` files.

Before installing the CLI, make sure your computer has Node.js 20+ installed.

```bash
npm install -g @google/gemini-cli
```

See the [official installation requirements](https://geminicli.com/docs/get-started/installation/). Run `gemini --version` after installation.

---

## Option 1: CC Switch (recommended)

### 1. Import your key

Install and open [CC Switch](/en/cli/cc-switch). On the CDKAPI [API Keys page](https://cdkapi.com/keys), click **Import CC-Switch**, choose **Gemini CLI**, and confirm the import.

![Importing an existing config in CC Switch](/img/guides/cc-switch-import.png)

*Choose Gemini CLI and allow the browser to open CC Switch.*

### 2. Switch to CDKAPI

Select **Gemini CLI** in CC Switch. Check the imported endpoint, key and model, then switch to the CDKAPI provider until it shows **In use**.

Use `https://www.cdkapi.com` without `/v1`, and a Gemini model ID supported by your key group.

### 3. Start the client

Close existing sessions, reopen the terminal, and run in your project directory:

```bash
gemini
```

## Option 2: Manual configuration

Skip this if you configured CC Switch.

:::::::: details Show manual configuration steps
The examples use `gemini-4-argon`. Before configuring it, confirm in [Model Plaza](https://cdkapi.com/pricing) that your key’s group supports this model and the Gemini protocol. To use another model, set `GEMINI_MODEL` to its exact, currently available ID.

::::::: tabs
:::::: tab macOS / Linux
::::: steps
::: step Create Configuration Directory
```bash
mkdir -p ~/.gemini
```
:::

:::: step Create .env File
Create `~/.gemini/.env` file:

**.env**

```ini
GOOGLE_GEMINI_BASE_URL=https://www.cdkapi.com
GEMINI_API_KEY=your-api-key-here
GEMINI_MODEL=gemini-4-argon
```

::: info
Please replace `your-api-key-here` with the API Key created on the CDKAPI platform.
:::
::::

::: step Create settings.json
Create `~/.gemini/settings.json` file:

**settings.json**

```json
{
  "ide": {
    "enabled": true
  },
  "security": {
    "auth": {
      "selectedType": "gemini-api-key"
    }
  }
}
```
:::

::: step Verify Configuration
Run `gemini` in the terminal to verify the configuration.
:::
:::::
::::::

:::::: tab Windows
::::: steps
::: step Create Configuration Directory
PowerShell:

```powershell
mkdir $env:USERPROFILE\.gemini
```
:::

:::: step Create .env File
Create `.env` file in the `%USERPROFILE%\.gemini\` directory:

**.env**

```ini
GOOGLE_GEMINI_BASE_URL=https://www.cdkapi.com
GEMINI_API_KEY=your-api-key-here
GEMINI_MODEL=gemini-4-argon
```

::: info
Please replace `your-api-key-here` with the API Key created on the CDKAPI platform.
:::
::::

::: step Create settings.json
Create `settings.json` file:

**settings.json**

```json
{
  "ide": {
    "enabled": true
  },
  "security": {
    "auth": {
      "selectedType": "gemini-api-key"
    }
  }
}
```
:::

::: step Verify Configuration
Run `gemini` in the terminal to verify the configuration.
:::
:::::
::::::
:::::::

---

### Check configuration conflicts

If prompted for authentication, select Gemini API Key. This setup uses a CDKAPI key and custom endpoint, not Google sign-in credit. A nearby project `.env` can be found before the user file; Gemini CLI loads the first matching file rather than merging all `.env` files. Also check existing shell variables. See [authentication and environment settings](https://geminicli.com/docs/get-started/authentication/).
::::::::

## Verify the first request

1. Start the client in an empty practice directory and check the model against the key group.
2. Ask: “Reply only with Connection successful. Do not call tools or modify files.” Wait for the full reply.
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

Want to call Gemini from your own code? See [Gemini API](/en/ai-api/gemini).
