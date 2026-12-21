---
title: "Claude Code Setup"
seoTitle: "Claude Code Setup: Connect to the Claude API Gateway | CDKAPI"
summary: "Install Claude Code on Windows, macOS or Linux and point it at CDKAPI: import a profile with CC Switch or configure by hand, set up VS Code and verify."
keywords: "claude code setup, claude code install, claude code api, claude code proxy, claude code gateway"
icon: brands/claude-color.svg
sort: 1
---

# Claude Code Setup

## About the tool

**Purpose**: [Claude Code](https://code.claude.com/docs/en/overview) is Anthropic’s coding agent for development, debugging and automation across a codebase.

**Key features**:

- **Multi-file work**: understand a project, edit files, and run commands and tests.
- **Git workflows**: inspect changes and help with commits, branches and pull requests.
- **Project conventions**: reuse instructions and workflows through `CLAUDE.md`, Skills and Hooks.
- **Extensibility**: connect MCP tools, custom agents and parallel tasks.

**Platforms**: Terminal, VS Code, JetBrains, desktop and web. This guide connects the terminal CLI to CDKAPI.

## Before you start

Prepare a [CDKAPI API key](/en/guides/api-keys). See [environment setup](/en/start/environment) for terminal prerequisites and [endpoints](/en/guides/endpoints) for alternate routes.

## Installation

Read [Environment preparation](/en/start/environment) first. Back up existing settings and merge the fields below, preserving permissions, plugins and other providers. Show filename extensions on Windows to avoid `.json.txt` or `.toml.txt` files.

The npm / pnpm methods below require a suitable Node environment; the current npm package requires Node.js 22 or later. Alternatively use the native installer in the [official setup guide](https://code.claude.com/docs/en/setup). Run `claude --version` afterward.

::: tabs

:::

```bash
npm install -g @anthropic-ai/claude-code
```

```bash
pnpm add -g @anthropic-ai/claude-code
```

---

## Option 1: CC Switch (recommended)

### 1. Import your key

Install and open [CC Switch](/en/cli/cc-switch). On the CDKAPI [API Keys page](https://cdkapi.com/keys), click **Import CC-Switch**, choose **Claude Code**, and confirm the import.

![Importing an existing config in CC Switch](/img/guides/cc-switch-import.png)

*Choose Claude Code and allow the browser to open CC Switch.*

### 2. Switch to CDKAPI

Select **Claude Code** in CC Switch. Edit the provider, set the request URL to `https://www.cdkapi.com`, check the key and model, and save. Then switch to the CDKAPI provider until it shows **In use**.

![Claude endpoint field in CC Switch](/img/guides/cc-switch-claude-endpoint.jpg)

*Check the request URL in the provider editor; Claude Code uses the root URL.*

### 3. Start the client

Close existing sessions, reopen the terminal, and run in your project directory:

```bash
claude
```

Send `hi` and confirm that a reply arrives.

![Claude Code terminal showing a successful reply to hi](/img/guides/claude-code-cli-chat.png)

*An actual Claude Code conversation using Opus 5.5.*

## Option 2: Manual configuration

Skip this if you configured CC Switch.

:::::::: details Show manual configuration steps
### Config file

::::::: tabs
:::::: tab Windows
::::: steps
:::: step Open Configuration Directory
Press `Win + R`, enter the following path to open the configuration directory:

```
%userprofile%\.claude
```

::: warning
If you cannot see the folder, you need to enable "Show hidden items" in File Explorer.
:::
::::

:::: step Create Configuration File
Create `settings.json` file:

**settings.json**

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "your-api-key-here",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"
  }
}
```

::: info
Please replace `your-api-key-here` with the API Key created on the CDKAPI platform.
:::

::: info
Long conversations accumulate context usage. Check model limits and charges, and start a new conversation for a new task. Compaction does not guarantee a fixed context window or cost.
:::
::::

::: step Verify Configuration
Run `claude` in the terminal to verify the configuration.
:::
:::::
::::::

:::::: tab macOS
::::: steps
::: step Open Configuration Directory
Open Finder, press `Command + Shift + G`, enter:

```
~/.claude
```

If the directory doesn't exist, run `mkdir -p ~/.claude` in the terminal to create it.
:::

:::: step Create Configuration File
Create `settings.json` file:

**settings.json**

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "your-api-key-here",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"
  }
}
```

::: info
Please replace `your-api-key-here` with the API Key created on the CDKAPI platform.
:::

::: info
Long conversations accumulate context usage. Check model limits and charges, and start a new conversation for a new task. Compaction does not guarantee a fixed context window or cost.
:::
::::

::: step Verify Configuration
Run `claude` in the terminal to verify the configuration.
:::
:::::
::::::
:::::::

---

### Temporary terminal configuration (optional)

Only effective for the current terminal window, needs to be reconfigured after closing.

::::: tabs
:::: tab Windows
::: tabs

:::

```powershell
$env:ANTHROPIC_BASE_URL="https://www.cdkapi.com"
$env:ANTHROPIC_AUTH_TOKEN="your-api-key-here"
```

```bash
set ANTHROPIC_BASE_URL=https://www.cdkapi.com
set ANTHROPIC_AUTH_TOKEN=your-api-key-here
```
::::

:::: tab macOS
::: tabs

:::

```bash
export ANTHROPIC_BASE_URL="https://www.cdkapi.com"
export ANTHROPIC_AUTH_TOKEN="your-api-key-here"
```
::::
:::::

---

## VS Code extension configuration

Verify one CLI request first. In VS Code settings, search for “Claude Code login” and enable **Disable Login Prompt** for your third-party provider setup. Confirm that the extension reads the same user settings as the CLI and restart its session. Hiding the prompt alone does not configure a key or endpoint. See the [official extension guide](https://code.claude.com/docs/en/vs-code).

### Check model and settings

Confirm your group supports Claude Code in [Model Plaza](https://cdkapi.com/pricing). Start with `claude --model YOUR_MODEL_ID`, replacing the placeholder with an exact available ID. Do not assume default aliases work in every group. Use `/status` to inspect loaded configuration; project settings, flags or environment variables can override user settings. See [settings precedence](https://code.claude.com/docs/en/settings).
::::::::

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

Check the [Claude Code FAQ](/en/faq/claude-code), or get help through [pre-sales and after-sales support](/en/faq/general#pre-sales-and-after-sales-support).

Want to call Claude from your own code? See [Claude API](/en/ai-api/claude).
