---
title: "Codex、Claude Code 与 Cursor"
summary: "把常见 AI 工具指向本平台。"
sort: 0
---

# Codex、Claude Code 与 Cursor

网关提供 `/v1/responses`（Codex 使用）、`/v1/messages`（Claude Code 使用）和 `/v1/chat/completions`（多数编辑器使用）。

::: tip
以下配置项来自各工具自身的文档，工具版本不同可能有差异；网关一侧已确认存在对应路由。
:::

## Claude Code

```bash
export ANTHROPIC_BASE_URL="https://www.cdkapi.com"
export ANTHROPIC_AUTH_TOKEN="sk-YOUR_KEY"
claude
```

`ANTHROPIC_BASE_URL` 不要带 `/v1`。

## Codex

在 `~/.codex/config.toml` 中添加自定义供应商：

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

在设置的模型页面，开启自定义 OpenAI API Key，并把 Base URL 覆盖为 `https://www.cdkapi.com/v1`，再填入密钥和模型名称。
