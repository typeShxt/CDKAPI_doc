---
title: "OpenCode CLI 安装配置"
seoTitle: "OpenCode CLI 安装配置 | CDKAPI"
summary: "安装 OpenCode V2 并接入 CDKAPI：配置服务商、API Key 与模型名两种方式任选其一，启动后发送第一条消息验证，并排查常见报错。"
keywords: "opencode，opencode cli，opencode 安装，opencode api，opencode 配置"
icon: brands/opencode-app.png
sort: 1
---

# OpenCode CLI 接入 CDKAPI

## 项目介绍

**项目定位**：[OpenCode](https://opencode.ai/) 是一个开源 AI 编程助手，可在终端、IDE 或桌面环境中辅助编写、调试和改进代码。

**核心特色**：

- **终端交互**：提供原生 TUI（终端交互界面），可直接在项目目录中提问、修改代码和运行命令。
- **语言服务器（LSP）**：启用后会按文件类型启动对应的语言服务器，将代码诊断结果提供给 AI，辅助定位问题。详见 [LSP 配置](https://opencode.ai/v1/docs/lsp/)。
- **多会话并行**：可在同一项目中开启多个会话处理任务；支持将对话导出为 Markdown，便于保存和分享。
- **多模型接入**：官方支持 200+ 模型服务商，包括本地模型；也可通过自定义服务商接入 CDKAPI。
- **订阅接入**：支持连接已有的 GitHub Copilot、ChatGPT Plus/Pro 订阅，或使用 API Key。详见[官方接入介绍](https://opencode.ai/)。
- **工具扩展**：支持 MCP、Skills 和自定义代理，可按项目需求扩展编程工作流。

**平台支持**：终端 CLI、桌面应用，以及 VS Code、Cursor 等 [IDE 扩展](https://opencode.ai/v1/docs/ide/)。本教程使用 **OpenCode CLI V2**。

下面以 CDKAPI Codex 分组的 `gpt-6.1-sol` 为例，提供**手动配置**与 **CC Switch 配置**两种方式。开始前准备好 [API Key](/zh/guides/api-keys) 与可用余额。

## 1. 安装 OpenCode

macOS / Linux 已有 npm 时运行：

```bash
npm install -g @opencode/cli
opencode --version
```

已安装 **2.x** 可跳过。Windows 使用[官方安装包](https://opencode.ai/docs/)并加入 PATH；V1 用户先按[迁移说明](https://opencode.ai/docs/migrate-v1/)升级。

## 2. 配置 CDKAPI（二选一）

选择下面任意一种方式，完成后直接进入第 3 步启动 OpenCode。

### 方式一：手动配置

创建 `~/.config/opencode/opencode.json`，供所有项目共用。目录不存在时先创建；已有配置请合并，不要整份覆盖。

macOS 可在 Finder 按 `Command + Shift + G`，输入 `~/.config/opencode` 打开目录。

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "cdkapi/gpt-6.1-sol",
  "providers": {
    "cdkapi": {
      "name": "CDKAPI",
      "package": "@opencode/ai/providers/openai-compatible/responses",
      "settings": {
        "baseURL": "https://www.cdkapi.com/v1",
        "apiKey": "sk-user-example"
      },
      "models": {
        "gpt-6.1-sol": {
          "name": "GPT-6.1 Sol (CDKAPI)"
        }
      }
    }
  }
}
```

将 `sk-user-example` 替换为自己的 CDKAPI API Key 后保存。密钥保存在本机配置中，请勿分享。

示例使用 **Responses** 协议。请确认密钥分组支持 `gpt-6.1-sol`；换模型时同步修改两处模型 ID，以[模型广场](https://cdkapi.com/pricing)为准。

### 方式二：借助 CC Switch

安装支持 OpenCode V2 的[新版 CC Switch](https://github.com/farion1231/cc-switch)，无需手动创建配置文件。

1. 左侧选择 **OpenCode → 添加供应商 → 自定义配置**。
2. **供应商标识**填写 `cdkapi`，**名称**填写 `CDKAPI`。如果已有 CDKAPI，直接编辑现有卡片即可；截图用 `cdkapi-example` 演示另一个唯一标识。

![CC Switch 添加 OpenCode 自定义供应商的标识和名称](/img/guides/cc-switch-opencode-create.jpg)

*选择自定义配置，填写供应商标识和名称。*

3. 将下方内容完整替换到 **配置 JSON**，把 `sk-user-example` 换成自己的 Key。这是单个供应商配置，不要粘贴方式一的整份文件。

```json
{
  "name": "CDKAPI",
  "package": "@opencode/ai/providers/openai-compatible/responses",
  "settings": {
    "baseURL": "https://www.cdkapi.com/v1",
    "apiKey": "sk-user-example"
  },
  "models": {
    "gpt-6.1-sol": {
      "name": "GPT-6.1 Sol (CDKAPI)"
    }
  }
}
```

![CC Switch OpenCode V2 供应商 JSON，使用示例密钥和 Responses 协议](/img/guides/cc-switch-opencode-json.jpg)

*替换示例密钥，核对地址与模型，然后点击添加。*

4. 点击 **添加**。若返回列表后在 **可添加** 中，再点卡片上的 **添加**；出现在 **已添加** 后，配置就已写入 OpenCode。

![CC Switch 中已添加的 CDKAPI OpenCode 供应商](/img/guides/cc-switch-opencode-added.jpg)

*确认 CDKAPI 在已添加列表中，然后启动 OpenCode 选择模型。*

## 3. 启动 OpenCode

在终端进入项目目录，输入：

```
opencode
```

## 4. 发送第一条消息

检查底部模型为 **GPT-6.1 Sol (CDKAPI)**，发送 `hi`。需要切换时输入 `/models`，选择 CDKAPI 模型。

![OpenCode 终端界面，通过 CDKAPI 使用 GPT-6.1 Sol 对话](/img/guides/opencode-cli-chat.jpg)

*OpenCode CLI 实际界面：在底部输入需求，并选择要使用的模型。*

到 CDKAPI [使用分析](https://cdkapi.com/usage-logs/common)查看对应请求的模型与 Token。下图是另一条连接测试的记录，费用以 CDKAPI 日志为准。

![CDKAPI 日志中的 gpt-6.1-sol 请求与 Token 用量](/img/guides/opencode-cdkapi-usage.jpg)

*按请求时间核对用量记录。*

## 常见问题

| 问题 | 处理 |
| --- | --- |
| 必须用 opencode.jsonc 吗？ | 不需要，本页统一用 `opencode.json`；JSONC 额外支持注释和末尾逗号 |
| 找不到模型或配置不生效？ | 检查版本为 2.x、文件路径和 JSON；项目内配置可能覆盖用户配置，见[配置说明](https://opencode.ai/docs/config/) |
| 401 / 模型不可用？ | 核对 Key、余额、分组及完整模型 ID，确认已将示例密钥替换为自己的 Key |

连接或工具调用失败时，查看[用量排错](/zh/guides/usage)与[线路说明](/zh/guides/endpoints)。
