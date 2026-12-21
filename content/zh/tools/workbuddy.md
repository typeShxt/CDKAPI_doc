---
title: "WorkBuddy 接入配置"
seoTitle: "WorkBuddy 自定义模型配置 | CDKAPI"
summary: "在 WorkBuddy 桌面端添加 CDKAPI 自定义模型：填写接口地址、密钥和模型名，完成首次对话与文件工具验证，并排查鉴权失败、模型不可用等问题。"
keywords: "workbuddy，workbuddy 腾讯，workbuddy api，workbuddy 自定义模型，workbuddy 配置，codebuddy"
icon: brands/workbuddy.svg
sort: 6
---

# WorkBuddy 接入 CDKAPI

## 项目介绍

**项目定位**：WorkBuddy 是桌面端 AI 助手，支持添加自定义模型。本教程把它接到 CDKAPI，并完成一次可用性验证。

**接入方式**：WorkBuddy 的自定义模型走 OpenAI 兼容的 Chat Completions 协议，接口地址只填到 `/v1`，客户端会自动补上 `/chat/completions`。

## 1. 准备客户端和密钥

安装并登录 WorkBuddy 桌面端，在 CDKAPI [API Key 页](https://cdkapi.com/keys)创建密钥。

创建时选择已开放目标模型的分组。本教程以 `gpt-6.3-astra` 为例，选 GPT 相关分组；可用的完整模型 ID 以[模型广场](https://cdkapi.com/pricing)为准。

## 2. 添加自定义模型

打开 WorkBuddy，点击模型选择器底部的 **配置自定义模型**。

![在 WorkBuddy 模型选择器底部点击配置自定义模型](/img/workbuddy/01-custom-model.jpg)

*模型选择器底部的“配置自定义模型”。*

在添加模型窗口填写：

| 字段 | 内容 |
| --- | --- |
| 提供商 | `自定义` |
| 接口地址 | `https://www.cdkapi.com/v1` |
| API Key | 自己的 CDKAPI Key，例如 `sk-user-example`（示例不可用） |
| 模型名称 | `gpt-6.3-astra` |

![WorkBuddy 添加模型窗口中填写自定义提供商、接口地址、API Key 和模型名称](/img/workbuddy/02-add-model.jpg)

*提供商选“自定义 / Custom”，其余三项按上表填写；API Key 填自己的密钥。*

保存后，模型会出现在聊天模型选择器的 **自定义模型** 分组里。

::: warning
- 接口地址只填 `https://www.cdkapi.com/v1`，不要手动写成 `/v1/chat/completions` 或 `/v1/responses`。
- “自定义协议”开关只决定是否自动追加路径，不会把 Chat Completions 转成 Responses。
:::

访问不稳定时，按[线路说明](/zh/guides/endpoints)换备用域名，路径保持 `/v1`。

## 3. 开始对话

1. 新建一个对话。
2. 打开模型选择器，在 **自定义模型** 分组里选择刚保存的模型。
3. 发送 `hi`，收到回复即说明连接正常。

![在 WorkBuddy 模型选择器的自定义模型分组中选择已添加的模型](/img/workbuddy/03-select-model.jpg)

*在“自定义模型”分组里选择刚保存的模型。截图是旧版界面，仅示意位置。*

收到回复后，到[使用分析](https://cdkapi.com/usage-logs/common)核对实际模型、请求时间和密钥。

## 4. 验证文件工具

只收到一句回复，说明聊天请求通了，还不能证明工具调用可用。需要读写文件时再做一次验证：

1. 在一个临时目录里放一个不含敏感信息的文本文件。
2. 让 WorkBuddy 读取该文件并总结内容。
3. 确认完整经过了“调用文件工具、读取结果回传、模型继续回复”三步。

## 使用 Claude 模型

WorkBuddy 的自定义模型始终走 Chat Completions，选 Claude 时，CDKAPI 在这个协议和 Anthropic Messages 之间转换。连接和普通对话没有问题，涉及连续工具调用或多步文件写入的任务，可能提前显示“已完成”。

遇到这种情况，先展开工具调用记录，看最后一步是否成功；写文件的任务再打开目标文件核对内容。然后在原对话里发送：

```text
请先检查已有文件和上一次工具调用的结果，列出还没完成的步骤。保留已有内容，从第一个未完成的步骤继续。
```

主要使用 Claude 时，也可以改用 [Claude Code](/zh/cli/claude-code)，它走 Anthropic 原生协议，不需要这层转换。

## 常见问题

| 现象 | 优先检查 |
| --- | --- |
| 401 / 鉴权失败 | Key 是否完整、启用，是否误填其他平台密钥 |
| 404 / 找不到接口 | 接口地址是否多写或少写 `/v1`，有没有手动加 `/chat/completions` |
| 模型不存在或无权限 | 模型名是否是完整 ID，密钥分组是否开放该模型 |
| 余额或限额不足 | 同时检查账户余额和密钥剩余额度 |
| 模型选择器里没有模型 | 是否保存成功，是否在 **自定义模型** 分组里找 |
| 超时或不稳定 | 按[线路说明](/zh/guides/endpoints)更换域名 |

求助时提供 WorkBuddy 版本、模型名称、出错时间和错误文字，不要发送完整 Key。
