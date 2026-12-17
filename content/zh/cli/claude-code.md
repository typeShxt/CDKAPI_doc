---
title: "Claude Code 安装配置"
seoTitle: "Claude Code 安装配置：接入中转站 | CDKAPI"
summary: "在 Windows、macOS 与 Linux 上安装 Claude Code，并通过 CDKAPI 的 Claude 中转站接入，含 CC Switch 导入与手动配置。"
keywords: "claude code 安装，claude code 配置，claude code 国内，claude code 教程，claude 中转站，claude code 中转站"
icon: brands/claude-color.svg
sort: 1
---

# Claude Code 安装配置

## 项目介绍

**项目定位**：[Claude Code](https://code.claude.com/docs/en/overview) 是 Anthropic 的 AI 编程助手，可结合整个代码库完成开发、调试和自动化任务。

**核心特色**：

- **跨文件开发**：理解项目结构，修改多个文件，并运行命令和测试验证结果。
- **Git 工作流**：辅助检查改动、编写提交说明，以及处理分支和 Pull Request。
- **项目规范与记忆**：通过 `CLAUDE.md`、Skills 和 Hooks 复用团队约定及常用操作。
- **工具与代理扩展**：支持 MCP、自定义代理和并行任务。

**平台支持**：终端、VS Code、JetBrains、桌面和 Web。本教程介绍终端 CLI 通过 CDKAPI 接入。

## 开始前

准备好 [CDKAPI API Key](/zh/guides/api-keys)。首次使用终端请先看[环境准备](/zh/start/environment)；更换 API 域名见[线路说明](/zh/guides/endpoints)。

## 安装

安装前先读[环境准备](/zh/start/environment)。已有配置先备份；将下面字段合并到现有文件，保留原有权限、插件和其他服务商。Windows 开启“文件扩展名”，避免保存成 `.json.txt` 或 `.toml.txt`。

以下保留 npm / pnpm 安装方式。当前 npm 包要求 Node.js 22 以上；不想安装 Node 时可按[官方安装说明](https://code.claude.com/docs/en/setup)选择原生安装。安装后执行 `claude --version`。

::: tabs

:::

```bash
npm install -g @anthropic-ai/claude-code
```

```bash
pnpm add -g @anthropic-ai/claude-code
```

---

## 方式一：使用 CC Switch（推荐）

### 1. 导入密钥

安装并打开 [CC Switch](/zh/cli/cc-switch)。在 CDKAPI [API Key 页](https://cdkapi.com/keys)点击 **Import CC-Switch**，选择 **Claude Code**，确认导入。

![CC Switch 导入已有配置](/img/guides/cc-switch-import.png)

*选择 Claude Code，允许浏览器打开 CC Switch。*

### 2. 切换到 CDKAPI

在 CC Switch 左侧选择 **Claude Code**，编辑供应商，将请求地址设为 `https://www.cdkapi.com`，核对密钥与模型后保存，再点击 CDKAPI 卡片的 **切换**，直到显示 **使用中**。

![CC Switch 中填写 Claude 接口地址](/img/guides/cc-switch-claude-endpoint.jpg)

*在编辑供应商中核对请求地址，Claude Code 使用根地址。*

### 3. 启动客户端

退出已有会话，重新打开终端，在项目目录运行：

```bash
claude
```

输入 `hi`，确认能收到回复。

![Claude Code 终端发送 hi 后收到正常回复](/img/guides/claude-code-cli-chat.png)

*Claude Code 实际对话截图，图中使用 Opus 5.5。*

## 方式二：手动配置

已用 CC Switch 完成配置可跳过。

:::::::: details 展开手动配置步骤
### 配置文件

::::::: tabs
:::::: tab Windows
::::: steps
:::: step 打开配置目录
按 `Win + R`，输入以下路径打开配置目录：

```
%userprofile%\.claude
```

::: warning
如果看不到该文件夹，需要在资源管理器中开启"显示隐藏的项目"。
:::
::::

:::: step 创建配置文件
创建 `settings.json` 文件：

**settings.json**

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "your-api-key-here",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"
  }
}
```

::: info
请将 `your-api-key-here` 替换为 CDKAPI 平台创建的 API Key。
:::

::: info
长对话会累计上下文用量。先检查模型限制与费用，任务切换时新建对话；压缩并不保证固定的上下文窗口或费用。
:::
::::

::: step 验证配置
在终端运行 `claude` 验证配置。
:::
:::::
::::::

:::::: tab macOS
::::: steps
::: step 打开配置目录
打开 Finder，按 `Command + Shift + G`，输入：

```
~/.claude
```

如果目录不存在，在终端执行 `mkdir -p ~/.claude` 创建。
:::

:::: step 创建配置文件
创建 `settings.json` 文件：

**settings.json**

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "your-api-key-here",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"
  }
}
```

::: info
请将 `your-api-key-here` 替换为 CDKAPI 平台创建的 API Key。
:::

::: info
长对话会累计上下文用量。先检查模型限制与费用，任务切换时新建对话；压缩并不保证固定的上下文窗口或费用。
:::
::::

::: step 验证配置
在终端运行 `claude` 验证配置。
:::
:::::
::::::
:::::::

---

### 终端临时配置（可选）

仅对当前终端窗口有效，关闭后需要重新配置。

::::: tabs
:::: tab Windows
::: tabs

:::

```powershell
$env:ANTHROPIC_BASE_URL="https://www.cdkapi.com"
$env:ANTHROPIC_AUTH_TOKEN="your-api-key-here"
```

```bash
set ANTHROPIC_BASE_URL=https://www.cdkapi.com
set ANTHROPIC_AUTH_TOKEN=your-api-key-here
```
::::

:::: tab macOS
::: tabs

:::

```bash
export ANTHROPIC_BASE_URL="https://www.cdkapi.com"
export ANTHROPIC_AUTH_TOKEN="your-api-key-here"
```
::::
:::::

---

## VS Code 插件配置

先完成 CLI 的一次成功调用，再在 VS Code 扩展设置中搜索“Claude Code login”，对第三方服务商配置开启 **Disable Login Prompt**。核对扩展读取的用户设置与 CLI 一致，重启扩展会话。仅隐藏登录提示并不会配置密钥和地址。详见[官方扩展说明](https://code.claude.com/docs/en/vs-code)。

### 模型与配置检查

在[模型广场](https://cdkapi.com/pricing)确认当前分组适用于 Claude Code，并选择完整模型 ID。可使用 `claude --model YOUR_MODEL_ID` 启动，替换占位符。不要假定默认模型别名在所有分组均可用。使用 `/status` 检查加载的配置；项目配置、命令行参数或环境变量可能覆盖用户设置，见[官方配置优先级](https://code.claude.com/docs/en/settings)。
::::::::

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

查看 [Claude Code 常见问题](/zh/faq/claude-code) 文档，或通过[售前与售后支持](/zh/faq/general#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)获取帮助。

想在自己的代码里直接调用 Claude？见 [Claude 接口](/zh/ai-api/claude)。
