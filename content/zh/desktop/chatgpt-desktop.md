---
title: "ChatGPT Desktop 桌面配置"
seoTitle: "ChatGPT Desktop：接入中转站 | CDKAPI"
summary: "ChatGPT Desktop 接入 CDKAPI 的 ChatGPT 中转站：沿用 Codex 配置体系，用 CC Switch 导入或编辑 config.toml。"
keywords: "chatgpt 中转站，gpt 中转站，chatgpt desktop，chatgpt 桌面版"
icon: brands/chatgpt-desktop.png
sort: 2
---

# ChatGPT Desktop 接入 CDKAPI

## 项目介绍

**项目定位**：ChatGPT Desktop 是 OpenAI 的桌面工作助手，可在桌面会话中处理问题和项目任务。

**核心特色**：以桌面会话组织工作，通过 Codex 能力处理本地项目，并支持自定义 Responses 模型服务商。

**适用版本**：本教程面向使用 Codex 配置体系的新版 ChatGPT Desktop。macOS、Windows 的配置位置见下文；网页版聊天不使用这套本地配置。[官方模型说明](https://learn.chatgpt.com/docs/models)确认桌面应用、Codex CLI 和 IDE 扩展共用 `config.toml`。

## 开始前

安装或更新 [ChatGPT Desktop](https://chatgpt.com/download/)，准备支持 GPT Responses 的 [CDKAPI API Key](/zh/guides/api-keys)。在[模型广场](https://cdkapi.com/pricing)确认分组支持所选模型。

| 配置项 | 示例 |
| --- | --- |
| API 地址 | `https://www.cdkapi.com/v1` |
| 接口格式 | **Responses（原生）** |
| 模型 | `gpt-6.1-sol`，以当前分组可用 ID 为准 |
| API Key | 自己的 Key，例如 `sk-user-example`（示例不可用） |

## 方式一：使用 CC Switch

### 1. 导入 Codex 配置

在 CDKAPI [密钥管理](https://cdkapi.com/keys)找到对应 Key，点击 **Import CC-Switch**，选择 **Codex**。这里选择 Codex，是因为桌面应用读取同一套配置。

![在 CDKAPI 密钥页选择导入 CC Switch 的 Codex 配置](/img/guides/cc-switch-import.png)

*桌面应用使用 Codex 配置入口。*

### 2. 核对模型与协议

打开 **CC Switch → Codex**，找到导入的 CDKAPI 供应商，点击编辑。核对 API 地址和 Key，默认模型填当前分组支持的完整 ID，接口格式选 **Responses（原生）**，保存后切换到该供应商。

![CC Switch Codex 供应商的默认模型配置](/img/guides/cc-switch-model.jpg)

*默认模型需与密钥分组匹配。*

![CC Switch Codex 的 Responses 原生协议选择](/img/guides/cc-switch-protocol.jpg)

*GPT 接入使用 Responses（原生）。*

### 3. 重新打开桌面应用

完全退出 ChatGPT Desktop，再重新打开并新建会话。已有会话可能保留原来的模型选择。由于配置共用，此次切换也会影响使用同一配置目录的 Codex CLI 和 IDE 扩展。

## 方式二：手动配置

已通过 CC Switch 配置的用户可以跳过。配置文件位置见[官方网关接入说明](https://learn.chatgpt.com/docs/enterprise/connect-to-a-gateway)。

| 系统 | 文件位置 |
| --- | --- |
| macOS | `~/.codex/config.toml` |
| Windows | `%USERPROFILE%\.codex\config.toml` |

macOS 在 Finder 按 `Command + Shift + G`，输入 `~/.codex`；Windows 在资源管理器地址栏输入 `%USERPROFILE%\.codex`。没有目录或文件时创建它们。

先备份已有文件，再合并下面字段。`model` 和 `model_provider` 放在文件顶部、第一个 `[表名]` 之前；保留已有权限、插件和其他服务商配置，避免重复定义同一个表。

```toml
model_provider = "cdkapi"
model = "gpt-6.1-sol"

[model_providers.cdkapi]
name = "CDKAPI"
base_url = "https://www.cdkapi.com/v1"
wire_api = "responses"
requires_openai_auth = false
experimental_bearer_token = "sk-user-example"
```

将示例 Key 替换为自己的密钥后保存，完全退出并重开桌面应用。这个示例直接从本地配置读取 Key，不依赖终端环境变量；配置文件含密钥，不要分享或提交到 Git。同一个供应商不要同时保留 `env_key` 或其他认证方式。[字段说明](https://learn.chatgpt.com/docs/config-file/config-reference)中将直接令牌标记为实验性配置；用 CC Switch 管理时，优先由它维护认证。

## 验证接入

1. 新建本地会话，确认当前使用配置中的模型。
2. 发送 `hi`，等待完整回复。
3. 到 CDKAPI [消费明细](https://cdkapi.com/usage-logs/common)核对时间、模型和所用 Key。看到对应请求记录后，才能确认走的是 CDKAPI。

模型接入成功不代表所有桌面插件或云端功能都可用；这些能力仍受客户端、账户和服务商支持范围影响。

## 常见问题

| 问题 | 处理 |
| --- | --- |
| CC Switch 没有 ChatGPT Desktop 标签 | 使用 **Codex** 标签配置共享文件 |
| 改了配置但仍使用旧模型 | 完全退出重开，使用新会话，并检查是否有其他配置覆盖 |
| 401 或认证失败 | 核对 Key、分组及认证字段，不要混用多套认证 |
| 404 或不兼容 | 地址使用 `/v1`，协议使用 `responses` |
| 模型不可用 | 按模型广场填写完整 ID，确认分组权限 |
| CLI 能用，桌面不能用 | 检查 CLI 是否依赖仅在终端中存在的环境变量，以及两者是否使用相同配置目录 |
