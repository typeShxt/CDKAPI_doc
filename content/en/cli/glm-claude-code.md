---
title: "GLM · Claude Code Setup"
seoTitle: "GLM with Claude Code: Setup and Model Mapping | CDKAPI"
summary: "Use CDKAPI GLM models in Claude Code with CC Switch or settings.json, Messages protocol and model-role mappings."
keywords: "glm claude code, glm api, claude code glm"
icon: brands/glm-color.svg
sort: 4
---

# Use GLM in Claude Code

## About this setup

**Purpose**: GLM is Zhipu's model family; Claude Code is the terminal coding tool. A compatible Messages endpoint lets Claude Code use GLM for project tasks.

**Use cases**: reading projects, writing and editing code, debugging, and calling terminal tools. Available capabilities depend on the model and route.

**Platforms**: follow Claude Code's platform requirements. Start with the [Claude Code installation guide](/en/cli/claude-code) if needed. Zhipu also publishes [Claude Code integration instructions](https://docs.bigmodel.cn/cn/coding-plan/tool/claude); this guide uses CDKAPI's endpoint and key.

## 1. Select a Messages group

Prepare a [CDKAPI API key](/en/guides/api-keys) and search for `glm-5.3` in the Model Plaza. Choose a group supporting **Messages**. Currently `glm-off(base0.5x)` supports it; the separate group containing `response` cannot be used directly with this setup. Claude Code requires Messages, so the model name alone is not enough.

## 2. Configure the model

### Option A: CC Switch (recommended)

Open **CC Switch → Claude Code → Add provider → Custom**. Name it `CDKAPI GLM` and enter your own key and the API URL.

![Adding CDKAPI GLM with a key and endpoint in CC Switch](/img/guides/glm-ccs-endpoint.jpg)

*Use https://www.cdkapi.com without /v1.*

Expand advanced settings and check the following. Click **Fetch model list** to select `glm-5.3`; when adding it manually, copy the full ID from the Model Plaza.

| Setting | Value |
| --- | --- |
| API format | **Anthropic Messages (native)** |
| Full URL mode | Off |
| Authentication field | `ANTHROPIC_AUTH_TOKEN` |
| Default and role model IDs | `glm-5.3` |

![Anthropic Messages authentication and GLM role mappings in CC Switch](/img/guides/glm-ccs-models.jpg)

*GLM 5.3 can be the display name; glm-5.3 is the actual model ID. Map each role to the selected GLM model.*

Save and activate **CDKAPI GLM**, then restart Claude Code. Switch providers in CC Switch when you want to return to Claude models.

### Option B: Edit the configuration file

Create or open `~/.claude/settings.json` (`%USERPROFILE%\.claude\settings.json` on Windows). Back up existing settings, merge the `env` fields, and retain permissions and other settings. Replace the placeholder key:

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-user-example",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "ANTHROPIC_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-5.3",
    "CLAUDE_CODE_SUBAGENT_MODEL": "glm-5.3"
  }
}
```

## 3. Start a conversation

Open a terminal in your project and run:

```bash
claude
```

Select the model with `/model glm-5.3`, then send `hi`. After receiving a reply, verify the actual model in [CDKAPI usage analytics](https://cdkapi.com/usage-logs/common).

![Claude Code successfully replies to hi after switching to glm-5.3](/img/guides/glm-claude-code-chat.png)

*Switch with /model glm-5.3, send hi, and confirm that the model replies.*

## Troubleshooting

| Issue | Check |
| --- | --- |
| 404 or protocol error | Select a Messages group, omit /v1, and turn off full URL mode |
| Requests still use Claude | Activate the provider, save all model mappings, and restart the client |
| 401 or access denied | Check key status and GLM group permissions; a Claude-only group key cannot call GLM |
| Key quota exhausted | Check the key-specific limit in key management; account balance does not override that limit |
