---
title: "环境准备与安装排错"
seoTitle: "环境准备与安装排错：Node.js | CDKAPI"
summary: "安装 Node.js 与 npm，检查版本与 PATH 是否指向正确的可执行文件，确认配置文件的位置与合并规则，并处理权限、镜像源与命令找不到等常见安装错误。"
keywords: "node.js 安装，npm，安装报错，path"
icon: wrench
sort: 4
---

# 安装前的环境准备

只安装你准备使用的工具需要的依赖。Cherry Studio、CC Switch 这类桌面客户端不用装 Node；Claude Code、Codex 用官方原生安装也不用，只有走 npm 才需要 Node 和 npm。Gemini CLI 的 npm 方式要求 Node.js 20 以上，Claude Code 当前 npm 包要求 22 以上。

## 安装 Node.js 与 npm

1. 打开 [Node.js 官方下载页](https://nodejs.org/en/download)，选择当前受支持的 LTS 版本及你的操作系统、处理器架构。
2. Windows / macOS 可以选择对应安装包，按安装程序完成安装。Linux 按下载页所选发行环境的说明安装；已有版本管理器时沿用它，避免多种安装方式互相覆盖。
3. 关闭并重新打开终端。VS Code 集成终端还需新建终端，必要时重启 VS Code。
4. 分别执行以下两条命令，确认都能显示版本：

```bash
node --version
npm --version
```

比较 Node 主版本与目标工具要求。不要为了“兼容”安装已停止维护的旧版本；使用受支持的 LTS，并核对[Claude Code](https://code.claude.com/docs/en/setup)与[Gemini CLI](https://geminicli.com/docs/get-started/installation/)当前要求。

![Node.js 官网下载页面](/img/guides/node-download.jpg)

*官网下载页先选择操作系统和 LTS 版本；安装方式只选一种。*

![Node.js 安装包下载列表](/img/guides/node-installers.jpg)

*使用安装包时，在页面下方核对系统和架构，再下载安装程序。*

## 安装工具并检查入口

回到对应工具教程，只选择一种安装方式。安装结束后运行它的版本命令，例如 `claude --version`、`codex --version`、`gemini --version` 或 `opencode --version`。

看到版本号说明终端找到了程序，不代表 API 已配置成功。接下来仍需完成地址、密钥、模型和首次请求验证。

若安装成功但找不到命令，检查终端实际解析的路径：

macOS / Linux：

```
command -v node
command -v npm
command -v codex
```

Windows PowerShell：

```
Get-Command node
Get-Command npm
Get-Command codex
```

将 `codex` 换成要检查的工具名。找不到时先重开终端，再检查安装目录是否在 PATH；路径指向旧安装时，按原安装方式整理版本，不要直接删除整个用户目录。

## 文件名、目录和配置合并

- Windows 资源管理器开启“文件扩展名”和“隐藏的项目”。`.env`、`settings.json`、`config.toml` 后面不能多出 `.txt`。
- `~` 表示当前用户主目录；PowerShell 的用户目录用 `$env:USERPROFILE`。路径含空格时加引号。
- WSL 是独立 Linux 环境。决定在 Windows 还是 WSL 运行工具，并在同一环境安装和配置，不混用两套主目录。
- 文件已存在时先备份，在原 JSON 对象或 TOML 表中合并字段，不重复粘贴两份顶层结构，不覆盖已有权限和插件。
- 配置中的 `your-api-key-here`、`YOUR_MODEL_ID` 是占位符。替换后只在本地检查语法。

## 常见安装错误

| 错误 | 处理 |
| --- | --- |
| `EBADENGINE` | 当前 Node 不满足包要求，切换到满足要求的受支持版本后重开终端 |
| `EACCES` / 权限不足 | 查看安装目录权限或使用用户级安装方式，按官方说明修复；不要反复加 sudo 安装 |
| 下载超时 / 代理错误 | 检查网络和当前代理配置，再重试；不要关闭 TLS 证书校验 |
| PowerShell 禁止运行 npm.ps1 | 可用 `npm.cmd --version` 确认 npm 本体，再用 `npm.cmd install ...` 执行对应安装命令；组织设备遵循管理员要求 |
| 安装后仍是旧版本 | 用上面的路径检查定位正在执行的程序，避免同时保留多个相互冲突的安装入口 |

求助时提供操作系统、终端、版本、执行命令和错误文字，先移除其中的密钥。

## 下一步

选择 [Claude Code](/zh/cli/claude-code)、[Codex](/zh/cli/codex)、[Gemini CLI](/zh/cli/gemini-cli) 或 [OpenCode](/zh/tools/opencode) 完成接入。更希望用界面管理配置，可看 [CC Switch](/zh/cli/cc-switch)。
