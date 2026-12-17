---
title: "Antigravity CLI 安装配置"
seoTitle: "Antigravity CLI 安装配置 | CDKAPI"
summary: "安装 agy，在 config.json 配置 CDKAPI Gemini 原生网关与模型，检查模型列表并完成首次对话。"
keywords: "antigravity cli，antigravity 安装，antigravity cli install，antigravity 配置"
icon: brands/antigravity.png
sort: 5
---

# Antigravity CLI 安装配置

## 项目介绍

[Antigravity CLI](https://antigravity.google/docs/getting-started/) 是 Google Antigravity 的终端编程助手，命令名为 `agy`。可在项目目录理解代码、修改文件、运行命令，也支持单次输出和恢复会话。

- **终端交互**：直接在项目目录发起任务，按提示审批文件与命令操作。
- **扩展工作流**：支持 MCP、插件和 Skills。
- **多端共用**：CLI 与 [Antigravity Desktop](/zh/desktop/antigravity-desktop) 共用网关和模型配置。
- **系统支持**：Windows、macOS、Linux；官方安装脚本不依赖 npm。

## 1. 安装 agy

**macOS / Linux**

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

**Windows PowerShell**

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

安装后新开终端，检查版本：

```
agy --version
```

已安装可跳过。找不到命令时，检查 `~/.local/bin`（macOS / Linux）或 `%LOCALAPPDATA%\agy\bin`（Windows）是否在 PATH 中。

## 2. 准备 CDKAPI Key

在[模型广场](https://cdkapi.com/pricing)确认所需 Gemini 模型支持原生协议，再创建对应分组的 [API Key](/zh/guides/api-keys)。不要照搬其他平台的分组名称。

## 3. 配置网关与模型

### 方式一：使用 CC Switch（推荐）

安装或升级到新版 [CC Switch](https://github.com/farion1231/cc-switch/releases)。本教程使用 **4.0.49**；支持写入共享配置的版本为 **4.0.45 及以上**。

#### 添加 CDKAPI

在左侧选择 **Antigravity**，使用 **直连** 模式，点击 **添加供应商**；已有 CDKAPI 时点击卡片上的编辑按钮。

| 配置项 | 填写内容 |
| --- | --- |
| 名称 | `CDKAPI` |
| API 地址 | `https://www.cdkapi.com` |
| API Key | 你的 CDKAPI Key，例如 `sk-user-替换为你的密钥` |
| 协议 | **Gemini 原生（genai）** |

地址填根地址，不加 `/v1` 或 `/v1beta`。

![CC Switch 的 CDKAPI 配置表单：API Key 已隐藏，请求地址为 cdkapi.com，协议为 Gemini 原生](/img/guides/antigravity-ccswitch-form.png)

*填写自己的 Key、CDKAPI 请求地址，并选择 Gemini 原生（genai）。*

#### 获取并选择模型

点击 **获取模型列表**，勾选需要的模型，再点击 **应用**。本例选择 Carbon、Hydrogen、Neon，可将 `gemini-4-carbon` 或其他所需模型设为默认；可用模型以你的 Key 实际获取结果为准。

![CC Switch 实际获取的 Gemini 模型列表，已勾选 Carbon、Hydrogen 和 Neon](/img/guides/antigravity-ccswitch-models.png)

*获取模型后直接勾选，无需手动编写模型列表。*

![CC Switch 模型设置中 Hydrogen 为默认模型，另有 Carbon 和 Neon](/img/guides/antigravity-ccswitch-model-settings.png)

*第一行为默认模型；点击其他模型右侧的向上箭头即可设为默认。图中选择 Hydrogen。*

#### 保存并切换

点击 **保存**，回到供应商列表后切换到 CDKAPI，确认卡片显示 **使用中**。

![CC Switch 的 Antigravity 直连模式下，CDKAPI 显示使用中](/img/guides/antigravity-ccswitch-active.png)

*显示“使用中”后，CLI 和 Desktop 共用的配置已应用。*

CC Switch 会写入 `.gemini/config/config.json`，无需再手动填写下面的 JSON。**CLI 退出旧会话后重新运行 `agy`；Desktop 完全退出后重新打开。** 只升级 CC Switch 不会自动应用旧供应商配置，还需要保存并切换。

### 方式二：手动配置

希望自己管理配置文件时使用此方式；已完成 CC Switch 配置可直接进入下一步。

#### 打开配置文件

Windows：`%USERPROFILE%\.gemini\config\config.json`

macOS / Linux：`~/.gemini/config/config.json`

没有目录时先创建 `.gemini/config`，再新建 `config.json`。已有文件先备份，只合并下面的 `gateway` 和 `models`，保留 `plugins`、`sidecars`、`userSettings` 等其他字段。

#### 填入 CDKAPI 地址与密钥

两处 `sk-user-替换为你的密钥` 都换成**同一个 CDKAPI Key**：

```json
{
  "gateway": {
    "enabled": true,
    "url": "https://www.cdkapi.com",
    "wireProtocol": "genai",
    "apiKey": "sk-user-替换为你的密钥",
    "customHeaders": {
      "x-goog-api-key": "sk-user-替换为你的密钥"
    }
  },
  "models": {
    "defaultModelId": "gemini-4-carbon",
    "list": [
      {
        "modelId": "gemini-4-carbon",
        "maxTokens": 1048576,
        "maxOutputTokens": 32768,
        "supportsImages": true
      }
    ]
  }
}
```

- **地址**：填 `https://www.cdkapi.com` 根地址，不加 `/v1` 或 `/v1beta`。Cloudflare 企业版线路可用 `https://www.cdkapi.com`。
- **协议**：Gemini 原生格式使用 `genai`，`enabled` 保持 `true`。
- **模型**：本例为 `gemini-4-carbon`；更换时同时调整 `defaultModelId` 和 `list` 中的 `modelId`，上下文与输出上限按模型信息填写。

密钥写入本地配置即可，无需环境变量。网关配置不写入 `~/.gemini/antigravity-cli/settings.json`。含真实密钥的文件不要提交到仓库。

## 4. 查看模型并启动

```
agy models
```

列表出现配置中的模型 ID，表示客户端已读取模型配置；这一步不代表上游调用成功。

在自己的练习目录运行：

```
agy
```

输入 `hi`，等待回复。也可进行一次简单调用：

```
agy --print hi
```

实际运行界面（图中使用 Gemini 4 Hydrogen）：

![Antigravity CLI 使用 Gemini 4 Hydrogen，发送 hi 后正常收到回复](/img/guides/antigravity-cli-hi.png)

随后在 CDKAPI [用量查询](/zh/guides/usage)核对请求。想用图形界面继续操作，见 [Desktop 教程](/zh/desktop/antigravity-desktop)。

## 常见问题

| 现象 | 检查项 |
| --- | --- |
| 模型不在列表 | 文件路径、JSON 语法、`models.list`，保存后重启 |
| 401 | 两处 Key 是否相同、完整且启用 |
| 模型不存在 | Key 分组是否支持完整模型 ID |
| 404 | 根地址是否多写 `/v1`，协议是否为 `genai` |
| 换了配置未生效 | 是否保存到 `.gemini/config/config.json`，是否新开客户端进程 |

[官方入门与安装](https://antigravity.google/docs/getting-started/) · [线路说明](/zh/guides/endpoints)
