---
title: "Gemini CLI 安装配置"
seoTitle: "Gemini CLI 安装配置：接入中转站 | CDKAPI"
summary: "安装 Gemini CLI 并接入 CDKAPI 的 Gemini 中转站：CC Switch 一键导入或手动写配置，填好 Base URL 与 API Key。"
keywords: "gemini 中转站，gemini 中转，gemini cli 安装，gemini cli 配置"
icon: brands/gemini-color.svg
sort: 7
---

# Gemini CLI 安装配置

## 项目介绍

**项目定位**：[Gemini CLI](https://github.com/google-gemini/gemini-cli) 是 Google 的开源终端 AI 代理，可用自然语言分析代码、修改项目和执行自动化任务。

**核心特色**：

- **代码理解与生成**：阅读大型代码库，解释逻辑，生成代码并协助排查错误。
- **项目上下文**：通过 `GEMINI.md` 保存项目约定，通过自定义命令复用操作。
- **工具扩展**：使用 MCP 连接外部工具与数据源。
- **脚本自动化**：支持非交互运行，也可保存和恢复会话。

**平台支持**：终端 CLI，可按系统安装 npm 包。当前官方仓库面向 Gemini Code Assist 企业工作流维护；本教程介绍 CDKAPI API Key 接入，模型与客户端权限以密钥分组为准。

## 开始前

准备好 [CDKAPI API Key](/zh/guides/api-keys)。首次使用终端请先看[环境准备](/zh/start/environment)；更换 API 域名见[线路说明](/zh/guides/endpoints)。

## 安装

安装前先读[环境准备](/zh/start/environment)。已有配置先备份；将下面字段合并到现有文件，保留原有权限、插件和其他服务商。Windows 开启“文件扩展名”，避免保存成 `.json.txt` 或 `.toml.txt`。

安装 CLI 前，需要确保电脑已经安装了 Node.js 20+ 的版本。

```bash
npm install -g @google/gemini-cli
```

当前安装要求见[Gemini CLI 官方安装说明](https://geminicli.com/docs/get-started/installation/)。安装后执行 `gemini --version`。

---

## 方式一：使用 CC Switch（推荐）

### 1. 导入密钥

安装并打开 [CC Switch](/zh/cli/cc-switch)。在 CDKAPI [API Key 页](https://cdkapi.com/keys)点击 **Import CC-Switch**，选择 **Gemini CLI**，确认导入。

![CC Switch 导入已有配置](/img/guides/cc-switch-import.png)

*选择 Gemini CLI，允许浏览器打开 CC Switch。*

### 2. 切换到 CDKAPI

在 CC Switch 左侧选择 **Gemini CLI**，核对导入的地址、密钥与模型，点击 CDKAPI 卡片的 **切换**，直到显示 **使用中**。

地址使用 `https://www.cdkapi.com`，不带 `/v1`；模型填写密钥分组支持的 Gemini 模型 ID。

### 3. 启动客户端

退出已有会话，重新打开终端，在项目目录运行：

```bash
gemini
```

## 方式二：手动配置

已用 CC Switch 完成配置可跳过。

:::::::: details 展开手动配置步骤
以下示例使用 `gemini-4-argon`。配置前，请在[模型广场](https://cdkapi.com/pricing)确认密钥所属分组支持该模型和 Gemini 协议。换用其他模型时，将 `GEMINI_MODEL` 改成当前可用的完整模型 ID。

::::::: tabs
:::::: tab macOS / Linux
::::: steps
::: step 创建配置目录
```bash
mkdir -p ~/.gemini
```
:::

:::: step 创建 .env 文件
创建 `~/.gemini/.env` 文件：

**.env**

```ini
GOOGLE_GEMINI_BASE_URL=https://www.cdkapi.com
GEMINI_API_KEY=your-api-key-here
GEMINI_MODEL=gemini-4-argon
```

::: info
请将 `your-api-key-here` 替换为 CDKAPI 平台创建的 API Key。
:::
::::

::: step 创建 settings.json
创建 `~/.gemini/settings.json` 文件：

**settings.json**

```json
{
  "ide": {
    "enabled": true
  },
  "security": {
    "auth": {
      "selectedType": "gemini-api-key"
    }
  }
}
```
:::

::: step 验证配置
在终端运行 `gemini` 验证配置。
:::
:::::
::::::

:::::: tab Windows
::::: steps
::: step 创建配置目录
PowerShell：

```powershell
mkdir $env:USERPROFILE\.gemini
```
:::

:::: step 创建 .env 文件
在 `%USERPROFILE%\.gemini\` 目录下创建 `.env` 文件：

**.env**

```ini
GOOGLE_GEMINI_BASE_URL=https://www.cdkapi.com
GEMINI_API_KEY=your-api-key-here
GEMINI_MODEL=gemini-4-argon
```

::: info
请将 `your-api-key-here` 替换为 CDKAPI 平台创建的 API Key。
:::
::::

::: step 创建 settings.json
创建 `settings.json` 文件：

**settings.json**

```json
{
  "ide": {
    "enabled": true
  },
  "security": {
    "auth": {
      "selectedType": "gemini-api-key"
    }
  }
}
```
:::

::: step 验证配置
在终端运行 `gemini` 验证配置。
:::
:::::
::::::
:::::::

---

### 配置冲突检查

启动时如需选择认证方式，选择 Gemini API Key。本文使用 CDKAPI Key 和自定义端点，不使用 Google 账户登录额度。项目附近的 `.env` 可能先于用户目录被找到；Gemini CLI 使用首先找到的文件，不会把多份 `.env` 自动合并。还要检查当前终端是否已有同名环境变量。详见[认证与环境变量说明](https://geminicli.com/docs/get-started/authentication/)。
::::::::

## 验证第一次调用

1. 在空的练习目录启动客户端，确认所选模型与密钥分组匹配。
2. 输入“请只回复连接成功，不调用工具、不修改文件”，等待完整回复。
3. 打开 CDKAPI [消费明细](https://cdkapi.com/usage-logs/common)，核对请求时间、模型、Key 和状态；测试也可能计费。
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

想在自己的代码里直接调用 Gemini？见 [Gemini 接口](/zh/ai-api/gemini)。
