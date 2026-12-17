---
title: "Cubenceline Setup"
seoTitle: "Cubenceline Setup: Balance in the Claude Code Status Bar | CDKAPI"
summary: "Install Cubenceline to show your CDKAPI balance and usage in the Claude Code status bar: add the config, restart, and fix a missing or stale readout."
keywords: "cubenceline, claude code status bar, claude code usage"
icon: square-terminal
sort: 9
---

# Cubenceline Setup

## About the tool

**Purpose**: [Cubenceline](https://github.com/CDKAPI-com/CDKAPILine) is a status-line tool for displaying information within Claude Code terminal sessions.

**Key features**:

- **Status-line integration**: display session information through Claude Code’s `statusLine` configuration.
- **Lightweight implementation**: written in Rust for terminal status-line use.
- **Display and installation**: Nerd Font icons, colors, npm installation and update notifications.

**Platforms**: Windows, macOS and Linux, used alongside Claude Code. The examples below cover Windows and macOS.

::: info
### Base URL and routes {.ignore-header}

The examples use the API endpoint `https://www.cdkapi.com`. Keep any request path when switching routes. See [API endpoints and Base URL configuration](/en/guides/endpoints).
:::

---

## 1. Install

```bash
npm install -g @cdkapi/cubenceline
```

---

## 2. Configure the status bar

::::: tabs
:::: tab Windows
Find or create the `~/.claude/settings.json` file and add the following configuration:

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "sk-user-example",
    "ANTHROPIC_BASE_URL": "https://www.cdkapi.com",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": 1
  },
  "statusLine": {
    "type": "command",
    "command": "C:/Users/YourUsername/.claude/ccline/cubenceline.exe",
    "padding": 0
  }
}
```

::: warning
Please replace `sk-user-example` with your API Key, and replace the `command` path with your actual `.claude` file path.
:::
::::

:::: tab macOS
Find or create the `~/.claude/settings.json` file and add the following configuration:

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
Please replace `sk-user-example` with the API Key created on the CDKAPI platform.
:::
::::
:::::

---

## 3. Restart Claude Code

After configuration, the terminal status bar will display relevant status information when using Claude Code.

![Cubenceline status bar in Claude Code](/img/mac_cubenceline.png)

*Restart Claude Code and check the status bar at the bottom.*

---

## Having Issues?

Check the [FAQ](/en/faq/general), or get help through [pre-sales and after-sales support](/en/faq/general#pre-sales-and-after-sales-support).
