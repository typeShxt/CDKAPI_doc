---
title: "CC Switch 导入与切换"
seoTitle: "CC Switch 导入与切换配置 | CDKAPI"
summary: "用 CC Switch 从 CDKAPI 控制台一键导入 Claude Code、Codex 与 Gemini 配置：设置默认模型、确认协议、切换配置并验证首次调用。"
keywords: "cc switch，cc switch 安装，cc switch 下载，cc switch 怎么用，codex cc switch，claude code switch"
icon: brands/cc-switch.png
sort: 0
---

# CC Switch 接入 CDKAPI

## 项目介绍

**项目定位**：[CC Switch](https://github.com/farion1231/cc-switch) 是 AI 编程工具的桌面配置管理器，用一个界面管理 Claude Code、Codex、Gemini CLI、OpenCode 等客户端。

**核心特色**：

- **供应商管理**：集中编辑 API 地址、密钥和模型，使用预设或自定义配置。
- **配置切换**：为 Claude Code、Codex 等切换服务商；OpenCode 支持多个供应商共存。
- **工作流管理**：为支持的客户端管理 MCP、Skills、提示词和历史会话。
- **连接模式**：部分客户端支持本地路由、故障转移和模型聚合；支持范围随客户端而异。

**平台支持**：Windows、macOS 和 Linux 桌面应用。需要另外安装对应 CLI；本教程介绍 CDKAPI 导入与直连配置。

## 官方地址与下载

| 用途 | 地址 |
| --- | --- |
| 官网 | [ccswitch.io](https://ccswitch.io) |
| GitHub 仓库 | [github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch) |
| 下载安装包 | [最新 Release](https://github.com/farion1231/cc-switch/releases/latest) |

::: warning
### 认准官网 {.ignore-header}

作者在仓库简介里写明**唯一官网是 ccswitch.io**。CC Switch 管理的是你所有客户端的 API 密钥，从仿冒站点下载的版本可能把密钥回传出去。只从上面两个地址下载。
:::

Release 页面按平台提供安装包，挑和自己机器匹配的那一个：

| 系统 | 下载哪个 |
| --- | --- |
| Windows | `.msi` 安装版；免安装用 `-Portable.zip`。ARM 机型选带 `arm64` 的 |
| macOS | `.dmg`（打开后把图标拖进「应用程序」） |
| Linux | `.deb`（Debian / Ubuntu）、`.rpm`（Fedora / RHEL）或 `.AppImage`（通用，下载后加可执行权限） |

带 `.sig` 后缀的是签名文件，不用下载。装好后先打开一次 CC Switch，再回到浏览器做下面的导入。

## 开始前

**GPT 模型使用 Responses 格式**；下方配置已按此协议设置。

先安装 [CC Switch](https://github.com/farion1231/cc-switch) 和要使用的客户端：[Claude Code](/zh/cli/claude-code)、[Codex](/zh/cli/codex) 或 [Gemini CLI](/zh/cli/gemini-cli)。准备好 [API Key](/zh/guides/api-keys) 与可用余额。

OpenCode 请直接看 [OpenCode + CC Switch 图文教程](/zh/tools/opencode)。以下以 Codex 为例。

桌面工具另见 [Claude Desktop](/zh/desktop/claude-desktop) 和 [DeepSeek Harness](/zh/tools/deepseek-harness) 图文教程。

## 1. 从 CDKAPI 导入

打开[API Key 页面](https://cdkapi.com/keys)，点击密钥卡片上的 **Import CC-Switch**，选择 **Codex**，允许浏览器打开 CC Switch 并确认导入。

![CDKAPI 控制台中的 CC Switch 导入目标选择](/img/guides/cc-switch-import.png)

*选择已安装的客户端。导入链接包含密钥，请勿分享。*

## 2. 找到 CDKAPI 配置

在 CC Switch 左侧选择 **Codex**，找到 **CDKAPI Codex**，点击右侧铅笔按钮。

![CC Switch Codex 页面中的 CDKAPI Codex 卡片](/img/guides/cc-switch-providers.jpg)

*铅笔用于编辑，三角形按钮用于切换。*

## 3. 设置默认模型

核对请求地址为 `https://www.cdkapi.com/v1`，在 **默认模型** 填入当前密钥分组支持的完整模型 ID，见[模型广场](https://cdkapi.com/pricing)。

![CC Switch 编辑页面中的默认模型](/img/guides/cc-switch-model.jpg)

*选择自己分组可用的模型，无需照抄截图中的名称。*

Claude Code 和 Gemini 的导入地址为 `https://www.cdkapi.com`，不带 `/v1`。换线路见[线路说明](/zh/guides/endpoints)。

## 4. 确认协议并保存

展开 **高级选项**，Codex 直连的 **上游格式** 选择 **Responses（原生）**，然后点击 **保存**。

![CC Switch 高级选项中的 Responses 原生格式](/img/guides/cc-switch-protocol.jpg)

*Codex 直连使用 Responses（原生）。*

## 5. 切换并开始使用

返回列表，点击 CDKAPI 卡片右侧的 **切换**，确认显示 **使用中**。退出已有 CLI 会话，重新打开终端并启动客户端：

```bash
codex
```

发送“请只回复连接成功”。收到回复后，到[消费明细](https://cdkapi.com/usage-logs/common)核对本次请求即可。

## 常见问题

| 问题 | 处理 |
| --- | --- |
| 点击导入没反应？ | 先手动打开 CC Switch，再检查浏览器是否拦截了外部应用 |
| 仍在使用旧服务？ | 确认对应客户端中 CDKAPI 显示“使用中”，重启 CLI，并检查手动环境变量是否覆盖配置 |
| 401 / 模型不可用？ | 核对 Key 状态、余额、分组和模型 ID，见[密钥管理](/zh/guides/api-keys) |

无法导入时，可按对应客户端教程手动配置。已有其他服务配置时，先备份以便恢复。
