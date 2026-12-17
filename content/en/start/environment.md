---
title: "Environment Setup & Troubleshooting"
seoTitle: "Environment Setup: Node.js, npm and PATH Troubleshooting | CDKAPI"
summary: "Install Node.js and npm, check that versions and PATH point at the right binary, learn where config files live and how they merge, and fix install errors."
keywords: "node.js install, npm, path, install errors"
icon: wrench
sort: 4
---

# Prepare your environment

Install only the dependencies your chosen tool needs. Desktop clients such as Cherry Studio and CC Switch do not need Node installed. Claude Code and Codex installed natively do not need Node either; only the npm route needs Node and npm. Gemini CLI's npm method requires Node.js 20 or later, and the current Claude Code npm package requires Node.js 22 or later.

## Install Node.js and npm

1. Open the [official Node.js download page](https://nodejs.org/en/download) and choose a currently supported LTS release, operating system and processor architecture.
2. On Windows / macOS, use the matching installer. On Linux, follow the instructions for your environment. If you already use a version manager, keep using it instead of mixing installation methods.
3. Reopen your terminal. Create a new integrated terminal in VS Code, and restart VS Code if necessary.
4. Check both commands:

```bash
node --version
npm --version
```

Compare the Node major version with your tool's requirements. Use a supported LTS rather than an end-of-life release. Check current [Claude Code](https://code.claude.com/docs/en/setup) and [Gemini CLI](https://geminicli.com/docs/get-started/installation/) requirements.

![Node.js download page](/img/guides/node-download.jpg)

*Select your operating system and LTS version on the official site; use one installation method.*

![Node.js installer download list](/img/guides/node-installers.jpg)

*For an installer, check the system and architecture in the lower section before downloading.*

## Install and locate the tool

Follow one installation method in the relevant guide. Then run its version command: `claude --version`, `codex --version`, `gemini --version` or `opencode --version`.

A version number proves the terminal can find the program, not that API access works. Endpoint, key, model and first-request verification still follow.

If installation succeeds but the command is missing, inspect command resolution.

macOS / Linux:

```
command -v node
command -v npm
command -v codex
```

Windows PowerShell:

```
Get-Command node
Get-Command npm
Get-Command codex
```

Replace `codex` with your tool. Reopen the terminal first, then check whether its installation directory is in PATH. If an old installation is selected, manage it using its original installation method rather than deleting your user directory.

## Files, directories and merging

- Show filename extensions and hidden items in Windows Explorer. `.env`, `settings.json` and `config.toml` must not end in `.txt`.
- `~` means the current user's home; use `$env:USERPROFILE` in PowerShell. Quote paths containing spaces.
- WSL has a separate Linux environment. Install and configure in the same environment where you run the client; do not mix Windows and WSL home directories.
- Back up existing files and merge fields into the existing JSON object or TOML table. Do not paste duplicate top-level structures or overwrite permissions and plugins.
- Replace placeholders such as `your-api-key-here` and `YOUR_MODEL_ID`. Validate credential-bearing files locally.

## Common installation errors

| Error | Action |
| --- | --- |
| `EBADENGINE` | Select a supported Node release satisfying package requirements and reopen the terminal |
| `EACCES` / permission denied | Inspect directory permissions or use a user-level installation according to official guidance; do not repeatedly add sudo |
| Download timeout / proxy error | Check network and proxy configuration; keep TLS certificate verification enabled |
| PowerShell blocks npm.ps1 | Try `npm.cmd --version`, then `npm.cmd install ...` for the relevant package; follow administrator policy on managed devices |
| Version remains old | Locate the selected executable using the commands above and resolve conflicting installation methods |

For support, provide OS, terminal, versions, the command and error text with secrets removed.

## Next steps

Configure [Claude Code](/en/cli/claude-code), [Codex](/en/cli/codex), [Gemini CLI](/en/cli/gemini-cli) or [OpenCode](/en/tools/opencode). For graphical configuration management, see [CC Switch](/en/cli/cc-switch).
