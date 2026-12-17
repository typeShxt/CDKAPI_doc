---
title: "Kimi · Kimi Code Setup"
seoTitle: "Kimi Code Setup: Use Kimi Models in Kimi Code | CDKAPI"
summary: "Connect CDKAPI Kimi models to Kimi Code using CC Switch or a TOML configuration file with the Messages protocol."
keywords: "kimi code, kimi code setup, kimi code install, kimi api"
icon: brands/kimi-color.svg
sort: 6
---

# Use Kimi in Kimi Code

## About the tool

**Purpose**: Kimi Code is Moonshot AI's coding assistant for reading projects, editing files and running commands in a terminal.

**Key features**: project and tool context, interactive terminal sessions, and custom model providers.

**Platforms**: macOS, Linux and Windows.

## 1. Install Kimi Code

Already installed? Run `kimi --version`. If it prints a version, continue to the next step.

### macOS / Linux

Open a terminal and run the official installer:

```bash
curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash
```

### Windows

Install [Git for Windows](https://gitforwindows.org/) first, keeping its default location. Kimi Code uses the included Git Bash to run commands.

Open **PowerShell** and run:

```powershell
irm https://code.kimi.com/kimi-code/install.ps1 | iex
```

### Check the installation

Reopen your terminal or PowerShell, then run:

```
kimi --version
```

A version number confirms installation. If `kimi` is not found, reopen the terminal first, then check the installer's PATH instructions if needed. These commands follow the [official Kimi installation guide](https://platform.kimi.com/docs/guide/kimi-code-cli).

Next, configure your CDKAPI model and key before starting Kimi Code.

## 2. Prepare a model and key

Create a [CDKAPI API key](/en/guides/api-keys). Search for `kimi-k3.1-pro` in the [Model Plaza](https://cdkapi.com/pricing). The example group currently supports **Messages**, so use **Anthropic Messages** below. Check the card's group info for the protocols it actually supports.

## 3. Configure the model

### Option A: CC Switch (recommended)

Open **CC Switch → Kimi Code → Add provider**, search for **CDKAPI**, and enter your key.

| Setting | Value |
| --- | --- |
| API URL | `https://www.cdkapi.com` |
| API format | **Anthropic Messages** |
| Model ID | `kimi-k3.1-pro` |

![CDKAPI endpoint and Anthropic Messages settings in CC Switch for Kimi Code](/img/guides/kimi-ccs-endpoint.jpg)

*Do not append /v1. Change the preset protocol to Anthropic Messages.*

Remove unused preset models. Click **Fetch model list** and select the Kimi model. If it is missing, use **Add manually** with the exact ID from the Model Plaza. Save the provider and select it as the active configuration.

![Kimi model list, fetch button and TOML configuration preview](/img/guides/kimi-ccs-config.jpg)

*The screenshot uses a placeholder key. Use your own key and match the model's provider to the provider entry.*

### Option B: Edit the configuration file

Create or open `~/.kimi-code/config.toml` (`%USERPROFILE%\.kimi-code\config.toml` on Windows). Back up existing settings and merge these entries. Replace the placeholder key:

```toml
default_model = "cdkapi/kimi-k3.1-pro"

[providers.cdkapi]
type = "anthropic"
base_url = "https://www.cdkapi.com"
api_key = "sk-user-example"

[models."cdkapi/kimi-k3.1-pro"]
provider = "cdkapi"
model = "kimi-k3.1-pro"
max_context_size = 1048576
capabilities = ["tool_use"]
```

`default_model` refers to the model entry name; `model` is the ID sent to CDKAPI. `type = "anthropic"` selects the protocol, not the model brand. See the [official configuration reference](https://www.kimi.com/code/docs/kimi-code-cli/configuration/config-files.html).

## 4. Start a conversation

Open a terminal in your project and run:

```
kimi
```

Use `/model` to select the CDKAPI Kimi model, then send `hi`. After receiving a reply, check the model and request in [CDKAPI usage analytics](https://cdkapi.com/usage-logs/common).

![Kimi Code terminal using kimi-k3 with a successful reply to hi](/img/guides/kimi-code-chat.png)

*Confirm kimi-k3 is selected and send hi to verify the connection.*

## Troubleshooting

| Issue | Check |
| --- | --- |
| 404 or protocol mismatch | Use Anthropic Messages and an endpoint without /v1 for this example |
| Model missing | Save the model, match provider names, and run `kimi doctor` to check configuration |
| 401 or access denied | Check key status, balance and group permissions |

Enter the CDKAPI key in the custom provider; it does not log you into a Kimi account. Provider-specific capabilities vary; see [Kimi provider documentation](https://www.kimi.com/code/docs/kimi-code-cli/configuration/providers.html).
