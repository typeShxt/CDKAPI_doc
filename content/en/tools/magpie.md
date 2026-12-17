---
title: "Using Magpie"
seoTitle: "Magpie Guide: Model Switching and Usage Tracking | CDKAPI"
summary: "Connect CDKAPI to Claude Code and Codex, then explore cross-client models, fallback routing, usage tracking and local masking."
keywords: "magpie, magpie api, model switching, usage tracking"
icon: brands/magpie.png
sort: 0
---

# Use Magpie with CDKAPI

## What is Magpie?

Magpie is an open-source local AI gateway and model manager. Add providers in one place and select models for Claude Code, Codex, OpenCode and other installed clients.

![Claude Code, Codex and other clients connect through the Magpie gateway to API keys, subscriptions and local models](/img/guides/magpie-architecture-en.svg)

[Diagram: Magpie official README](https://github.com/yetone/magpie/blob/main/README.md) · [MIT license](/img/guides/magpie-architecture-LICENSE.txt)

- **Central configuration** manages provider URLs, keys and models and writes client settings.
- **Model switching** selects models per client and saves combinations as profiles.
- **Protocol translation** supports Messages, Responses, Chat Completions and Gemini.
- **Platforms** include macOS, Windows and Linux, with desktop, TUI and CLI interfaces.

[Website and downloads](https://usemagpie.ai) · [GitHub](https://github.com/yetone/magpie) · [Official guide](https://usemagpie.ai/docs/start)

## Magpie or CC Switch?

**Choose [CC Switch](/en/cli/cc-switch) for straightforward CDKAPI setup. Choose Magpie when you need a shared gateway, models across clients and fallback routing.**

| Comparison | CC Switch | Magpie |
| --- | --- | --- |
| Focus | Switch provider settings and manage MCP, Skills and prompts | Pool model sources, forward requests, translate protocols and track usage through a local gateway |
| CDKAPI connection | With direct configuration, the client connects to CDKAPI | The client connects to Magpie, which forwards requests to CDKAPI |
| Must stay running? | Usually not for direct configuration; yes when using its proxy | Yes when using the local gateway |

CC Switch also offers proxy features, so their capabilities overlap. Use one configuration manager per client to avoid overwriting each other's settings.

## What makes Magpie useful?

| Your goal | Magpie feature |
| --- | --- |
| Use GPT inside Claude Code | Shared model selection with protocol translation |
| Try a backup when the primary is unavailable | Routing groups with multiple model sources |
| See where requests actually went | Provider, model, status, timing and cache usage records |
| Reduce sensitive content in requests | Optional local masking before transmission |

Start with the connection steps, then enable the features you need.

## 1. Install and open Magpie

Download the installer for your platform from the official website. On macOS / Linux, you can also use the official command:

```bash
curl -fsSL https://usemagpie.ai/install.sh | sh
```

Open Magpie and install your preferred client, such as [Codex](/en/cli/codex) or [Claude Code](/en/cli/claude-code). The **Agents** page detects installed tools.

## 2. Add CDKAPI

Prepare a [CDKAPI API Key](/en/guides/api-keys). Open **Providers → Add provider → Custom provider**.

![Magpie custom provider form with OpenAI Responses and the CDKAPI URL](/img/guides/magpie-custom-provider.png)

*Select OpenAI Responses, enter the base ending in /v1 and paste your own API key.*

For **Codex + GPT Responses**, enter:

| Field | Value |
| --- | --- |
| Name | `CDKAPI` |
| Protocol | **OpenAI Responses** |
| Base URL | `https://www.cdkapi.com/v1` |
| API key | Your CDKAPI key, for example `sk-user-replace-with-your-key` |

Use a Responses base ending in `/v1`. For the Cloudflare Enterprise route, replace the hostname with `cdkapi.com`. See [Endpoints](/en/guides/endpoints).

## 3. Fetch models and select Responses

Click **Fetch models**, select the GPT models you need, then click **Add**.

![Eleven CDKAPI models fetched in Magpie, with gpt-6.2-sol selected](/img/guides/magpie-fetched-models.png)

*The fetched model list. Select the models you want before saving.*

This example selects `gpt-6.2-sol`; choose an ID returned for your key. Responses was selected in the previous step, so no additional protocol command is needed.

If a model is missing, check the key's group and balance, then fetch again.

## 4. Select the model for Codex

On **Agents**, find **Codex** and choose your CDKAPI model. Alternatively, run:

```
magpie codex cdkapi/gpt-6.2-sol
```

![Codex connected through Magpie with GPT-6.2 Sol selected](/img/guides/magpie-connected.png)

*Codex is connected. Restart existing sessions to load the new configuration.*

Keep Magpie running. Open a new terminal session in your project and run:

```bash
codex
```

Send `hi`. After a reply arrives, open **Usage → Requests** in Magpie and select the request.

![Successful Codex request through Magpie to CDKAPI gpt-6.2-sol with status 200](/img/guides/magpie-request-success.png)

*The real hi test returned a reply. Request details show CDKAPI, gpt-6.2-sol and status 200.*

You can also check CDKAPI [Usage logs](/en/guides/usage).

## 5. Use Claude Code

Open **Providers → Add provider → Custom provider**. Fill in the fields, click **Fetch models**, select your Claude models and save.

| Field | Value |
| --- | --- |
| Name | `CDKAPI-Claude` |
| Protocol | **Anthropic compatible (Messages)** |
| Base URL | `https://www.cdkapi.com` |
| API key | A key for your Claude group, such as `sk-user-replace-with-your-key` |

Under **Agents → Claude Code**, select a CDKAPI-Claude model. Once connected, open a fresh terminal, run `claude` and send `hi`.

![Claude Code connected through Magpie with Claude Opus 5.5 selected](/img/guides/magpie-claude-connected.png)

*The selection updates the client configuration and applies to new sessions.*

![Successful Claude Code request to CDKAPI-Claude claude-opus-5-5 with status 200](/img/guides/magpie-claude-request.png)

*The actual hi test: CDKAPI-Claude, claude-opus-5-5 and status 200.*

## 6. Use models across clients

**Claude Code is the client; Claude or GPT is the model it calls.** Open its model picker in **Agents** to choose from your providers. Magpie translates between the client and upstream protocols.

![The Claude Code model picker offers CDKAPI GPT-6.2 Sol](/img/guides/magpie-cross-models.png)

*Opus 5.5 remains selected here. GPT is available in the list; listing a model does not select it.*

Check both the **model and provider** before selecting. Client-specific tools still depend on the chosen model and protocol support.

### API providers and subscriptions together

The **Providers** page accepts API services such as CDKAPI as well as supported subscription accounts. Their models appear in one catalogue, using the selected source's quota and billing. Magpie does not increase a subscription's allowance.

### Local URL and key

The **Agents** page writes settings automatically. For another OpenAI-compatible client on this computer, use:

| Field | Example |
| --- | --- |
| Base URL | `http://127.0.0.1:3425/v1` |
| API key | `magpie`, the local gateway credential |
| Model | `cdkapi/gpt-6.2-sol` |
| Upstream CDKAPI key | Stored in the Magpie provider, separate from the local credential |

Codex auto-configuration may use a dedicated path; keep the address Magpie writes. Remote access requires sharing and gateway-key configuration; follow **Gateway → Connect**.

## 7. Routing groups and backups

**Select a routing group in the client to use its routing policy.** Groups can combine the same model from different providers or different models.

![A custom routing group and an automatically discovered GPT-6.2 Sol group](/img/guides/magpie-routing-groups.png)

*Custom groups use group/…; automatically discovered groups use auto/…. The group name shown is user-chosen, not an availability guarantee.*

1. Add the primary and backup providers and verify their models individually.
2. Open **Routing → Routing groups → New group**, name it and add models.
3. Choose **In order** and place the primary first.
4. Select the group under **Agents** and start a new session.

For example: `CDKAPI Claude → backup provider's Claude`. Eligible failures can move to the next member. A different backup model may change capabilities and cost.

### Automatic groups and waiting

![Routing settings for automatic groups, rate limits, first-token waiting and busy members](/img/guides/magpie-routing-options.png)

*These are the current interface settings, not a recommended preset for every workload.*

- **Automatic groups:** when enabled, matching model names across providers form an `auto/…` group.
- **Waiting for the first token:** configure a deadline; waiting indefinitely does not time out solely because output has not started.
- **All members busy:** controls additional waiting after temporary failures. Requests can still fail when no source is available.

Open a request under **Usage → Requests** and choose **View route** to see its destination. See the [official routing reference](https://github.com/yetone/magpie/blob/main/docs/reference.md#routing-groups).

## 8. Usage and request troubleshooting

Open **Usage → Requests** and filter by model or provider. Inspect tokens, cache hit rate, first-token latency and estimated cost. Open a request for the actual model and status, or export the list as CSV.

![Magpie usage cards show tokens, requests, cost and cache hits for the Claude test](/img/guides/magpie-usage-cards.png)

*Usage from the Claude test. Magpie estimates cost using model prices; CDKAPI usage records determine actual charges.*

Start with the **provider, actual model and status**. Check group membership for an unexpected destination, the provider key for a 401, and client connection settings for requests bypassing Magpie.

## 9. Local masking

Open **Masking → Enable masking**, or adjust it in **Settings → Privacy**. When enabled, detected keys, passwords and tokens are replaced with placeholders before transmission. Personal-information masking is a separate option.

![Magpie masking page shows masking is off and offers an enable button](/img/guides/magpie-masking.png)

*Masking is not enabled in this screenshot. Once enabled, this page shows processing records.*

## Already using CC Switch?

Open **Providers → Add provider → Import**, review existing entries and import the ones you need. Then select models under **Agents**. Avoid having both tools repeatedly overwrite the same client configuration.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Client missing from Agents | Install the client and reopen Magpie |
| Model fetch fails or returns 401 | Verify the full enabled API key and Base URL |
| Model unavailable or quota exhausted | Check the CDKAPI key's group, model permissions and limit |
| Local gateway connection fails | Keep Magpie running and check gateway status |
| Old settings remain after switching | Start a new session and check whether another configuration manager rewrote the settings |

See the [official command reference](https://github.com/yetone/magpie/blob/main/docs/reference.md) for more commands.
