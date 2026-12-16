---
title: "Codex, Claude Code and Cursor"
summary: "Point common AI tools at this platform."
sort: 0
---

# Codex, Claude Code and Cursor

The gateway serves `/v1/responses` (used by Codex), `/v1/messages` (used by Claude Code) and `/v1/chat/completions` (used by most editors).

::: tip
The settings below come from each tool's own documentation and can differ between tool versions. On the gateway side, the matching routes are confirmed to exist.
:::

## Claude Code

```bash
export ANTHROPIC_BASE_URL="https://www.cdkapi.com"
export ANTHROPIC_AUTH_TOKEN="sk-YOUR_KEY"
claude
```

Do not add `/v1` to `ANTHROPIC_BASE_URL`.

## Codex

Add a custom provider in `~/.codex/config.toml`:

```toml
model = "MODEL_NAME"
model_provider = "cdkapi"

[model_providers.cdkapi]
name = "CDKAPI"
base_url = "https://www.cdkapi.com/v1"
env_key = "CDKAPI_API_KEY"
wire_api = "responses"
```

```bash
export CDKAPI_API_KEY="sk-YOUR_KEY"
```

## Cursor

On the Models settings page, enable a custom OpenAI API key, override the Base URL with `https://www.cdkapi.com/v1`, then enter your key and model name.
