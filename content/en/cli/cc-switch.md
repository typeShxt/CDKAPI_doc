---
title: "Import & Switch with CC Switch"
seoTitle: "CC Switch: Import Claude Code, Codex and Gemini Configs | CDKAPI"
summary: "Import Claude Code, Codex and Gemini profiles from the CDKAPI dashboard with CC Switch: set a default model, confirm the protocol, then verify a request."
keywords: "cc switch, cc switch install, cc switch setup, codex cc switch, claude code switch"
icon: brands/cc-switch.png
sort: 0
---

# Connect CDKAPI with CC Switch

## About the tool

**Purpose**: [CC Switch](https://github.com/farion1231/cc-switch) is a desktop configuration manager for Claude Code, Codex, Gemini CLI, OpenCode and other AI tools.

**Key features**:

- **Provider management**: edit endpoints, keys and models using presets or custom configuration.
- **Switching**: change providers for supported clients; OpenCode providers can coexist.
- **Workflow management**: manage MCP, Skills, prompts and sessions for supported tools.
- **Connection modes**: local routing, failover and aggregation are available for selected clients.

**Platforms**: Windows, macOS and Linux desktop apps. Install the target CLI separately. This guide covers CDKAPI import and direct connections.

## Official addresses and downloads

| Purpose | Address |
| --- | --- |
| Website | [ccswitch.io](https://ccswitch.io) |
| GitHub repository | [github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch) |
| Installers | [Latest release](https://github.com/farion1231/cc-switch/releases/latest) |

::: warning
### Check the address {.ignore-header}

The repository description states that **ccswitch.io is the only official website**. CC Switch holds the API keys for every client you manage with it, and a build from a lookalike site can send them elsewhere. Download from the two addresses above and nowhere else.
:::

The release page has one installer per platform; take the one that matches your machine:

| System | What to download |
| --- | --- |
| Windows | `.msi` to install, or `-Portable.zip` to run without installing. Pick the `arm64` file on ARM hardware |
| macOS | `.dmg`, then drag the icon into Applications |
| Linux | `.deb` (Debian / Ubuntu), `.rpm` (Fedora / RHEL) or `.AppImage` (any distribution; mark it executable after downloading) |

Files ending in `.sig` are signatures — you do not need them. Open CC Switch once after installing, then come back to the browser for the import below.

## Before you start

**Use Responses for GPT models.** The configuration below uses this protocol.

Install [CC Switch](https://github.com/farion1231/cc-switch) and your client: [Claude Code](/en/cli/claude-code), [Codex](/en/cli/codex), or [Gemini CLI](/en/cli/gemini-cli). Prepare an [API key](/en/guides/api-keys) and available balance.

For OpenCode, use the [OpenCode + CC Switch walkthrough](/en/tools/opencode). The steps below use Codex.

## 1. Import from CDKAPI

Open [API keys](https://cdkapi.com/keys), click **Import CC-Switch** on your key card, and select **Codex**. Allow the browser to open CC Switch and confirm the import.

![CDKAPI dialog for choosing a CC Switch import target](/img/guides/cc-switch-import.png)

*Select your installed client. Import links contain your key; do not share them.*

## 2. Find the CDKAPI configuration

Select **Codex** in the CC Switch sidebar, find **CDKAPI Codex**, and click the pencil icon.

![CDKAPI Codex card in the CC Switch Codex page](/img/guides/cc-switch-providers.jpg)

*The pencil edits the configuration; the triangle switches providers.*

## 3. Set the default model

Check the request URL is `https://www.cdkapi.com/v1`. Set **Default model** to a full model ID supported by your key group; see the [model plaza](https://cdkapi.com/pricing).

![Default model field in the CC Switch editor](/img/guides/cc-switch-model.jpg)

*Choose a model available to your group; the screenshot is an example.*

Claude Code and Gemini imports use `https://www.cdkapi.com` without `/v1`. For another route, see [endpoints](/en/guides/endpoints).

## 4. Check the protocol and save

Expand **Advanced options**. For direct Codex connections, select **Responses (native)** as the **Upstream format**, then click **Save**.

![Native Responses upstream format in CC Switch advanced options](/img/guides/cc-switch-protocol.jpg)

*Use Responses (native) for direct Codex connections.*

## 5. Switch and start

Return to the list, click **Switch** on the CDKAPI card, and check that it shows **In use**. Exit existing CLI sessions, open a new terminal, and start the client:

```bash
codex
```

Send “Reply only: connection successful.” After receiving a reply, check the matching request in [Consumption details](https://cdkapi.com/usage-logs/common).

## Common questions

| Question | Answer |
| --- | --- |
| Import does nothing? | Open CC Switch manually, then check whether the browser blocked the external app |
| Still using the old service? | Confirm CDKAPI is in use for the correct client, restart the CLI, and check for environment variables overriding the configuration |
| 401 or unavailable model? | Check key status, balance, group, and model ID; see [key management](/en/guides/api-keys) |

If import is unavailable, follow the manual setup in the client guide. Back up existing service settings before replacing them.

For desktop tools, see the [Claude Desktop](/en/desktop/claude-desktop) and [DeepSeek Harness](/en/tools/deepseek-harness) walkthroughs.
