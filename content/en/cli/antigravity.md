---
title: "Antigravity CLI Setup"
seoTitle: "Antigravity CLI Setup: Connect to CDKAPI Gemini | CDKAPI"
summary: "Install agy, configure the CDKAPI native Gemini gateway in config.json, check models and verify your first conversation."
keywords: "antigravity cli, antigravity setup, antigravity cli install, antigravity config"
icon: brands/antigravity.png
sort: 5
---

# Antigravity CLI setup

## About the tool

[Antigravity CLI](https://antigravity.google/docs/getting-started/) is Google Antigravity’s terminal coding assistant, launched with `agy`. It can inspect code, edit files and run commands in a project, with interactive sessions, single-prompt output and conversation resumption.

- **Terminal workflow**: work in a project and review requested file and command permissions.
- **Extensions**: MCP, plugins and Skills.
- **Shared configuration**: the CLI and [Antigravity Desktop](/en/desktop/antigravity-desktop) share gateway and model settings.
- **Platforms**: Windows, macOS and Linux; the official installer does not require npm.

## 1. Install agy

**macOS / Linux**

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

**Windows PowerShell**

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

Open a new terminal after installation:

```
agy --version
```

Skip installation if already installed. If the command is missing, check that `~/.local/bin` (macOS / Linux) or `%LOCALAPPDATA%\agy\bin` (Windows) is on PATH.

## 2. Prepare a CDKAPI key

Check native Gemini protocol support in [Model Plaza](https://cdkapi.com/pricing), then create an [API key](/en/guides/api-keys) for the appropriate group. Group names from other platforms do not apply to CDKAPI.

## 3. Configure the gateway and model

### Option 1: CC Switch (recommended)

Install or update [CC Switch](https://github.com/farion1231/cc-switch/releases). This guide uses **4.0.49**; writing the shared configuration requires **4.0.45 or later**.

#### Add CDKAPI

Select **Antigravity** in the sidebar, choose **Direct** mode and click **Add provider**. If CDKAPI already exists, edit its card.

| Field | Value |
| --- | --- |
| Name | `CDKAPI` |
| API URL | `https://www.cdkapi.com` |
| API key | Your CDKAPI key, such as `sk-user-replace-with-your-key` |
| Protocol | **Gemini native (genai)** |

Use the root URL without `/v1` or `/v1beta`.

![CDKAPI provider form with a masked API key, cdkapi.com endpoint and Gemini native protocol](/img/guides/antigravity-ccswitch-form.png)

*Enter your own key and the CDKAPI endpoint, then select Gemini native (genai).*

#### Fetch and select models

Click **Fetch model list**, select the models you need and click **Apply**. This example selects Carbon, Hydrogen and Neon, and allows you to set `gemini-4-carbon` or another selected model as the default. Available models depend on your key's actual results.

![Fetched Gemini models in CC Switch with Carbon, Hydrogen and Neon selected](/img/guides/antigravity-ccswitch-models.png)

*Select models from the fetched list instead of writing the list manually.*

![CC Switch model settings with Hydrogen as default, plus Carbon and Neon](/img/guides/antigravity-ccswitch-model-settings.png)

*The first model is the default. Use the up arrow beside another model to make it the default; this screenshot uses Hydrogen.*

#### Save and switch

Click **Save**, switch to CDKAPI in the provider list and confirm its card shows **In use**.

![CDKAPI marked in use in CC Switch Antigravity Direct mode](/img/guides/antigravity-ccswitch-active.png)

*The active provider supplies the shared CLI and Desktop configuration.*

CC Switch writes `.gemini/config/config.json`; you do not need to enter the JSON below. **Exit the old CLI session and run `agy` again; fully quit and reopen Desktop.** Upgrading CC Switch alone does not apply an existing provider: save and switch to it.

### Option 2: Manual configuration

Use this option to manage the file yourself. If you completed the CC Switch setup, continue to the next step.

#### Open the configuration file

Windows: `%USERPROFILE%\.gemini\config\config.json`

macOS / Linux: `~/.gemini/config/config.json`

Create `.gemini/config` and `config.json` if missing. Back up an existing file and merge only `gateway` and `models`; retain other fields such as `plugins`, `sidecars` and `userSettings`.

#### Add the CDKAPI endpoint and key

Replace both `sk-user-replace-with-your-key` values with **the same CDKAPI API key**:

```json
{
  "gateway": {
    "enabled": true,
    "url": "https://www.cdkapi.com",
    "wireProtocol": "genai",
    "apiKey": "sk-user-replace-with-your-key",
    "customHeaders": {
      "x-goog-api-key": "sk-user-replace-with-your-key"
    }
  },
  "models": {
    "defaultModelId": "gemini-4-carbon",
    "list": [
      {
        "modelId": "gemini-4-carbon",
        "maxTokens": 1048576,
        "maxOutputTokens": 32768,
        "supportsImages": true
      }
    ]
  }
}
```

- **Endpoint**: use the root `https://www.cdkapi.com`, without `/v1` or `/v1beta`. The Cloudflare Enterprise route is `https://www.cdkapi.com`.
- **Protocol**: use Gemini native `genai` and keep `enabled` set to `true`.
- **Model**: this example uses `gemini-4-carbon`. When changing models, update both `defaultModelId` and the `modelId` in `list`, along with the documented context and output limits.

The key stays in this local file; no environment variable is needed. Do not place gateway settings in `~/.gemini/antigravity-cli/settings.json` or commit real credentials to a repository.

## 4. Check models and start

```
agy models
```

Seeing your configured model ID confirms that the list was loaded; it does not verify an upstream request.

Run in your practice directory:

```
agy
```

Send `hi` and wait for a reply. A single-prompt check is also available:

```
agy --print hi
```

Actual CLI session using Gemini 4 Hydrogen:

![Antigravity CLI running Gemini 4 Hydrogen and successfully replying to hi](/img/guides/antigravity-cli-hi.png)

Confirm the matching request in [CDKAPI Usage](/en/guides/usage). For the graphical client, continue with [Desktop setup](/en/desktop/antigravity-desktop).

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Model missing from the list | File path, JSON syntax and `models.list`; restart after saving |
| 401 | Both key values match and the key is complete and enabled |
| Model not found | The key group supports the exact model ID |
| 404 | Root URL has no extra `/v1`; protocol is `genai` |
| Settings not applied | File is `.gemini/config/config.json`; start a new client process |

[Official installation and quickstart](https://antigravity.google/docs/getting-started/) · [Endpoints](/en/guides/endpoints)
