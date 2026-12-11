---
title: "Terminal Basics: Your First Command Line"
summary: "A first-time guide to macOS Terminal and Windows PowerShell, with a safe practice exercise before configuring an AI tool."
icon: square-terminal
sort: 3
---

# Terminal basics

If a guide says “open a terminal and run this command” and you do not know where to start, this page is for you. You will check your location and create a practice folder. No software installation or API key is needed.

::: tip
### Just want to chat with AI first? {.ignore-header}

Follow the [beginner guide](/en/start/beginner) to have your first conversation in a browser. You only need this page when you are ready to use a command-line tool.
:::

## 1 Open the right window

A **terminal** is a window where you type commands for your computer to run. A **browser** opens websites, and an **editor** changes files. Enter terminal commands in the terminal, not in a browser's address bar or a chat box. Some editors include a terminal panel, but we will use a separate system window for this exercise.

:::: tabs
::: tab macOS
1. Press **Command + Space** to open Spotlight search.
2. Type `Terminal` and press Return to open the Terminal app.
3. Look for a cursor where you can type. Text before it may include your username, location, and `%` or `$`. This is the **prompt**, not part of the command to copy.

If the shortcut does not open search, open Terminal from **Applications → Utilities** instead.
:::

::: tab Windows
1. Open the **Start menu** and search for `PowerShell`.
2. Open **Windows PowerShell** or **PowerShell** normally. You do not need “Run as administrator.”
3. Look for a cursor after text such as `PS C:\Users\YourName>`. That text is the **prompt**, not part of the command to copy.

If Windows Terminal opens, select its **PowerShell** tab. This page uses PowerShell, not Command Prompt (cmd).
:::
::::

## 2 Run your first command

Click inside the terminal window, type the following line, and press **Enter** (Return on a Mac). You can also copy the code block and paste it, usually with **Command + V** on macOS or **Ctrl + V** in Windows PowerShell.

```
pwd
```

`pwd` means “show the folder I am in.” macOS may show `/Users/YourName`; PowerShell may show a `Path` heading followed by `C:\Users\YourName`. Your path will be different from other people's paths; it does not need to match these examples exactly.

The basic pattern is **enter one command → press Enter → read the result → wait for the prompt to return**. A command can succeed without printing anything.

::: info
### Copy only the command {.ignore-header}

The code blocks on this page do not include prompts. In other guides, a leading `$`, `%`, or `PS ...>` may represent the prompt and should not be copied. Example output is not another command to run either.
:::

## 3 Create and enter a practice folder

In the same window, follow these three steps in order. Run just one command at a time.

**First, create a folder.**

```bash
mkdir cdkapi-practice
```

This creates a folder named `cdkapi-practice` in your current location. macOS usually prints nothing on success; PowerShell usually lists the new folder. If it says the folder already exists, you may have practiced before. Continue to the next step without deleting it.

**Next, enter the folder.**

```bash
cd cdkapi-practice
```

`cd` means “change to this folder.” It changes the terminal's current location; it does not move your files.

**Finally, check your location.**

```
pwd
```

The printed path should end in `cdkapi-practice`. You have completed the exercise! You can keep this empty folder. When a later tool guide asks you to enter a project folder, switch to your actual project instead.

If creating the folder reports “Access denied” or `Permission denied`, check the result of your first `pwd`. Run `cd ~` to switch to your own user folder, then retry the folder-creation step. This exercise does not need administrator privileges.

## 4 Understand paths placeholders and environment variables

A **path** is the address of a file or folder. A relative path such as `cdkapi-practice` starts from your current location. An absolute path such as `/Users/YourName/...` or `C:\Users\YourName\...` gives the full location. `..` means the parent folder, and `~` means your user's home folder.

Put a path in straight double quotes if it contains spaces. For example, `cd "My Project"` works only if a folder named `My Project` really exists in your current location. Do not copy another person's username or file path unchanged.

A **placeholder** is example text you must replace, such as `YOUR_API_KEY` or `your-api-key`. Where a key is required, replace it with the actual key you created in CDKAPI. Examples wrapped in angle brackets usually need the whole placeholder replaced, too. Read the instructions around the code block to find out what value is needed.

An **environment variable** is a setting a tool reads, such as a service address or key. macOS guides may use `export`; PowerShell guides may use `$env:`. These forms are not interchangeable. Here, `$env:` is part of the command, not a prompt.

- **Session settings** normally apply only to the current terminal window or tab and need setting again after it closes. Other windows that are already open do not automatically receive them.
- **Persistent settings** are saved in system settings or configuration files. You usually need to open a new terminal or restart the tool for them to take effect. Follow the instructions for your tool and operating system; do not paste the same configuration into every file.

::: warning
### Use your key only where it is needed {.ignore-header}

An API key can be used to make requests and spend credits. Keep real keys out of screenshots, public repositories, and support messages. If configuration fails, check the variable name and terminal type before copying more unfamiliar commands.
:::

![The .codex config folder path in Windows Explorer](/img/codex_win1.png)

*Path example: Windows Explorer shows the user folder and .codex directory; this is a folder path, not a terminal command.*

## 5 Check what your chosen tool requires

Open the guide for the tool you plan to use and check its prerequisites first. **Only if it requires Node.js or npm**, run the following commands separately to check whether they are installed. These commands do not install or update software.

First, check Node.js:

```bash
node --version
```

Then, check npm:

```bash
npm --version
```

A version number means the terminal can find that program. Compare it with the version required by your tool's guide. If the command cannot be found, follow that guide's installation instructions, then open a new terminal and check again. You do not need to install either program just for this practice exercise.

![Node.js download page](/img/guides/node-download.jpg)

*If your tool requires Node.js, choose your system and LTS on the official download page, then check the version.*

## 6 Work through common problems

- **`command not found` or “not recognized as a command”**: check spelling and whether the command is for your terminal. For a tool command, also check that the tool is installed and open a new terminal.
- **“Cannot find path” or `No such file or directory`**: use `pwd` to check your location. Confirm that the folder exists, its name is correct, and paths containing spaces are in double quotes.
- **An extra `>` or `>>` appears without running the command**: a quote may be missing, or the pasted line may be incomplete. Press **Ctrl + C** to cancel the current input, then enter one complete command again.
- **You want to stop a running command**: **Ctrl + C** usually requests an interruption. On macOS, use **Control + C**, not Command + C. It is not an undo command and cannot reverse changes already made. Avoid interrupting an installation or update casually; some interactive tools also handle this shortcut themselves.
- **PowerShell says running scripts is disabled**: keep the error text and consult your tool's guide or ask for help. Do not disable system execution restrictions just to clear an error.

When asking for help, include your operating system, terminal name, the command, and the full error text. Remove keys and other private information first.

## 7 Choose your next guide

If you still need an account or your first conversation, return to the [beginner guide](/en/start/beginner). If you already know the process, use the [quick start](/en/start/quick-start). When you are ready for a command-line tool, choose one guide:

- [Set up Claude Code](/en/cli/claude-code)
- [Set up Codex](/en/cli/codex)
- [Set up Gemini CLI](/en/cli/gemini-cli)
- [CLI environment preparation and installation troubleshooting](/en/start/environment)
