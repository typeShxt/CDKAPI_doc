---
title: "Antigravity Desktop 桌面配置"
seoTitle: "Antigravity Desktop 配置 | CDKAPI"
summary: "安装 Antigravity 桌面客户端，配置 CDKAPI Gemini 网关，选择模型并发送第一条消息，配有真实操作截图。"
keywords: "antigravity desktop，antigravity 桌面版，antigravity 配置，antigravity 安装"
icon: brands/antigravity.png
sort: 1
---

# Antigravity Desktop 桌面配置

## 项目介绍

Antigravity Desktop 是 Google Antigravity 的桌面客户端，通过图形界面管理项目、对话和编程任务。

- **项目与对话**：在侧栏组织项目和会话，查看回复与执行过程。
- **模型选择**：从输入框下方切换模型，无需记住启动参数。
- **扩展与控制**：提供 Customizations、自动化及操作权限入口。
- **系统支持**：macOS、Windows、Linux。本页使用桌面客户端；终端版见 [Antigravity CLI](/zh/cli/antigravity)。

## 1. 下载并打开

前往 [Antigravity 官方下载页](https://antigravity.google/download/)，选择对应系统安装包。macOS 将应用拖到“应用程序”，Windows 按安装向导完成，Linux 按下载页说明运行。

首次启动按客户端提示完成初始化。准备好支持 Gemini 原生协议的 [CDKAPI API Key](/zh/guides/api-keys)。

## 2. 写入 CDKAPI 配置

**Desktop 与 `agy` 读取同一份文件。** 已按 CLI 教程配置过可直接跳到第 3 步。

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

## 3. 重启并选择模型

保存后完全退出并重新打开 Antigravity。点击 **New Conversation**，再点击输入框下方的模型名称，选择配置中的模型。

![Antigravity Desktop 模型菜单中显示 Gemini 4 Carbon、Hydrogen 和 Neon](/img/guides/antigravity-model-menu.png)

*本机模型列表已加载；本例选择 Gemini 4 Carbon。只添加一个模型时，列表会更短。*

## 4. 发送第一条消息

在输入框发送 `hi`，等待完整回复。

![Antigravity Desktop 发送 hi 后收到正常回复](/img/guides/antigravity-desktop-hi.png)

*使用 CDKAPI 网关后的实际对话，已裁去左侧会话目录。*

收到回复后，在 CDKAPI [用量查询](/zh/guides/usage)确认请求时间、模型和状态，再开始处理项目文件。

## 常见问题

| 现象 | 检查项 |
| --- | --- |
| 没看到配置的模型 | 完全退出后重开；核对共享文件中的 `models.list` |
| CC Switch 配了但桌面端没变 | 升级到 4.0.45 及以上，保存并切换到 CDKAPI，再完全退出并重开 Desktop |
| 401 或模型不存在 | Key 是否启用、是否属于支持该模型的分组，两处 Key 是否一致 |
| CLI 能用而 Desktop 不能用 | 两端是否以同一系统用户运行，桌面端是否仍是旧进程 |

[官方使用指南](https://antigravity.google/docs/getting-started/) · [Antigravity CLI](/zh/cli/antigravity)
