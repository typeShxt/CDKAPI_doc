---
title: "DeepSeek · Claude Code 配置"
seoTitle: "DeepSeek 接入 Claude Code | CDKAPI"
summary: "通过 CDKAPI 的 DeepSeek 中转站，用 CC Switch 或 settings.json 把 DeepSeek 接入 Claude Code，配置协议与模型映射。"
keywords: "deepseek 中转站，deepseek claude code，deepseek 中转，claude code deepseek"
icon: brands/deepseek-color.svg
sort: 3
---

# 在 Claude Code 中使用 DeepSeek

## 项目介绍

**项目定位**：DeepSeek 是深度求索的模型系列，Claude Code 是终端编程工具。通过兼容的 Messages 接口，可以让 Claude Code 使用 DeepSeek 处理项目任务。

**使用场景**：阅读项目、编写与修改代码、分析报错、调用终端工具。模型表现和可用能力取决于所选型号及线路。

**平台支持**：跟随 Claude Code；尚未安装请先看 [Claude Code 安装教程](/zh/cli/claude-code)。模型介绍见 [DeepSeek 官方文档](https://api-docs.deepseek.com/)，本页使用 CDKAPI 的地址与密钥。

## 1. 选择支持 Messages 的分组

准备 [CDKAPI API Key](/zh/guides/api-keys)，在模型广场搜索 `deepseek-v4-flash`，选择支持 **Messages** 的分组。CDKAPI 的 DeepSeek 兼容 **Messages、Chat Completions、Responses** 多种格式，本教程以 Claude Code 使用的 **Messages** 为例；具体支持范围以所选分组为准。

![模型广场中 DeepSeek 系列模型：分组、倍率与输入输出单价](/img/guides/deepseek-model-cards.png)

*同一系列有多个版本，按卡片上的模型 ID 和分组挑选。*

## 2. 配置模型（二选一）

### 方式一：使用 CC Switch（推荐）

打开 **CC Switch → Claude Code → 添加供应商 → 自定义**，名称填写 `CDKAPI DeepSeek`，输入自己的 Key 和 API 地址。

![CC Switch 的 Claude Code 供应商 API 地址填写位置](/img/guides/cc-switch-claude-endpoint.jpg)

*API 地址填写 https://www.cdkapi.com，不加 /v1。*

展开高级设置，按下表核对。点击 **获取模型列表**选择 `deepseek-v4-flash`；若需手动填写，以模型广场中的完整 ID 为准。

| 设置 | 选择或填写 |
| --- | --- |
| 接口格式 | **Anthropic Messages（原生）** |
| 完整 URL 模式 | 关闭 |
| 认证字段 | `ANTHROPIC_AUTH_TOKEN` |
| 默认模型与各角色实际模型 | `deepseek-v4-flash` |

显示名称可以填写 `DeepSeek Flash`，各角色的**实际模型 ID** 都填写 `deepseek-v4-flash`，避免子任务仍调用 Claude 模型。

保存并启用 **CDKAPI DeepSeek**，重新打开 Claude Code。以后切回 Claude 模型时，在 CC Switch 中切换供应商即可。

### 方式二：手动编辑配置文件

打开或创建 `~/.claude/settings.json`；Windows 对应 `%USERPROFILE%\.claude\settings.json`。已有配置先备份，合并 `env` 字段，保留原有权限等设置。把示例 Key 换成自己的：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-user-example",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "ANTHROPIC_MODEL": "deepseek-v4-flash",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "deepseek-v4-flash",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "deepseek-v4-flash",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "deepseek-v4-flash",
    "CLAUDE_CODE_SUBAGENT_MODEL": "deepseek-v4-flash"
  }
}
```

## 3. 启动并对话

在自己的项目目录打开终端，输入：

```bash
claude
```

通过 `/model deepseek-v4-flash` 确认模型，发送 `hi`。收到回复后，在 [CDKAPI 消费明细](https://cdkapi.com/usage-logs/common)核对实际调用的模型。

## 遇到问题

| 情况 | 检查方法 |
| --- | --- |
| 404 或协议错误 | 使用 Messages 分组，Base URL 不加 /v1，关闭完整 URL 模式 |
| 仍然调用 Claude | 检查供应商是否启用、各角色映射是否保存，并重新启动客户端 |
| 401 或无模型权限 | 检查 Key 状态、额度和 DeepSeek 分组权限 |

使用 DeepSeek Harness 的用户，继续查看 [DSH 配置教程](/zh/tools/deepseek-harness)。
