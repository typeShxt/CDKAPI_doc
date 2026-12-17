---
title: "Claude Desktop Setup"
seoTitle: "Claude Desktop Setup: Connect Claude Desktop to CDKAPI"
summary: "Add CDKAPI to Claude Desktop with CC Switch: prepare an API key, fetch the available Claude models, switch profiles and restart, then check your usage."
keywords: "claude desktop, claude desktop setup, claude desktop config"
icon: brands/claude-color.svg
sort: 0
---

# Connect Claude Desktop to CDKAPI

## About the tool

**Purpose**: [Claude Desktop](https://claude.com/download) is Anthropic’s desktop client for conversations, files and coding tasks.

**Key features**:

- **Code workspace**: work in a project folder and review file changes.
- **Parallel sessions**: keep separate tasks and projects organized.
- **Extensions**: connect MCP tools, Skills and plugins.

**Platforms**: macOS, Windows and Linux Beta. This guide configures a CDKAPI gateway through CC Switch. Available gateway-mode features depend on your client. See the [official desktop documentation](https://code.claude.com/docs/en/desktop).

## 1. Prepare the apps and key

Install and open [Claude Desktop](https://claude.com/download) and [CC Switch](https://github.com/farion1231/cc-switch). Prepare a [CDKAPI API key](/en/guides/api-keys) whose group supports Claude models and permits this client.

**Claude Desktop** and **Claude Code** are separate entries in CC Switch and require separate provider setup.

## 2. Add CDKAPI

Select **Claude Desktop → Add provider**, search for `CDKAPI`, and select the preset.

![CDKAPI preset under Claude Desktop in CC Switch](/img/guides/desktop-preset.jpg)

*Check that the header says Claude Desktop, then select CDKAPI.*

Enter your **API key** (`sk-user-example` is a non-working placeholder), set the endpoint to `https://www.cdkapi.com`, and select **Direct** access.

## 3. Fetch models and save

Click **Fetch model list**, select Claude models supported by your key group, and click **Add**. Remove preset model IDs that are absent from the fetched list. Enable `1M` only when supported by both the model and your group.

![Claude Desktop endpoint, direct access and fetch-model control](/img/guides/desktop-models.jpg)

*Use the root endpoint and fetch models instead of typing their IDs.*

## 4. Switch and restart Claude Desktop

Return to the provider list and confirm CDKAPI is **In use**. If it is not active, switch to it.

![CDKAPI enabled for Claude Desktop in CC Switch](/img/guides/desktop-active.jpg)

*The header shows Direct CDKAPI and the provider card shows In use.*

Choose **Quit Claude** from the app menu (Exit on Windows), then reopen it. Closing only the window may keep the old configuration loaded.

If the custom inference gateway welcome page appears, click **Continue**.

![Claude Desktop custom inference gateway welcome screen](/img/guides/desktop-welcome.jpg)

*This page confirms that Desktop has read the local gateway configuration.*

## 5. Start a session

Open **Code**, create a session, use the folder button below the prompt to select an empty practice folder, and choose a fetched model.

Type `hi`, send it, and wait for a reply.

![Claude Desktop responds to hi using Fable 5](/img/guides/desktop-success.jpg)

*A completed reply verifies a real model conversation.*

## 6. Check usage

Open CDKAPI [Usage analytics → Logs](https://cdkapi.com/usage-logs/common) and match the time, model and key. The client may make additional requests for connection checks or session naming. Even a short prompt can include substantial context and cache writes; use the logs to check actual charges.

![Example Fable 5 usage records from Claude Desktop](/img/guides/desktop-usage.jpg)

*Check input, output, cache usage and charges rather than estimating cost from prompt length alone.*

## Troubleshooting

| Issue | Action |
| --- | --- |
| No Claude Desktop entry | Update CC Switch and select its desktop-client entry |
| Still using the official account mode | Confirm CDKAPI is in use, quit Desktop completely, and reopen |
| Empty model list | Check key, group and endpoint, then fetch again; manual entry is a fallback |
| Model unavailable or 401 | Check key status, model ID and whether the group permits Desktop |
| 404 | Use the Anthropic Messages-compatible root endpoint, not `/v1/responses` |

This route uses native Claude models. Other models such as GPT require separate protocol conversion or model mapping; changing the model name alone is insufficient.
