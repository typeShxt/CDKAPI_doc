---
title: "Cubenceline 安装配置"
seoTitle: "Cubenceline 安装配置 | CDKAPI"
summary: "安装 Cubenceline，在 Claude Code 状态栏显示余额与用量：写入状态栏配置、重启客户端生效，并排查不显示或数据不更新的常见原因。"
keywords: "cubenceline，claude code 状态栏，claude code 用量"
icon: square-terminal
sort: 9
---

# Cubenceline 安装配置

## 项目介绍

**项目定位**：[Cubenceline](https://github.com/CDKAPI-com/CDKAPILine) 是 Claude Code 的状态栏工具，用于在终端会话中显示状态信息，适合希望随时查看会话状态的用户。

**核心特色**：

- **状态栏集成**：通过 Claude Code 的 `statusLine` 配置显示信息，无需切换到其他窗口。
- **轻量运行**：使用 Rust 实现，面向终端状态栏场景。
- **显示与安装**：支持 Nerd Font 图标和颜色，通过 npm 安装，并提供更新通知。

**平台支持**：Windows、macOS 和 Linux；需配合 Claude Code 使用。下文提供 Windows 与 macOS 的配置示例。

---

## 1. 安装

```bash
npm install -g @cdkapi/cubenceline
```

---

## 2. 添加状态栏配置

::::: tabs
:::: tab Windows
找到或创建 `~/.claude/settings.json` 文件，添加以下配置：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-user-example",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": 1
  },
  "statusLine": {
    "type": "command",
    "command": "C:/Users/你的用户名/.claude/ccline/cubenceline.exe",
    "padding": 0
  }
}
```

::: warning
请将 `sk-user-example` 替换为 API Key，并将 `command` 路径替换为你的 `.claude` 文件实际路径。
:::
::::

:::: tab macOS
找到或创建 `~/.claude/settings.json` 文件，添加以下配置：

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-user-example",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": 1
  },
  "statusLine": {
    "type": "command",
    "command": "~/.claude/ccline/cubenceline",
    "padding": 0
  }
}
```

::: info
请将 `sk-user-example` 替换为 CDKAPI 平台创建的 API Key。
:::
::::
:::::

---

## 3. 重启 Claude Code

配置完成后，在使用 Claude Code 时，终端状态栏会显示相关的状态信息。

![Cubenceline status bar in Claude Code](/img/mac_cubenceline.png)

*重启后，检查终端底部是否出现状态栏。*

---

## 遇到问题？

查看 [常见问题](/zh/faq/general) 文档，或通过[售前与售后支持](/zh/faq/general#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)获取帮助。
