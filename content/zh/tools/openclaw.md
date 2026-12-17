---
title: "OpenClaw 配置"
seoTitle: "OpenClaw 配置：接入 CDKAPI | CDKAPI"
summary: "安装 OpenClaw 并接入 CDKAPI：创建 Telegram Bot、获取 CDKAPI API Key、写入模型与 Base URL 配置，完成 Bot 配对并跑通第一条消息。"
keywords: "openclaw，openclaw 安装，openclaw 配置，openclaw gateway，openclaw ai"
icon: brands/openclaw-color.svg
sort: 4
---

# OpenClaw 配置

## 项目介绍

**项目定位**：[OpenClaw](https://openclaw.ai/) 是运行在自己设备上的开源 AI 助手，可通过 Telegram、Discord、WhatsApp 等聊天渠道接收任务并调用工具。

**核心特色**：

- **多渠道使用**：在常用聊天应用中与同一个助手交流，支持私聊与群聊场景。
- **持久记忆**：跨会话保留偏好和项目上下文，方便持续处理事务。
- **执行任务**：可读写文件、运行命令和操作浏览器，并按需配置工具权限。
- **模型与扩展**：支持托管模型、本地模型、Skills 和插件，可连接 CDKAPI。

**平台支持**：可运行于 macOS、Windows 和 Linux。本教程以 Linux / macOS 为例，介绍 CDKAPI 模型配置与 Telegram 配对。

## 开始前

::: warning
仅支持 CDKAPI 的**非 Max 分组**。
:::

::: info
### Base URL 与线路 {.ignore-header}

本文统一使用 API 地址 `https://www.cdkapi.com`。OpenAI 兼容客户端（如 Codex）的 Base URL 需要在所选端点后加 `/v1`；Claude Code、Gemini CLI 使用根地址。详见[API 线路与 Base URL 配置](/zh/guides/endpoints)。
:::

---

## 一、安装

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

:::: steps
::: step 安全声明 → Yes
![OpenClaw 安装前的免责声明提示](/img/openclaw/01-disclaimer.png)

*安全声明*
:::

::: step Setup mode → QuickStart
![选择设置模式](/img/openclaw/02-setup-mode.png)

*QuickStart*
:::

::: step Model provider → Skip for now
CDKAPI 稍后通过配置文件接入,这里跳过。

![快速开始中跳过模型供应商配置](/img/openclaw/03-quickstart-skip-provider.png)

*Skip provider*
:::
::::

---

## 二、配置 Telegram Bot

:::: steps
::: step Channel 选 Telegram (Bot API)
![选择 Telegram 作为消息频道](/img/openclaw/04-channel-telegram.png)

*Telegram channel*
:::

::: step Default model 保持默认
直接回车，下一步会配置 CDKAPI 模型。

![设置默认模型](/img/openclaw/05-default-model.png)

*默认模型*
:::

::: step 到 @BotFather 创建 Bot
在 Telegram 搜索 **@BotFather**,发送 `/newbot`,根据提示起名(Display Name + username,username 必须以 `bot` 结尾)。

![在 BotFather 中发送 /newbot 创建机器人](/img/openclaw/06-bot-newbot.png)

*/newbot*

完成后 BotFather 返回 HTTP API Token(`数字:字符串`),**保管好,泄露后任何人都能控制你的 Bot**。

![复制 BotFather 生成的机器人 Token](/img/openclaw/07-bot-token.png)

*Bot Token*

把 Token 粘回 OpenClaw 向导。
:::

::: step Web Search → Skip
向导最后一步,先跳过。装完后会回到终端,OpenClaw 已在后台启动 Gateway。

![跳过 Web 搜索配置](/img/openclaw/08-web-search-skip.png)

*Skip Web Search*
:::
::::

---

## 三、获取 CDKAPI API Key

在 [API Key 页](https://cdkapi.com/keys)创建 Key，选择 **非 Max 分组**，复制密钥用于下一步。

![创建 CDKAPI 密钥](/img/guides/create-api-key.png)

*选择非 Max 分组，并确认支持要使用的模型。*

## 四、写入 OpenClaw 配置

编辑 `~/.openclaw/openclaw.json`。如果文件里还没有 `models` / `agents` 字段就直接追加;已经有就把下面的 `providers` 和 `defaults` 合并进去(`models.mode: "merge"` 会自动跟其他源合并)。**记得把 `apiKey` 换成你自己的**,macOS 把 `workspace` 改成 `/Users/你的用户名/.openclaw/workspace`。

::: info
### 先确认模型和分组 {.ignore-header}

下方示例使用 `claude-opus-5-5` 和 `gpt-6.1-sol`，已于 **2026-11-02** 核对[公开模型目录](https://cdkapi.com/models)。实际使用前，请在登录后的[模型广场](https://cdkapi.com/pricing)确认模型、密钥所属分组和接入协议匹配：Claude 使用 `anthropic-messages`，GPT 使用 `openai-responses`。这些示例不保证对所有密钥开放。
:::

```json
{
  "models": {
    "mode": "merge",
    "providers": {
      "cdkapi": {
        "baseUrl": "https://www.cdkapi.com",
        "apiKey": "sk-user-替换成你自己的-key",
        "api": "anthropic-messages",
        "models": [
          {
            "id": "claude-opus-5-5",
            "name": "Claude Opus 5.5 (CDKAPI)",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "cost": {
              "input": 4,
              "output": 20,
              "cacheRead": 0.2,
              "cacheWrite": 5
            },
            "contextWindow": 200000,
            "maxTokens": 32000
          }
        ]
      },
      "cdkapi-codex": {
        "baseUrl": "https://www.cdkapi.com/v1",
        "apiKey": "sk-user-替换成你自己的-key",
        "api": "openai-responses",
        "models": [
          {
            "id": "gpt-6.1-sol",
            "name": "GPT-6.1 Sol (CDKAPI)",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "cost": {
              "input": 0,
              "output": 0,
              "cacheRead": 0,
              "cacheWrite": 0
            },
            "contextWindow": 200000,
            "maxTokens": 32000
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "cdkapi-codex/gpt-6.1-sol"
      },
      "models": {
        "cdkapi/claude-opus-5-5": {
          "alias": "opus"
        },
        "cdkapi-codex/gpt-6.1-sol": {
          "alias": "codex",
          "params": {
            "reasoning": {
              "effort": "medium"
            }
          }
        }
      },
      "workspace": "/root/.openclaw/workspace",
      "contextPruning": {
        "mode": "cache-ttl",
        "ttl": "1h"
      },
      "compaction": {
        "mode": "safeguard"
      },
      "typingMode": "instant",
      "heartbeat": {
        "every": "1h"
      },
      "maxConcurrent": 4,
      "subagents": {
        "maxConcurrent": 8
      }
    }
  }
}
```

这里的 `contextWindow: 200000` 和 `maxTokens: 32000` 是保守的本地配置上限，不代表模型提供方的最大能力。模型能力可参考 [Claude Opus 5.5 文档](https://platform.claude.com/docs/en/models/opus-5-5/overview)和 [GPT-6.1 Sol 文档](https://developers.openai.com/api/docs/models/gpt-6.1-sol)。

`cost` 字段仅供 OpenClaw 本地估算；GPT 示例中的 `0` 是占位值，不代表免费。实际费用取决于所用分组等计费条件，以 CDKAPI 控制台用量和扣费记录为准。

注意 Codex 的 `baseUrl` 必须带 `/v1`,Claude 不带。两个 provider 的 `alias` 决定了 Telegram 里用 `/models opus` / `/models codex` 切换的别名。要加更多 Claude 版本(如 Sonnet),往 `cdkapi.models[]` 数组追加同样结构的对象,再到 `agents.defaults.models` 给它分配 alias 即可。

重启网关让配置生效:

```
openclaw gateway restart
```

---

## 五、Bot 配对并测试

:::: steps
::: step 在 Bot 中发 /start
Bot 第一次收到消息时还没绑定主人,会回复一段 Pairing Code 和一行待执行命令。

![输入配对码完成绑定](/img/openclaw/09-pairing-code.png)

*Pairing code*
:::

::: step 本机执行 approve
复制 Bot 给出的命令,在你本机(OpenClaw 所在机器)的终端执行:

```
openclaw pairing approve telegram SX...
```

成功后 Bot 就和本机 OpenClaw 完成绑定,之后这个 Telegram 账号发的消息都会被处理。
:::

::: step 切模型并发消息
回到 Telegram,在 Bot 里:

- `/new` —— 开一个干净的新会话
- `/models opus` —— 切到 Claude(等同 `/models cdkapi/claude-opus-5-5`)
- `/models codex` —— 切到 Codex
- 发任意消息测试

![在 Telegram 中与机器人对话](/img/openclaw/10-telegram-chat.png)

*Telegram 对话*
:::
::::
