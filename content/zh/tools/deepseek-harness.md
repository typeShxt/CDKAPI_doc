---
title: "DeepSeek Harness · Codex 配置"
seoTitle: "DeepSeek Harness 接入配置 | CDKAPI"
summary: "通过自定义模型 API 或 CC Switch，在 DSH 中接入 CDKAPI 的 Codex 模型，使用 OpenAI Responses 协议并获取模型列表。"
keywords: "deepseek harness，deepseek claude code，codex 配置"
icon: brands/deepseek-color.svg
sort: 2
---

# 在 DeepSeek Harness 中使用 Codex 模型

## 项目介绍

**项目定位**：[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 是开源 AI Agent 工作台，可围绕本地工作区进行对话、编程和工具任务。

**核心特色**：

- **插件扩展**：通过插件组织模型、工具与工作流。
- **工作区与会话**：按项目管理任务，查看对话及执行轨迹。
- **多模型接入**：支持自定义 API，可按协议连接 CDKAPI 模型。

**平台支持**：提供桌面客户端、Web UI，以及 headless / ACP 等入口。本教程使用桌面客户端；下载见[官方 Releases](https://github.com/deepseek-ai/deepseek-harness/releases)。

## 1. 准备客户端和密钥

打开 DeepSeek Harness，准备 [CDKAPI API Key](/zh/guides/api-keys)。在[模型广场](https://cdkapi.com/pricing)搜索 `gpt-6.1-sol`，确认密钥允许使用支持 **Responses** 的分组。下面两种配置方式任选一种。

## 方式一：直接在 Harness 中配置

### 2. 添加自定义模型 API

打开左下角 **账号菜单 → 设置 → 模型 → 添加模型提供商**，选择 **自定义模型 API**，填写：

| 字段 | Codex 模型示例 |
| --- | --- |
| Provider ID | `cdkapi-example`（使用未占用的小写标识） |
| 显示名称 | `CDKAPI` |
| API 地址 | `https://www.cdkapi.com/v1` |
| API 协议 | **OpenAI Responses** |
| API Key | 自己的 Key，例如 `sk-user-example`（示例不可用） |

![DSH 自定义模型 API，填写 CDKAPI 地址并选择 OpenAI Responses](/img/guides/harness-custom.jpg)

*Codex 模型选择 OpenAI Responses，API 地址带 /v1。*

### 3. 获取模型并创建

点击 **获取可用模型**，选择 `gpt-6.1-sol`，然后点击 **创建提供商**。只有获取失败或缺少型号时，才使用 **添加模型**手动填写完整 ID。

本例与 [Codex 配置教程](/zh/cli/codex)使用相同的 `gpt-6.1-sol` 模型 ID；换用其他型号时，以获取到的模型列表和分组权限为准。DSH 是客户端名称，不限制只能使用 DeepSeek 模型。

## 方式二：使用 CC Switch

### 2. 选择 CDKAPI 预设

打开 **CC Switch → DeepSeek Harness → 添加供应商**，搜索并选择 **CDKAPI**。

![CC Switch 的 DeepSeek Harness 页面搜索 CDKAPI](/img/guides/harness-preset.jpg)

*确认顶部是 DeepSeek Harness，再选择预设。*

### 3. 核对协议并添加模型

填写 Key 和 Base URL，选择 **接口格式**。CDKAPI 预设默认可能是 Anthropic Messages；本例接入 Codex 模型，改为 **OpenAI Responses**，地址带 `/v1`，移除不需要的 Claude 预设模型。

点击 **获取模型列表**，选择 `gpt-6.1-sol` 或所需的 Codex 模型并保存。确认供应商位于 **已添加**列表；多个供应商可以共存，回到 Harness 内选择模型即可。若客户端未刷新，重新打开 Harness。

## 4. 选择模型并开始对话

新建会话，点击输入框下方的模型选择器，选择 **CDKAPI** 下的 `gpt-6.1-sol`。输入 `hi` 并发送，收到回复后到[消费明细](https://cdkapi.com/usage-logs/common)核对请求。

![DeepSeek Harness 使用 CDKAPI 的 gpt-6.1-sol，发送 hi 后收到正常回复](/img/guides/harness-codex-chat.png)

*选择 gpt-6.1-sol，发送 hi 后收到回复，即可开始使用。点击图片查看清晰原图。*

## 常见问题

| 问题 | 处理 |
| --- | --- |
| 模型选择器里没有 CDKAPI | 检查是否创建成功、是否添加了模型；CC Switch 中需位于“已添加”列表 |
| 404 | 检查协议与 Base URL；Codex 模型使用 Responses 和带 `/v1` 的地址 |
| 获取模型失败 | 检查 Key 和线路，再用[模型广场](https://cdkapi.com/pricing)确认可用 ID |
| 401 或模型无权限 | 核对密钥状态、分组和模型支持范围 |
