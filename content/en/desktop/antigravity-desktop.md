---
title: "Antigravity Desktop Setup"
seoTitle: "Antigravity Desktop Setup: Connect the Gemini Gateway | CDKAPI"
summary: "Install Antigravity Desktop, configure the CDKAPI Gemini gateway, select a model and send your first message with real screenshots."
keywords: "antigravity desktop, antigravity desktop setup, antigravity config"
icon: brands/antigravity.png
sort: 1
---

# Antigravity Desktop setup

## About the tool

Antigravity Desktop is Google Antigravity’s graphical client for projects, conversations and coding tasks.

- **Projects and conversations**: organize sessions in the sidebar and inspect responses and execution progress.
- **Model selection**: choose a model below the message box.
- **Extensions and controls**: Customizations, automation and permission controls.
- **Platforms**: macOS, Windows and Linux. For the terminal client, see [Antigravity CLI](/en/cli/antigravity).

## 1. Download and open

Download the installer for your operating system from [Antigravity](https://antigravity.google/download/). On macOS, drag the app into Applications; on Windows, follow the installer; on Linux, follow the download instructions.

Complete the app’s first-launch steps and prepare a [CDKAPI API key](/en/guides/api-keys) that supports native Gemini requests.

## 2. Configure CDKAPI

**Desktop and `agy` read the same file.** If you completed the CLI configuration, continue with step 3.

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

## 3. Restart and select a model

Save the file, fully quit Antigravity and reopen it. Click **New Conversation**, then the model name below the input box and select your configured model.

![Antigravity Desktop model menu showing Gemini 4 Carbon, Hydrogen and Neon](/img/guides/antigravity-model-menu.png)

*The local model list is loaded, with Gemini 4 Carbon selected. Your list will be shorter if you configured only one model.*

## 4. Send your first message

Send `hi` and wait for the complete reply.

![Antigravity Desktop showing a successful reply to hi](/img/guides/antigravity-desktop-hi.png)

*An actual conversation through the configured CDKAPI gateway, with the conversation sidebar cropped out.*

Confirm the request time, model and status in [CDKAPI Usage](/en/guides/usage) before working with project files.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Configured model missing | Fully quit and reopen; check `models.list` in the shared file |
| CC Switch changes do not reach Desktop | Use 4.0.45 or later, save and switch to CDKAPI, then fully quit and reopen Desktop |
| 401 or model not found | Enabled key, correct group and model, identical key values |
| CLI works but Desktop does not | Same operating-system user and configuration file; restart Desktop |

[Official guide](https://antigravity.google/docs/getting-started/) · [Antigravity CLI](/en/cli/antigravity)
