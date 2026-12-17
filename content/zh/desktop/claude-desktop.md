---
title: "Claude Desktop 桌面配置"
seoTitle: "Claude Desktop 接入配置教程 | CDKAPI"
summary: "用 CC Switch 把 CDKAPI 添加到 Claude Desktop：准备 API Key、拉取可用的 Claude 模型、切换配置并重启客户端，开始对话后核对实际用量。"
keywords: "claude desktop，claude desktop 配置，claude code 桌面版，claude 桌面版"
icon: brands/claude-color.svg
sort: 0
---

# Claude Desktop 接入 CDKAPI

## 项目介绍

**项目定位**：[Claude Desktop](https://claude.com/download) 是 Anthropic 的桌面客户端，可在图形界面中处理对话、文件和编程任务。

**核心特色**：

- **Code 工作区**：选择项目目录，阅读代码、修改文件并查看差异。
- **多会话管理**：同时处理不同项目和任务。
- **工具扩展**：通过 MCP、Skills 和插件扩展工作流。

**平台支持**：macOS、Windows，另有 Linux Beta。本文演示桌面客户端通过 CC Switch 配置 CDKAPI 网关；第三方网关模式可用功能以客户端实际界面为准。功能说明见[官方桌面文档](https://code.claude.com/docs/en/desktop)。

## 1. 准备客户端和密钥

安装并打开 [Claude Desktop](https://claude.com/download) 和 [CC Switch](https://github.com/farion1231/cc-switch)。准备一个支持 Claude 模型且允许该客户端的 [CDKAPI API Key](/zh/guides/api-keys)。

CC Switch 中 **Claude Desktop** 与 **Claude Code** 是两个独立入口，需分别配置。

## 2. 添加 CDKAPI

在 CC Switch 左侧选择 **Claude Desktop → 添加供应商**，搜索 `CDKAPI`，点击预设。

![CC Switch 的 Claude Desktop 页面搜索 CDKAPI](/img/guides/desktop-preset.jpg)

*确认顶部是 Claude Desktop，再选择 CDKAPI。*

填写自己的 **API Key**（如 `sk-user-example`，示例不可用），请求地址使用 `https://www.cdkapi.com`，**接入方式**选择 **直连**。

## 3. 获取模型并保存

点击 **获取模型列表**，选择当前密钥分组支持的 Claude 模型，再点击 **添加**。移除获取列表中没有的预设型号；`1M` 仅在所选模型及分组确实支持时勾选。

![Claude Desktop 的请求地址、直连方式与获取模型列表按钮](/img/guides/desktop-models.jpg)

*使用根地址，直接获取模型列表，不必手动输入模型 ID。*

## 4. 切换并重启 Claude Desktop

回到供应商列表，确认 CDKAPI 显示 **使用中**；若未启用，点击卡片的 **切换**。

![CC Switch 中 Claude Desktop 的 CDKAPI 供应商已启用](/img/guides/desktop-active.jpg)

*顶部显示直连 CDKAPI，卡片显示使用中。*

从应用菜单选择 **Quit Claude**（Windows 使用退出），再重新打开；只关闭窗口可能仍保留旧配置。

出现自定义推理网关欢迎页时，点击 **Continue**。

![Claude Desktop 自定义推理网关欢迎页](/img/guides/desktop-welcome.jpg)

*此页面说明客户端已读取本机网关配置，点击 Continue 进入。*

## 5. 开始使用

进入 **Code**，新建会话，点击输入框下方的文件夹按钮，选择一个空白练习目录，再选择获取到的模型。

输入 `hi`，发送后等待回复。

![Claude Desktop 使用 Fable 5 回复 hi](/img/guides/desktop-success.jpg)

*收到完整回复，说明实际模型对话已打通。*

## 6. 核对用量

打开 CDKAPI [使用分析 → 日志](https://cdkapi.com/usage-logs/common)，按请求时间、模型和密钥核对记录。客户端可能额外发起连接检查、会话命名等请求；短消息也可能携带较多上下文和缓存写入，费用以日志为准。

![Claude Desktop 的 Fable 5 用量日志示例](/img/guides/desktop-usage.jpg)

*核对输入、输出、缓存和消耗，不能仅按消息字数估算费用。*

## 常见问题

| 问题 | 处理 |
| --- | --- |
| 找不到 Claude Desktop 入口 | 更新 CC Switch，确认选择的是桌面客户端入口 |
| 仍进入原来的官方账号模式 | 确认 CDKAPI 已切换为“使用中”，完全退出客户端再打开 |
| 模型列表为空 | 核对 Key、分组和地址后重新获取；手动添加仅作备用 |
| 模型不可用或 401 | 核对 Key 状态、分组是否允许 Desktop，以及实际模型 ID |
| 404 | 本例使用 Anthropic Messages 兼容根地址，不填写 `/v1/responses` |

该流程使用原生 Claude 模型。要使用 GPT 等其他模型，需要另行配置协议转换或模型映射，不能只替换模型名称。
