---
title: "Claude Code"
seoTitle: "Claude Code 常见问题：报错排查与使用技巧"
summary: "排查 Claude Code 接入 CDKAPI 时的连接超时、401 鉴权失败、模型不可用与环境变量不生效等常见报错，附带使用技巧与计费问题。"
keywords: "claude code 报错，claude code 401，claude code 常见问题"
icon: brands/claude-color.svg
sort: 1
---

# Claude Code 常见问题

这里汇总了使用 Claude Code 时的常见问题和解决方案。

如需获取支持，请查看[售前与售后支持](/zh/faq/general#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)，选择对应的群入口。

::: info
### Base URL 与线路 {.ignore-header}

本文统一使用 API 地址 `https://www.cdkapi.com`。切换线路时保留具体请求路径。详见[API 线路与 Base URL 配置](/zh/guides/endpoints)。
:::

---

## 使用技巧

::: details 有哪些常用的 Claude Code 命令？
| 命令 | 说明 |
| --- | --- |
| `claude` | 启动交互式会话 |
| `claude -p [问题]` | 单次问答模式，回答后直接退出 |
| `claude -c` | 恢复最近一次会话 |
| `claude --model sonnet` | 指定使用的模型 |
| `claude mcp` | 管理 MCP 服务器连接 |
:::

::: details 如何恢复之前的会话？
使用 `claude -c` 命令可以恢复最近一次的对话会话，继续之前的工作。
:::

---

## 配置问题

::: details 如何配置 VSCode 中的 Claude Code 插件？
1. 先完成 CLI 配置（参考 [Claude Code 安装配置](/zh/cli/claude-code)）

2. 打开配置目录：

   - Windows: `Win+R` 输入 `%userprofile%\.claude`
   - macOS: `Command+Shift+G` 输入 `~/.claude`

3. 在 VS Code 的 Claude Code 扩展设置中搜索 login，为第三方服务商配置开启 Disable Login Prompt；具体步骤见安装配置教程。

4. 重启 VSCode
:::

::: details 配置文件不生效怎么办？
1. 确认配置文件路径正确（Windows: `%userprofile%\.claude\settings.json`，macOS: `~/.claude/settings.json`）
2. 检查文件名是否正确，确保是 `settings.json` 而不是 `settings.json.txt`
3. 检查 JSON 格式是否正确（使用本地编辑器检查，不上传含密钥的配置）
4. 重启终端后再尝试
:::

::: details 提示 API Key 无效怎么办？
1. 确认 API Key 已正确复制，没有多余的空格
2. 确认 API Key 未过期，在 CDKAPI 控制台检查密钥状态
3. 确认 `ANTHROPIC_BASE_URL` 与所选线路的根地址一致，例如大陆线路 `https://www.cdkapi.com`
:::

---

## 其他问题

::: details 连接超时或网络错误怎么办？
1. 检查网络连接是否正常
2. 确认 `ANTHROPIC_BASE_URL` 与所选线路的根地址一致，例如大陆线路 `https://www.cdkapi.com`
3. 如果使用代理，确保代理配置正确
4. 尝试关闭 VPN 或代理后重试
:::

::: details 权限相关错误怎么办？
1. macOS/Linux：确保配置文件有正确的读写权限 `chmod 600 ~/.claude/settings.json`
2. Windows：检查文件是否被其他程序占用，或以管理员身份运行终端
:::
