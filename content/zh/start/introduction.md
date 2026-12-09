---
title: "平台介绍"
summary: "CDKAPI 是一个 AI API 网关：一个 API Key 即可调用 Claude、GPT、Gemini 等模型。从零基础教程开始，认识密钥、额度与终端，再接入编程工具。"
icon: compass
sort: 0
---

# CDKAPI 是什么？

CDKAPI 是连接 AI 工具与多家模型的统一 API 网关。无论是编程助手、自有应用还是 Agent 工作流，都可以通过 CDKAPI 接入模型，在一个平台管理密钥、额度与使用费用。

![业务系统、AI 应用、智能体和开发工具通过 CDKAPI API Gateway 接入多家模型，网关统一管理密钥、额度与计费](/img/guides/platform-gateway-flow.png)

*一个入口，连接工具与模型。首页流转示意：应用请求 → CDKAPI 网关 → 模型服务。*

## 平台能力，一目了然

::: cards
- [用量统计](/zh/guides/usage)：调用了什么模型、用了多少 Token、花了多少钱，按时间查看用量与费用明细。
- [密钥管理](/zh/guides/api-keys)：为不同工具和项目创建独立 Key，选择模型分组、设置额度并管理启用状态。
- [在线充值](/zh/guides/wallet)：按需补充账户余额，在控制台完成充值、查询交易记录与到账情况。
- [企业级 Cloudflare 网关](/zh/guides/endpoints)：通过统一 API 入口连接业务系统、AI 应用与 Agent 工作流，集中管理模型接入。
- [多模型接入](/zh/guides/models)：在模型广场对比厂商、协议、价格与可用状态，为不同任务选择合适的模型。
- [在线 Playground](/zh/guides/playground)：无需安装客户端，在网页中对话、生成和编辑图片，快速体验模型能力。
:::

## 第一次来 从这里开始

不懂 API、不会用终端也没关系。先选一条适合自己的路线，不需要一次学完所有工具。

::: cards
- [零基础入门（推荐）](/zh/start/beginner)：不用安装软件，从注册、认识费用到在网页里收到第一条 AI 回复。
- [我已有接入经验](/zh/start/quick-start)：快速完成账户和密钥准备，直接进入客户端配置。
- [第一次使用终端](/zh/start/terminal)：认识命令行，练习输入命令，再开始安装编程工具。
- [遇到问题了](/zh/faq/general)：检查密钥、额度和连接问题，找到下一步该做什么。
:::

## CDKAPI 可以做什么

你可以在 Claude Code、Codex、Gemini CLI 等兼容客户端中使用 CDKAPI，也可以按对应 API 协议接入自己的应用和 Agent 工作流。平台按实际使用量计费，当前模型、基础价格与可用状态可在[官网](https://cdkapi.com/models?view=pricing)和[控制台](https://cdkapi.com/dashboard)查看。

服务面向[支持的国家和地区](https://cdkapi.com/legal/supported-regions)。模型可用性和适用分组价格可能变化，请在调用前核对模型广场中的所选分组。

![CDKAPI 模型广场的厂商筛选、模型卡片、价格与可用状态](/img/guides/platform-model-plaza.png)

*在模型广场查看可用模型、分组、价格与服务状态。*

## 支持的工具

最常用的三个命令行工具：

::: cards
- [Claude Code](/zh/cli/claude-code)：Anthropic 官方命令行工具
- [Codex](/zh/cli/codex)：OpenAI 官方命令行工具
- [Gemini CLI](/zh/cli/gemini-cli)：Google 官方命令行工具
:::

此外还有这些接入方式，每篇都给出完整的配置步骤和验证方法：

- **命令行工具**：[CC Switch](/zh/cli/cc-switch)（在一个界面里管好下面这些工具的配置）、[Antigravity CLI](/zh/cli/antigravity)、[Kimi Code](/zh/cli/kimi-code)、[Grok Build](/zh/cli/grok-build)、[Cubenceline](/zh/cli/cubenceline)
- **在 Claude Code 里换用别家模型**：[DeepSeek](/zh/cli/deepseek-claude-code)、[GLM](/zh/cli/glm-claude-code)
- **官方桌面客户端**：[Claude Desktop](/zh/desktop/claude-desktop)、[ChatGPT Desktop](/zh/desktop/chatgpt-desktop)、[Antigravity Desktop](/zh/desktop/antigravity-desktop)
- **第三方工具**：[Magpie](/zh/tools/magpie)、[OpenCode CLI](/zh/tools/opencode)、[DeepSeek Harness · Codex](/zh/tools/deepseek-harness)、[Cherry Studio](/zh/tools/cherry-studio)、[OpenClaw](/zh/tools/openclaw)
- **绘图模型**：[gpt-image-2](/zh/image-models/gpt-image-2)
- **结构化决策**：[Jev](/zh/tools/jev)

## 进阶阅读

[Codex 上下文管理：开启方法与使用说明](/zh/advanced/context-management)：配置写法、官方当前状态与排查顺序。该实验由 OpenAI 控制，与 CDKAPI 的线路和分组无关。

## 遇到问题？

查看 [常见问题](/zh/faq/general) 文档，获取更多帮助和解决方案。
