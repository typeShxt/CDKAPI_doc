---
title: "Grok Build 安装配置"
seoTitle: "Grok Build 安装配置：接入中转站 | CDKAPI"
summary: "安装 Grok Build 并接入 CDKAPI：准备 API Key、填写 Base URL 与模型名、启动后验证首次调用，并按需调整推理强度、排查常见报错。"
keywords: "grok build，grok build 安装，grok 中转站，grok api"
icon: brands/grok.svg
sort: 8
---

# Grok Build 安装配置

## 项目介绍

**项目定位**：[Grok Build](https://docs.x.ai/build/overview) 是 Grok 的 AI 编程代理，可在终端交互界面中处理代码任务，也能通过脚本或其他应用调用。

**核心特色**：

- **交互式终端**：提供支持鼠标操作的全屏 TUI，可结合项目文件提问和开发。
- **任务规划**：提供计划模式、子代理、后台任务和 Worktree 工作流。
- **自定义模型**：可在配置中指定模型、API 地址和凭证来源。
- **自动化扩展**：支持无界面运行、MCP、Skills、Hooks 和 ACP 集成。

**平台支持**：macOS、Linux、WSL 与 Windows PowerShell。本教程使用终端 CLI，通过 CDKAPI 接入模型。

::: info
### Base URL 与线路 {.ignore-header}

本文统一使用 API 地址 `https://www.cdkapi.com/v1`。切换线路时保留 `/v1` 和具体请求路径。详见[API 线路与 Base URL 配置](/zh/guides/endpoints)。
:::

---

## 1. 安装

:::::: tabs
::::: tab Windows
:::: steps
::: step 运行官方安装脚本
打开 PowerShell 并运行：

```powershell
irm https://x.ai/cli/install.ps1 | iex
```
:::

::: step 验证安装
重新打开 PowerShell，然后运行：

```
grok --version
```
:::
::::
:::::

::::: tab macOS / Linux / WSL
:::: steps
::: step 运行官方安装脚本
打开终端并运行：

```bash
curl -fsSL https://x.ai/cli/install.sh | bash
```
:::

::: step 验证安装
重新打开终端，然后运行：

```
grok --version
```
:::
::::
:::::
::::::

---

## 2. 准备密钥

在 [API Key 页](https://cdkapi.com/keys)创建专用 Key，选择支持目标模型的分组。

![CDKAPI 新建密钥表单](/img/guides/create-api-key.png)

*选择可用分组，创建并复制密钥。*

## 3. 配置

:::::: steps
::::: step 创建配置文件
:::: tabs
::: tab Windows
Grok Build 会读取 `%USERPROFILE%\.grok\config.toml`。在 PowerShell 中创建目录并打开文件：

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.grok"
notepad "$env:USERPROFILE\.grok\config.toml"
```
:::

::: tab macOS / Linux / WSL
Grok Build 会读取 `~/.grok/config.toml`。创建目录，然后使用常用编辑器打开文件：

```bash
mkdir -p ~/.grok
nano ~/.grok/config.toml
```
:::
::::
:::::

:::: step 添加 CDKAPI 模型
以下以 `grok-4.7` 为例。先在[模型广场](https://cdkapi.com/pricing)确认密钥分组支持该模型和 Responses 协议。换用其他型号时，需要同步修改默认模型、搜索模型、模型配置项和后面的验证命令。

将以下配置粘贴到 `config.toml`：

**config.toml**

```toml
[models]
default = "grok-4.7"
web_search = "grok-4.7"

[endpoints]
models_base_url = "https://www.cdkapi.com/v1"

[model."grok-4.7"]
model = "grok-4.7"
name = "Grok 4.7"
description = "Grok 4.7 via CDKAPI"
api_key = "输入您的key"
api_backend = "responses"
context_window = 500000
supports_reasoning_effort = true
```

::: warning
请将 `输入您的key` 替换为 CDKAPI 平台创建的 API Key。请勿分享或提交真实密钥、包含密钥的截图，或填写完成的配置文件。
:::
::::
::::::

---

## 4. 启动并验证

先查看 Grok Build 实际加载的配置：

```
grok inspect
```

然后发送一个最小请求：

```
grok -p "Reply with ok only" -m grok-4.7
```

正常情况下会返回 `ok`，表示 Grok Build 已成功使用配置的 CDKAPI 模型。

---

## 调整推理强度

在交互式终端界面中，可以使用以下命令调整当前推理强度：

```
/effort low
/effort medium
/effort high
/effort xhigh
```

也可以同时选择模型和推理强度：

```
/model grok-4.7 high
```

使用无界面模式时，通过 `--effort` 指定：

```
grok -p "Reply with ok only" -m grok-4.7 --effort high
```

这些控制项要求配置中包含 `supports_reasoning_effort = true`，并且模型本身支持推理强度调整。

---

## 常见问题排查

- **无法读取 API Key：** 如需直接填写密钥，请使用 `api_key = "输入您的key"`，并将占位符替换为您的 CDKAPI API Key；如需使用环境变量，请设置 `env_key = "CDKAPI_API_KEY"`，并在启动 Grok Build 前将该变量的值设为您的密钥。`CDKAPI_API_KEY` 是变量名，请保持不变。
- **模型或权限错误：** 确认 CDKAPI API Key 有权使用所选模型，接口地址使用所选线路并带 `/v1`（例如大陆线路 `https://www.cdkapi.com/v1`），模型名称正确，并检查密钥是否完整、是否包含多余空格。
- **无法使用 `/effort`：** 确认 `supports_reasoning_effort = true`，所选模型支持推理强度控制，保存配置后重启 Grok Build。

---

## 遇到问题？

查看 [常见问题](/zh/faq/general) 文档，或通过[售前与售后支持](/zh/faq/general#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)获取帮助。
