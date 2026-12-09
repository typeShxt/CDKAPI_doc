---
title: "Platform Overview"
summary: "Start with no API experience: send your first AI chat, understand keys and credits, learn terminal basics, then connect your coding tools."
icon: compass
sort: 0
---

# What is CDKAPI?

CDKAPI is a unified API gateway connecting AI tools to multiple model providers. Connect coding assistants, your own applications and Agent workflows, then manage keys, quotas and usage costs in one place.

![Business systems, AI applications, agents and developer tools connect to model providers through CDKAPI API Gateway, with centralized keys, quotas and billing](/img/guides/platform-gateway-flow.png)

*One gateway for tools and models. Homepage illustration: application request → CDKAPI gateway → model service.*

## Platform capabilities at a glance

::: cards
- [Usage analytics](/en/guides/usage)：See which models you called, how many tokens you used and what you spent, with time-based usage and cost details.
- [API key management](/en/guides/api-keys)：Create separate keys for tools and projects, choose model groups, set quotas and manage key status.
- [Online top-ups](/en/guides/wallet)：Add account credit when needed, then check transactions and payment status in the console.
- [Enterprise Cloudflare gateway](/en/guides/endpoints)：Connect business systems, AI applications and Agent workflows through one API entry point with centralized model access.
- [Multiple model providers](/en/guides/models)：Compare providers, protocols, pricing and availability in Model Plaza to choose a model for each task.
- [Online Playground](/en/guides/playground)：Chat, generate images and edit them in your browser to try models without installing a client.
:::

## Start here

You do not need to understand APIs or use a terminal to begin. Choose the path that fits you; you do not need to learn every tool at once.

::: cards
- [Beginner guide (recommended)](/en/start/beginner)：No software installation: create an account, understand costs and get your first AI reply in the browser.
- [I have API experience](/en/start/quick-start)：Prepare your account and key, then go straight to client configuration.
- [My first terminal session](/en/start/terminal)：Learn where to type commands and practice before installing coding tools.
- [I need help](/en/faq/general)：Check keys, credits and connection issues, and find your next step.
:::

## What you can do with CDKAPI

Use CDKAPI with compatible clients such as Claude Code, Codex and Gemini CLI, or connect your own applications and Agent workflows through the corresponding API protocols. Billing is based on actual usage. Check current models, base rates and availability on the [website](https://cdkapi.com/models?view=pricing) and in the [console](https://cdkapi.com/dashboard).

Services are available in [supported countries and regions](https://cdkapi.com/legal/supported-regions). Model availability and applicable group pricing can change; confirm your selected group in Model Plaza before sending requests.

![CDKAPI Model Plaza with vendor filters, model cards, pricing and availability](/img/guides/platform-model-plaza.png)

*Browse available models, groups, pricing and service status in Model Plaza.*

## Supported Tools

The three most common command-line tools:

::: cards
- [Claude Code](/en/cli/claude-code)：Anthropic's official command-line tool
- [Codex](/en/cli/codex)：OpenAI's official command-line tool
- [Gemini CLI](/en/cli/gemini-cli)：Google's official command-line tool
:::

These integrations are also documented, each with full configuration and verification steps:

- **Command-line tools**: [CC Switch](/en/cli/cc-switch) (manage every tool below from one window), [Antigravity CLI](/en/cli/antigravity), [Kimi Code](/en/cli/kimi-code), [Grok Build](/en/cli/grok-build), [Cubenceline](/en/cli/cubenceline)
- **Another vendor's model inside Claude Code**: [DeepSeek](/en/cli/deepseek-claude-code), [GLM](/en/cli/glm-claude-code)
- **Official desktop clients**: [Claude Desktop](/en/desktop/claude-desktop), [ChatGPT Desktop](/en/desktop/chatgpt-desktop), [Antigravity Desktop](/en/desktop/antigravity-desktop)
- **Third-party tools**: [Magpie](/en/tools/magpie), [OpenCode CLI](/en/tools/opencode), [DeepSeek Harness · Codex](/en/tools/deepseek-harness), [Cherry Studio](/en/tools/cherry-studio), [OpenClaw](/en/tools/openclaw)
- **Image models**: [gpt-image-2](/en/image-models/gpt-image-2)
- **Structured decisions**: [Jev](/en/tools/jev)

## Advanced reading

[Codex context management: setup and usage](/en/advanced/context-management): the setting itself, its current upstream status, and what to check. The experiment is controlled by OpenAI and is unrelated to CDKAPI routes or groups.

## Having Issues?

Check our [FAQ](/en/faq/general) documentation for more help and solutions.
