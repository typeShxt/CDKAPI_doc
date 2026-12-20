---
title: "平台介绍"
seoTitle: "AI API 中转站：一个 Key 调用多模型 | CDKAPI"
summary: "CDKAPI 是 AI API 中转站：一个 Key 调用 Claude、GPT、Gemini 等模型，统一管理密钥、额度与计费，从零基础教程开始接入。"
keywords: "中转站，api中转站，ai中转站，中转站api，大模型中转站，ai api 中转站"
icon: compass
sort: 0
---

# CDKAPI 是什么？

CDKAPI 是 AI API 中转站。用一套地址和密钥接入 Claude、GPT、Gemini 等 AI 模型，编程助手、自己的应用、Agent 工作流都走同一个入口，密钥、额度和用量统一管理。

![CDKAPI 官网首页：海量模型，可信供应](/img/guides/platform-gateway-flow.png)

*CDKAPI 官网首页：一个密钥调用 GPT、Claude、Gemini 等 AI 模型。*

::: links
- [官网](https://cdkapi.com)
- [QQ 群](https://qm.qq.com/q/3ObWBrDHWo)
- [TG 群](https://t.me/cdkcom)
:::

## 平台能做什么

::: cards
- [用量统计](/zh/guides/usage)：每笔请求的模型、Token 和费用，按时间查。
- [密钥管理](/zh/guides/api-keys)：按工具或项目分开建 Key，可限定模型分组和额度。
- [在线充值](/zh/guides/wallet)：控制台充值，交易记录和到账状态可查。
- [企业级 Cloudflare 网关](/zh/guides/endpoints)：统一入口接业务系统、应用和 Agent 工作流。
- [多模型接入](/zh/guides/models)：在模型广场对比厂商、协议、价格和可用状态。
:::

## 从哪里开始

按自己的情况选一条：

::: cards
- [零基础入门（推荐）](/zh/start/beginner)：不装软件，注册后在网页里发出第一条消息。
- [已有接入经验](/zh/start/quick-start)：直接准备账户和密钥，再配客户端。
- [第一次用终端](/zh/start/terminal)：先认命令行，再装编程工具。
- [遇到问题](/zh/faq/general)：查密钥、额度和连接。
:::

## 可以接入什么

Claude Code、Codex、Gemini CLI 等兼容客户端可以直接用，自己的应用按对应协议接入。按实际用量计费，当前模型、基础价格和可用状态见[官网](https://cdkapi.com/models?view=pricing)和[控制台](https://cdkapi.com/dashboard/overview)。

服务仅面向[支持的国家和地区](https://cdkapi.com/regions)。分组价格和模型可用状态会变化，调用前在模型广场核对所选分组。

![CDKAPI 模型广场的厂商筛选、模型卡片、价格与可用状态](/img/guides/platform-model-plaza.png)

*按厂商或分组筛选，卡片上直接标出分组、倍率和每百万 token 单价。*

## 支持的工具

常用的三个命令行工具：

::: cards
- [Claude Code](/zh/cli/claude-code)：Anthropic 官方命令行工具
- [Codex](/zh/cli/codex)：OpenAI 官方命令行工具
- [Gemini CLI](/zh/cli/gemini-cli)：Google 官方命令行工具
:::

其他接入方式：

- **命令行工具**：[CC Switch](/zh/cli/cc-switch)、[Antigravity CLI](/zh/cli/antigravity)、[Kimi Code](/zh/cli/kimi-code)、[Grok Build](/zh/cli/grok-build)
- **在 Claude Code 里换别家模型**：[DeepSeek](/zh/cli/deepseek-claude-code)、[GLM](/zh/cli/glm-claude-code)
- **桌面客户端**：[Claude Desktop](/zh/desktop/claude-desktop)、[ChatGPT Desktop](/zh/desktop/chatgpt-desktop)、[Antigravity Desktop](/zh/desktop/antigravity-desktop)
- **第三方工具**：[Magpie](/zh/tools/magpie)、[OpenCode CLI](/zh/tools/opencode)、[DeepSeek Harness · Codex](/zh/tools/deepseek-harness)、[Cherry Studio](/zh/tools/cherry-studio)、[OpenClaw](/zh/tools/openclaw)、[WorkBuddy](/zh/tools/workbuddy)
- **绘图模型**：[gpt-image-2](/zh/image-models/gpt-image-2)
- **结构化决策**：[Jev](/zh/tools/jev)

## 进阶阅读

[Codex 上下文管理](/zh/advanced/context-management)：配置写法、当前状态和排查顺序。

## 遇到问题？

其余问题见[常见问题](/zh/faq/general)。
