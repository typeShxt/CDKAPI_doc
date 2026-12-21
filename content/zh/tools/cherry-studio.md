---
title: "Cherry Studio 对话配置"
seoTitle: "Cherry Studio 配置：接入中转站 | CDKAPI"
summary: "在 Cherry Studio 里添加 CDKAPI 服务商：填写 API 地址与密钥、拉取模型列表、完成首次文本对话，并排查模型不显示或鉴权失败等报错。"
keywords: "cherry studio，cherry studio 配置，cherry studio api，cherry studio 教程"
icon: brands/cherrystudio-color.svg
sort: 3
---

# Cherry Studio 接入 CDKAPI

## 项目介绍

**项目定位**：[Cherry Studio](https://github.com/CherryHQ/cherry-studio) 是图形化 AI 工作台，适合在一个应用里使用多个模型进行对话、文档处理和知识库问答。

**核心特色**：

- **多模型对话**：连接云端服务商、自定义兼容 API，以及 Ollama、LM Studio 本地模型。
- **助手与对比**：设置不同助手，并在同一对话中比较多个模型的回答。
- **文档与知识库**：从文件、文件夹和网页整理资料，用于检索和问答。
- **工具与创作**：支持 MCP、Skills、翻译和图片生成，具体能力取决于所选模型及配置。

**平台支持**：Windows、macOS 和 Linux 桌面客户端；另有移动端。本教程介绍桌面版通过 CDKAPI 完成文本对话。

## 1. 准备客户端和密钥

安装 [Cherry Studio](https://www.cherryai.com/)，在 CDKAPI [API Key 页](https://cdkapi.com/keys)准备 Key。模型列表可在配置完成后直接获取。

## 2. 添加 CDKAPI 服务商

本教程以常用的 **GPT 模型 + Responses 格式** 为例。打开 **设置 → 模型服务 → 添加服务商**，展开 **更多设置**，填写：

| 字段 | 内容 |
| --- | --- |
| 提供商名称 | `CDKAPI` |
| API Key | 自己的 CDKAPI Key，例如 `sk-user-example`（示例不可用） |
| OpenAI Responses 端点 | `https://www.cdkapi.com` |

![Cherry Studio 中添加 OpenAI Responses 端点](/img/guides/cherry-responses.jpg)

*展开“更多设置”，填写 OpenAI Responses，核对 /v1/responses 后点击“添加”。*

GPT 模型选择 **Responses**。本例只填写 **OpenAI Responses**，上方的 OpenAI、Anthropic 留空；请求预览应为 `https://www.cdkapi.com/v1/responses`。保存后启用该服务商。

其他模型按其协议配置：Claude 使用 Anthropic Messages；需要 Chat Completions 的模型才填写普通 OpenAI 端点。

## 3. 获取模型

点击模型区域右侧的 **同步模型**（部分版本显示为 **获取模型**），直接从接口拉取列表，搜索并添加要使用的 GPT 模型，无需手动填写模型 ID。

![Cherry Studio 成功获取 CDKAPI 模型列表，搜索 gpt-6 后显示可用模型](/img/guides/cherry-fetched-models.png)

*获取成功后搜索所需模型，点击右侧 + 添加；绿色行表示已添加。*

::: details 获取失败或列表缺少模型时，再手动添加
先检查地址和 Key。确认[模型广场](https://cdkapi.com/pricing)中目标模型对当前分组可用后，点击 **+**，填写完整模型 ID，模型用途选择 **对话**。

![Cherry Studio 手动添加模型表单](/img/guides/cherry-model.jpg)

*将 YOUR\_MODEL\_ID 替换为实际可用的模型 ID。*
:::

## 4. 开始对话

回到对话页，新建对话并选择 **CDKAPI** 下的模型，发送 `hi`。收到回复后，到[消费明细](https://cdkapi.com/usage-logs/common)核对本次请求。

![Cherry Studio 使用 CDKAPI 的 GPT-6.1 Sol，发送 hi 后收到正常回复](/img/guides/cherry-codex-chat.png)

*选择 CDKAPI 服务商下的 GPT-6.1 Sol，发送 hi 验证连接。*

## 常见问题

| 现象 | 优先检查 |
| --- | --- |
| 模型选择器找不到 CDKAPI | 服务商是否启用、是否已添加模型；搜索服务商名称 |
| 同步模型失败 | 核对地址和 Key，再尝试手动添加模型广场已确认可用的 ID |
| 401 / 鉴权失败 | Key 是否完整、启用，是否误填其他平台密钥 |
| 404 / 找不到接口 | 最终路径有无重复 `/v1`，协议是否匹配 |
| 模型不存在或无权限 | 模型 ID、密钥分组和客户端限制 |
| 余额或限额不足 | 同时检查账户余额和密钥剩余额度 |
| 检测成功但对话失败 | 检查对话实际选择的模型，并暂时关闭附加工具后重试 |
| 超时 | 按[线路说明](/zh/guides/endpoints)更换域名，保留正确路径 |

更换密钥时更新该服务商的 API Key，再做一次短对话验证。求助时提供客户端版本、错误文字、模型 ID 和脱敏地址，不发送完整 Key 或包含私人对话的截图。

界面操作参考 [Cherry Studio 自定义服务商文档](https://www.cherryai.com/docs/en/pre-basic/providers/zi-ding-yi-fu-wu-shang/)。
