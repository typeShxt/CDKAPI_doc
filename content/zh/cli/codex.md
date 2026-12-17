---
title: "Codex 安装配置"
seoTitle: "Codex 中转站配置：接入 GPT API | CDKAPI"
summary: "安装 Codex 并接入 CDKAPI 的 Codex 中转站：CC Switch 一键导入或手动写配置，填好 Base URL 与 API Key 并验证调用。"
keywords: "codex 中转站，codex 中转，codex 安装，codex 配置，codex cli"
icon: brands/codex-color.svg
sort: 2
---

# Codex 安装配置

## 项目介绍

**项目定位**：[Codex CLI](https://learn.chatgpt.com/docs/codex/cli) 是 OpenAI 的终端编程助手，可直接在本地仓库中阅读代码、修改文件和运行开发工具。

**核心特色**：

- **交互式开发**：在同一会话里理解项目、规划修改、执行任务并查看差异。
- **代码审查**：通过 `/review` 检查未提交改动、提交或分支中的潜在问题。
- **执行控制**：可选择模型、推理强度和操作权限，按任务调整工作方式。
- **自动化与扩展**：使用 `codex exec` 接入脚本或 CI，通过 Skills 和插件复用工作流。

**平台支持**：CLI 提供 macOS、Linux 和 Windows 安装方式；另有 IDE 扩展及云端入口。本教程使用 CLI 接入 CDKAPI。

## 开始前

**GPT 模型使用 Responses 格式**；下方配置已按此协议设置。

准备好 [CDKAPI API Key](/zh/guides/api-keys)。首次使用终端请先看[环境准备](/zh/start/environment)；更换 API 域名见[线路说明](/zh/guides/endpoints)。

## 安装

安装前先读[环境准备](/zh/start/environment)。已有配置先备份；将下面字段合并到现有文件，保留原有权限、插件和其他服务商。Windows 开启“文件扩展名”，避免保存成 `.json.txt` 或 `.toml.txt`。

```bash
npm install -g @openai/codex
```

---

## 方式一：使用 CC Switch（推荐）

### 1. 导入密钥

安装并打开 [CC Switch](/zh/cli/cc-switch)。在 CDKAPI [API Key 页](https://cdkapi.com/keys)点击 **Import CC-Switch**，选择 **Codex**，确认导入。

![CC Switch 导入已有配置](/img/guides/cc-switch-import.png)

*选择 Codex，允许浏览器打开 CC Switch。*

### 2. 切换到 CDKAPI

在 CC Switch 左侧选择 **Codex**，核对导入的地址、密钥与模型，点击 CDKAPI 卡片的 **切换**，直到显示 **使用中**。

![CC Switch 中的供应商列表](/img/guides/cc-switch-providers.jpg)

*找到 CDKAPI Codex，铅笔按钮用于编辑配置。*

默认模型填写分组支持的完整 ID，协议选择 **Responses（原生）**。

![CC Switch 中选择模型](/img/guides/cc-switch-model.jpg)

*默认模型设置。*

![CC Switch 中选择接口协议](/img/guides/cc-switch-protocol.jpg)

*Codex 直连使用 Responses（原生）。*

### 3. 启动客户端

退出已有会话，重新打开终端，在项目目录运行：

```bash
codex
```

输入 `hi`，确认能收到回复。

![Codex 终端发送 hi 后收到正常回复](/img/guides/codex-cli-chat.png)

*Codex 实际对话截图，图中使用 GPT-6-Astra。*

## 方式二：手动配置

已用 CC Switch 完成配置可跳过。

:::::::: details 展开手动配置步骤
以下示例使用 `gpt-6.1-sol`。配置前，请在[模型广场](https://cdkapi.com/pricing)确认密钥所属分组支持该模型和 Responses 协议。换用其他模型时，将 `model` 改成模型广场中的完整 ID；型号和可用性以当前列表为准。

在 `.codex` 目录中保存两个文件：`auth.json` 存放密钥，`config.toml` 设置模型与接口地址。已有文件先备份；如果之前使用 ChatGPT 登录，下面的 `auth.json` 会将认证切换为 CDKAPI API Key。

::::::: tabs
:::::: tab Windows
::::: steps
:::: step 打开配置目录
进入用户目录下的 `.codex` 文件夹：`C:\Users\你的用户名\.codex`

::: warning
如果看不到该文件夹，需要在资源管理器中开启"显示隐藏的项目"。如果没有该文件夹，需要手动创建。
:::
::::

::: step 创建 config.toml
创建 `config.toml` 文件：

**config.toml**

```toml
model_provider = "cdkapi"
model = "gpt-6.1-sol"
model_reasoning_effort = "high"
cli_auth_credentials_store = "file"

[model_providers.cdkapi]
name = "cdkapi"
base_url = "https://www.cdkapi.com/v1"
wire_api = "responses"
requires_openai_auth = true
```
:::

::: step 创建 auth.json
在同一个 `.codex` 目录创建 `auth.json`，将示例值替换为自己的 CDKAPI Key。字段名 `OPENAI_API_KEY` 保持不变。

**auth.json**

```json
{
  "OPENAI_API_KEY": "sk-user-替换为你的密钥"
}
```
:::

::: step 验证配置
保存两个文件后，在项目目录运行 `codex`，输入 `hi`，确认收到回复。
:::
:::::
::::::

::::: tab macOS / Linux
:::: steps
::: step 创建配置目录
创建配置目录：

```bash
mkdir -p ~/.codex
```
:::

::: step 创建 config.toml
创建 `~/.codex/config.toml` 文件：

**config.toml**

```toml
model_provider = "cdkapi"
model = "gpt-6.1-sol"
model_reasoning_effort = "high"
cli_auth_credentials_store = "file"

[model_providers.cdkapi]
name = "cdkapi"
base_url = "https://www.cdkapi.com/v1"
wire_api = "responses"
requires_openai_auth = true
```
:::

::: step 创建 auth.json
在同一个 `.codex` 目录创建 `auth.json`，将示例值替换为自己的 CDKAPI Key。字段名 `OPENAI_API_KEY` 保持不变。

**auth.json**

```json
{
  "OPENAI_API_KEY": "sk-user-替换为你的密钥"
}
```
:::

::: step 验证配置
保存两个文件后，在项目目录运行 `codex`，输入 `hi`，确认收到回复。
:::
::::
:::::
:::::::

---

### 配置与认证检查

`cli_auth_credentials_store = "file"` 指定从 `auth.json` 读取认证，`requires_openai_auth = true` 让 CDKAPI 服务商使用其中的 API Key。删除 CDKAPI 配置中旧的 `env_key` 字段，无需再设置终端密钥变量。若自定义了 `CODEX_HOME`，两个文件都放到该目录。详见[官方认证说明](https://learn.chatgpt.com/docs/auth#alternative-model-providers)。

安装后先运行 `codex --version`。启动后使用 `/status` 核对当前会话设置，确认模型和服务商符合预期。
::::::::

## 进阶阅读

[Codex 上下文管理：开启方法与使用说明](/zh/advanced/context-management)：开启步骤、适用条件与常见问题。该实验不适用于 CDKAPI 自定义服务商接入。

## 验证第一次调用

1. 在空的练习目录启动客户端，确认所选模型与密钥分组匹配。
2. 输入 `hi`，等待完整回复。
3. 打开 CDKAPI [用量页面](https://cdkapi.com/usage-logs/common)，核对请求时间、模型、Key 和状态；测试也可能计费。
4. 确认基础连接后，再在练习目录使用文件或工具功能。

**完成标志**：收到回复，并能在 CDKAPI 找到对应请求。只出现启动界面不代表接入成功。

| 问题 | 优先检查 |
| --- | --- |
| 找不到命令 | 安装结果、PATH、终端是否重开，见[环境准备](/zh/start/environment) |
| 仍访问旧服务 | 当前终端变量、项目配置、配置文件路径和是否重启了客户端 |
| 401 | Key 是否完整且启用，是否误用其他平台凭据 |
| 模型不可用 | 完整模型 ID、分组与客户端限制 |
| 404 / 超时 | [协议路径和线路](/zh/guides/endpoints) |

配置文件含密钥时只在本地检查语法，不上传在线校验网站。

## 遇到问题？

查看 [常见问题](/zh/faq/general) 文档，或通过[售前与售后支持](/zh/faq/general#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)获取帮助。

想在自己的代码里直接调用 GPT？见 [OpenAI 兼容接口](/zh/ai-api/openai) 与 [Python、Node.js 示例](/zh/sdk/python-node-curl)。
