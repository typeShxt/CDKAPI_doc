---
title: "GLM · Claude Code 配置"
seoTitle: "GLM 接入 Claude Code 配置 | CDKAPI"
summary: "通过 CDKAPI 中转 GLM 等国产模型：用 CC Switch 或 settings.json 将 GLM 接入 Claude Code，配置协议与模型映射。"
keywords: "glm claude code，glm 中转，国模中转站，claude code 中转"
icon: brands/glm-color.svg
sort: 4
---

# 在 Claude Code 中使用 GLM

## 项目介绍

**项目定位**：GLM 是智谱的模型系列，Claude Code 是终端编程工具。通过兼容的 Messages 接口，可以让 Claude Code 使用 GLM 处理项目任务。

**使用场景**：阅读项目、编写与修改代码、分析报错、调用终端工具。模型表现和可用能力取决于所选型号及线路。

**平台支持**：跟随 Claude Code；尚未安装请先看 [Claude Code 安装教程](/zh/cli/claude-code)。智谱也提供了 [Claude Code 官方接入说明](https://docs.bigmodel.cn/cn/coding-plan/tool/claude)，本页使用 CDKAPI 的地址与密钥。

## 1. 选择支持 Messages 的分组

准备 [CDKAPI API Key](/zh/guides/api-keys)，在模型广场搜索 `glm-5.3`，选择支持 **Messages** 的分组。当前 `glm-off(base0.5x)` 支持 Messages；另一个带 `response` 的分组不能直接套用本教程。Claude Code 需要 Messages，不能只看模型名称。

## 2. 配置模型（二选一）

### 方式一：使用 CC Switch（推荐）

打开 **CC Switch → Claude Code → 添加供应商 → 自定义**，名称填写 `CDKAPI GLM`，输入自己的 Key 和 API 地址。

![CC Switch 中添加 CDKAPI GLM，填写密钥与 API 地址](/img/guides/glm-ccs-endpoint.jpg)

*API 地址填写 https://www.cdkapi.com，不加 /v1。*

展开高级设置，按下表核对。点击 **获取模型列表**选择 `glm-5.3`；若需手动填写，以模型广场中的完整 ID 为准。

| 设置 | 选择或填写 |
| --- | --- |
| 接口格式 | **Anthropic Messages（原生）** |
| 完整 URL 模式 | 关闭 |
| 认证字段 | `ANTHROPIC_AUTH_TOKEN` |
| 默认模型与各角色实际模型 | `glm-5.3` |

![CC Switch 的 Anthropic Messages 设置及 GLM 模型角色映射](/img/guides/glm-ccs-models.jpg)

*显示名称可以写 GLM 5.3，实际模型 ID 填 glm-5.3。各角色均映射到所选 GLM 模型。*

保存并启用 **CDKAPI GLM**，重新打开 Claude Code。以后切回 Claude 模型时，在 CC Switch 中切换供应商即可。

### 方式二：手动编辑配置文件

打开或创建 `~/.claude/settings.json`；Windows 对应 `%USERPROFILE%\.claude\settings.json`。已有配置先备份，合并 `env` 字段，保留原有权限等设置。把示例 Key 换成自己的：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-user-example",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "ANTHROPIC_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5.3",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-5.3",
    "CLAUDE_CODE_SUBAGENT_MODEL": "glm-5.3"
  }
}
```

## 3. 启动并对话

在自己的项目目录打开终端，输入：

```bash
claude
```

通过 `/model glm-5.3` 确认模型，发送 `hi`。收到回复后，在 [CDKAPI 消费明细](https://cdkapi.com/usage-logs/common)核对实际调用的模型。

![Claude Code 切换到 glm-5.3 后发送 hi 并成功收到回复](/img/guides/glm-claude-code-chat.png)

*通过 /model glm-5.3 切换模型，发送 hi，确认能够正常对话。*

## 遇到问题

| 情况 | 检查方法 |
| --- | --- |
| 404 或协议错误 | 使用 Messages 分组，Base URL 不加 /v1，关闭完整 URL 模式 |
| 仍然调用 Claude | 检查供应商是否启用、各角色映射是否保存，并重新启动客户端 |
| 401 或无模型权限 | 检查 Key 状态和 GLM 分组权限；Claude 专用分组的 Key 不能直接调用 GLM |
| 密钥额度已用完 | 到密钥管理检查该 Key 的独立限额；账户有余额也不代表密钥额度足够 |
