---
title: "DeepSeek · Claude Code Setup"
summary: "Use CDKAPI DeepSeek models in Claude Code with CC Switch or settings.json, Messages protocol and model-role mappings."
icon: brands/deepseek-color.svg
sort: 3
---

# Use DeepSeek in Claude Code

## About this setup

**Purpose**: DeepSeek is the model family; Claude Code is the terminal coding tool. A compatible Messages endpoint lets Claude Code use DeepSeek for project tasks.

**Use cases**: reading projects, writing and editing code, debugging, and calling terminal tools. Available capabilities depend on the model and route.

**Platforms**: follow Claude Code's platform requirements. Start with the [Claude Code installation guide](/en/cli/claude-code) if needed. See [DeepSeek's official documentation](https://api-docs.deepseek.com/) for model information. This guide uses CDKAPI's endpoint and key.

## 1. Select a Messages group

Prepare a [CDKAPI API key](/en/guides/api-keys) and search for `deepseek-flash` in the Model Plaza. Choose a group supporting **Messages**. CDKAPI supports DeepSeek through **Messages, Chat Completions and Responses**. This guide demonstrates **Messages** for Claude Code; check the selected group for its supported formats.

![DeepSeek groups supporting Messages, Chat Completions and Responses](/img/guides/deepseek-model-detail.png)

*DeepSeek supports multiple formats. Select a Messages-compatible group for Claude Code.*

## 2. Configure the model

### Option A: CC Switch (recommended)

Open **CC Switch → Claude Code → Add provider → Custom**. Name it `CDKAPI DeepSeek` and enter your own key and the API URL.

![Claude Code provider API URL field in CC Switch](/img/guides/cc-switch-claude-endpoint.jpg)

*Use https://cdkapi.com without /v1.*

Expand advanced settings and check the following. Click **Fetch model list** to select `deepseek-flash`; when adding it manually, copy the full ID from the Model Plaza.

| Setting | Value |
| --- | --- |
| API format | **Anthropic Messages (native)** |
| Full URL mode | Off |
| Authentication field | `ANTHROPIC_AUTH_TOKEN` |
| Default and role model IDs | `deepseek-flash` |

Use `DeepSeek Flash` as the display name and `deepseek-flash` as the **actual model ID** for each role, so subtasks also use DeepSeek.

Save and activate **CDKAPI DeepSeek**, then restart Claude Code. Switch providers in CC Switch when you want to return to Claude models.

### Option B: Edit the configuration file

Create or open `~/.claude/settings.json` (`%USERPROFILE%\.claude\settings.json` on Windows). Back up existing settings, merge the `env` fields, and retain permissions and other settings. Replace the placeholder key:

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-user-example",
    "ANTHROPIC_BASE_URL": "https://cdkapi.com",
    "ANTHROPIC_MODEL": "deepseek-flash",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "deepseek-flash",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "deepseek-flash",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "deepseek-flash",
    "CLAUDE_CODE_SUBAGENT_MODEL": "deepseek-flash"
  }
}
```

## 3. Start a conversation

Open a terminal in your project and run:

```bash
claude
```

Select the model with `/model deepseek-flash`, then send `hi`. After receiving a reply, verify the actual model in [CDKAPI usage analytics](https://cdkapi.com/dashboard/analytics).

![Claude Code successfully replies to hi after switching to deepseek-flash](/img/guides/deepseek-claude-code-chat.png)

*Switch with /model deepseek-flash, send hi, and confirm that the model replies.*

## Troubleshooting

| Issue | Check |
| --- | --- |
| 404 or protocol error | Select a Messages group, omit /v1, and turn off full URL mode |
| Requests still use Claude | Activate the provider, save all model mappings, and restart the client |
| 401 or access denied | Check key status, balance and DeepSeek group permissions |

Using DeepSeek Harness instead? Follow the [DSH setup guide](/en/tools/deepseek-harness).
