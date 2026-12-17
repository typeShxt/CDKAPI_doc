---
title: "Claude Code"
seoTitle: "Claude Code FAQ: Errors and Troubleshooting"
summary: "Diagnose Claude Code connection timeouts, 401 authentication failures, unavailable models and environment variables that never take effect, plus billing."
keywords: "claude code errors, claude code 401, claude code faq"
icon: brands/claude-color.svg
sort: 1
---

# Claude Code FAQ

Here are common questions and solutions when using Claude Code.

For help, choose a channel under [pre-sales and after-sales support](/en/faq/general#pre-sales-and-after-sales-support).

::: info
### Base URL and routes {.ignore-header}

The examples use the API endpoint `https://www.cdkapi.com`. Keep any request path when switching routes. See [API endpoints and Base URL configuration](/en/guides/endpoints).
:::

---

## Usage Tips

::: details What are the common Claude Code commands?
| Command | Description |
| --- | --- |
| `claude` | Start interactive session |
| `claude -p [question]` | Single Q&amp;A mode, exits after answering |
| `claude -c` | Resume the most recent session |
| `claude --model sonnet` | Specify the model to use |
| `claude mcp` | Manage MCP server connections |
:::

::: details How to resume a previous session?
Use the `claude -c` command to resume the most recent conversation session and continue your previous work.
:::

---

## Configuration Issues

::: details How to configure Claude Code extension in VSCode?
1. First complete CLI configuration (refer to [Claude Code Setup](/en/cli/claude-code))

2. Open configuration directory:

   - Windows: `Win+R` and enter `%userprofile%\.claude`
   - macOS: `Command+Shift+G` and enter `~/.claude`

3. Search for login in the Claude Code extension settings and enable Disable Login Prompt for the third-party provider setup; see the setup guide.

4. Restart VSCode
:::

::: details What to do if configuration file doesn't take effect?
1. Confirm the configuration file path is correct (Windows: `%userprofile%\.claude\settings.json`, macOS: `~/.claude/settings.json`)
2. Check if the file name is correct, make sure it's `settings.json` not `settings.json.txt`
3. Check if JSON format is correct (validate locally; do not upload credential-bearing files)
4. Restart the terminal and try again
:::

::: details What to do if API Key is invalid?
1. Confirm API Key is copied correctly without extra spaces
2. Confirm API Key has not expired, check key status in CDKAPI console
3. Confirm `ANTHROPIC_BASE_URL` matches the root URL of your selected route, such as `https://www.cdkapi.com` for Mainland China
:::

---

## Other Issues

::: details What to do about connection timeout or network error?
1. Check if network connection is normal
2. Confirm `ANTHROPIC_BASE_URL` matches the root URL of your selected route, such as `https://www.cdkapi.com` for Mainland China
3. If using a proxy, ensure proxy configuration is correct
4. Try turning off VPN or proxy and retry
:::

::: details What to do about permission-related errors?
1. macOS/Linux: Ensure configuration file has correct read/write permissions `chmod 600 ~/.claude/settings.json`
2. Windows: Check if file is being used by another program, or run terminal as administrator
:::
