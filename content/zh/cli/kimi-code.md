---
title: "Kimi · Kimi Code 配置"
seoTitle: "Kimi Code 配置：接入中转站 | CDKAPI"
summary: "通过 CDKAPI 中转 Kimi 等国产模型：用 CC Switch 或配置文件把 Kimi 接入 Kimi Code，选择 Messages 协议并开始编程。"
keywords: "kimi code，kimi code 配置，kimi code 安装，国模中转站"
icon: brands/kimi-color.svg
sort: 6
---

# 在 Kimi Code 中使用 Kimi

## 项目介绍

**项目定位**：Kimi Code 是月之暗面的 AI 编程助手，可在终端中阅读项目、修改代码和执行命令。

**核心特色**：项目文件与工具协作、交互式终端会话、自定义模型提供商。

**平台支持**：macOS、Linux、Windows。

## 1. 安装 Kimi Code

已安装的用户可先运行 `kimi --version`；能显示版本号就可以跳到下一步。

### macOS / Linux

打开终端，粘贴下面的官方安装命令并回车：

```bash
curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash
```

### Windows

先安装 [Git for Windows](https://gitforwindows.org/)，保留默认安装路径。Kimi Code 需要其中的 Git Bash 来执行命令。

打开 **PowerShell**，运行：

```powershell
irm https://code.kimi.com/kimi-code/install.ps1 | iex
```

### 确认安装成功

安装完成后重新打开终端或 PowerShell，运行：

```
kimi --version
```

看到版本号即表示安装成功。如果提示找不到 `kimi`，先重新打开终端；仍无法识别时，检查安装输出中的 PATH 提示。安装方式参考 [Kimi 官方教程](https://platform.kimi.com/docs/guide/kimi-code-cli)。

接下来配置 CDKAPI 的模型与密钥，再启动 Kimi Code。

## 2. 准备模型与密钥

创建 [CDKAPI API Key](/zh/guides/api-keys)，在[模型广场](https://cdkapi.com/pricing)搜索 `kimi-k3.1-pro`。当前示例分组支持 **Messages**，因此下面使用 **Anthropic Messages** 接口。分组支持的接口以卡片上的分组信息为准。

## 3. 配置模型（二选一）

### 方式一：使用 CC Switch（推荐）

打开 **CC Switch → Kimi Code → 添加供应商**，搜索并选择 **CDKAPI**。填写自己的 Key，并核对：

| 设置 | 填写内容 |
| --- | --- |
| API 地址 | `https://www.cdkapi.com` |
| 接口格式 | **Anthropic Messages** |
| 模型 ID | `kimi-k3.1-pro` |

![CC Switch 的 Kimi Code 配置：CDKAPI 地址与 Anthropic Messages 协议](/img/guides/kimi-ccs-endpoint.jpg)

*地址不加 /v1；将预设协议改为 Anthropic Messages。*

移除不使用的预设模型，点击 **获取模型列表**，勾选 Kimi 模型。若未列出，再用 **手动添加**填写模型广场中的完整 ID。保存供应商后将它设为当前使用的配置。

![Kimi Code 的模型列表、获取模型入口和 TOML 配置预览](/img/guides/kimi-ccs-config.jpg)

*截图使用示例密钥；实际配置请填写自己的 Key。模型的 provider 与提供商名称需对应。*

### 方式二：手动创建配置文件

打开或创建 `~/.kimi-code/config.toml`；Windows 对应 `%USERPROFILE%\.kimi-code\config.toml`。已有配置先备份，再合并下面的提供商与模型设置，将示例 Key 换成自己的。

```toml
default_model = "cdkapi/kimi-k3.1-pro"

[providers.cdkapi]
type = "anthropic"
base_url = "https://www.cdkapi.com"
api_key = "sk-user-example"

[models."cdkapi/kimi-k3.1-pro"]
provider = "cdkapi"
model = "kimi-k3.1-pro"
max_context_size = 1048576
capabilities = ["tool_use"]
```

`default_model` 对应下方模型条目的名称，`model` 才是发送给 CDKAPI 的模型 ID。这里的 `type = "anthropic"` 表示接口协议，不代表调用 Claude 模型。配置字段见 [Kimi 官方说明](https://www.kimi.com/code/docs/kimi-code-cli/configuration/config-files.html)。

## 4. 启动并对话

在终端进入自己的项目目录，输入：

```
kimi
```

使用 `/model` 确认选中 CDKAPI 的 Kimi 模型，输入 `hi`。收到回复后，可在 [CDKAPI 消费明细](https://cdkapi.com/usage-logs/common)核对模型与请求记录。

![Kimi Code 终端显示 kimi-k3 模型，发送 hi 后收到正常回复](/img/guides/kimi-code-chat.png)

*确认模型为 kimi-k3，发送 hi 后收到回复，即可开始使用。*

## 遇到问题

| 情况 | 检查方法 |
| --- | --- |
| 404 或接口不匹配 | 当前示例使用 Anthropic Messages，地址不加 /v1 |
| 模型未出现 | 检查是否保存模型、provider 名称是否一致；运行 `kimi doctor` 检查配置 |
| 401 或无模型权限 | 检查 Key、额度及分组权限 |

CDKAPI Key 填在自定义提供商中，无需拿它登录 Kimi 官方账号。不同提供商的扩展能力可能不同，详见 [Kimi 提供商说明](https://www.kimi.com/code/docs/kimi-code-cli/configuration/providers.html)。
