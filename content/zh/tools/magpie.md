---
title: "Magpie 使用"
seoTitle: "Magpie 使用指南：模型切换与用量 | CDKAPI"
summary: "接入 CDKAPI，使用 Claude Code 与 Codex；图解跨客户端选模型、路由组备用、用量统计和本地脱敏。"
keywords: "magpie，magpie api，模型切换，用量统计"
icon: brands/magpie.png
sort: 0
---

# Magpie 接入 CDKAPI

## Magpie 是什么

Magpie 是开源的本地 AI 网关和模型管理工具。在一个界面添加供应商，再为 Claude Code、Codex、OpenCode 等客户端选择模型。

![Claude Code、Codex 等客户端通过 Magpie 本地网关连接 API Key、订阅和本地模型](/img/guides/magpie-architecture-zh.svg)

[结构图来源：Magpie 官方 README](https://github.com/yetone/magpie/blob/main/README.zh-CN.md) · [MIT 许可](/img/guides/magpie-architecture-LICENSE.txt)

- **统一配置**：集中管理服务商地址、密钥和模型，为已安装的客户端写入接入配置。
- **模型切换**：按客户端选择模型，也可以用配置档保存多套组合。
- **协议转换**：本地网关支持 Messages、Responses、Chat Completions 和 Gemini。
- **平台支持**：macOS、Windows、Linux，提供桌面界面、TUI 和 CLI。

[官网与下载](https://usemagpie.ai/zh/) · [GitHub](https://github.com/yetone/magpie) · [官方使用说明](https://usemagpie.ai/docs/start)

## Magpie 和 CC Switch 怎么选？

**只想把 CDKAPI 接入编程工具，优先选择 [CC Switch](/zh/cli/cc-switch)；需要统一网关、跨客户端使用模型和备用路由，再选择 Magpie。**

| 对比 | CC Switch | Magpie |
| --- | --- | --- |
| 侧重点 | 切换供应商配置，集中管理 MCP、Skills 和提示词 | 集中管理模型来源，通过本地网关转发请求、转换协议和统计用量 |
| 接入 CDKAPI | 直接配置时，客户端连接 CDKAPI | 客户端先连接 Magpie，再由 Magpie 连接 CDKAPI |
| 是否需要保持运行 | 直接配置通常不需要；使用代理时需要 | 使用本地网关时需要保持运行 |

CC Switch 也提供代理功能，两者有部分重叠。同一个客户端建议固定使用其中一个管理配置，避免相互覆盖。

## Magpie 特别在哪里？

| 你想做什么 | Magpie 的用法 |
| --- | --- |
| 在 Claude Code 里使用 GPT | 从同一个模型列表选择，网关负责协议转换 |
| 主线路不可用时尝试备用 | 把多个来源放入路由组，再让客户端选择该组 |
| 看清请求去了哪里 | 查看实际供应商、模型、状态、耗时与缓存用量 |
| 减少请求中的敏感内容 | 按需开启本地脱敏，发送前替换识别出的敏感值 |

下面先完成接入，再按需要开启这些功能。

## 1. 安装并打开 Magpie

在官网下载适合系统的安装包。macOS / Linux 也可以运行官方安装命令：

```bash
curl -fsSL https://usemagpie.ai/install.sh | sh
```

打开 Magpie，并安装准备使用的客户端，例如 [Codex](/zh/cli/codex) 或 [Claude Code](/zh/cli/claude-code)。Magpie 的 **Agent** 页面会识别本机已安装的工具。

## 2. 添加 CDKAPI

准备好 [CDKAPI API Key](/zh/guides/api-keys)，进入 **供应商 → 添加供应商 → 自定义供应商**，添加自定义供应商。

![Magpie 自定义供应商中选择 OpenAI Responses 并填写 CDKAPI 地址](/img/guides/magpie-custom-provider.png)

*选择 OpenAI Responses，Base URL 填写到 /v1，再粘贴自己的 API Key。*

以下以 **Codex + GPT Responses** 为例填写：

| 配置项 | 填写内容 |
| --- | --- |
| 名称 | `CDKAPI` |
| 协议 | **OpenAI Responses** |
| Base URL | `https://www.cdkapi.com/v1` |
| API Key | 自己的 CDKAPI 密钥，例如 `sk-user-替换为你的密钥` |

Responses 地址填写到 `/v1`。需要 Cloudflare 企业版线路时，将域名换成 `cdkapi.com`。详见[线路说明](/zh/guides/endpoints)。

## 3. 获取模型并选择 Responses

填写地址和密钥后，点击 **获取模型**，勾选需要使用的 GPT 模型，再点击 **添加**。

![Magpie 已获取 CDKAPI 的 11 个模型并勾选 gpt-6.2-sol](/img/guides/magpie-fetched-models.png)

*获取后的实际模型列表，勾选要使用的模型后保存。*

本例选择 `gpt-6.2-sol`；实际可用模型以该 Key 获取到的列表为准。前一步已选择 Responses，无需重复修改协议。

如果列表缺少模型，先检查密钥分组和余额，再重新获取列表。

## 4. 为 Codex 切换模型

在 **Agent** 页面找到 **Codex**，选择 CDKAPI 下的目标模型。也可以运行：

```
magpie codex cdkapi/gpt-6.2-sol
```

![Magpie 中 Codex 已接入，模型为 GPT-6.2 Sol](/img/guides/magpie-connected.png)

*Codex 显示已接入。已有会话需要重新打开才能使用新配置。*

保持 Magpie 运行，在项目目录打开新的终端会话：

```bash
codex
```

输入 `hi`，收到回复后，打开 Magpie **用量 → 请求**，点击这次调用查看详情。

![Codex 经 Magpie 调用 CDKAPI gpt-6.2-sol，实际请求状态为 200](/img/guides/magpie-request-success.png)

*实际输入 hi 后收到回复；请求详情显示 CDKAPI、gpt-6.2-sol 和状态 200。*

也可以在 CDKAPI [用量查询](/zh/guides/usage)中核对调用记录。

## 5. 在 Claude Code 中使用

在 **供应商 → 添加供应商 → 自定义供应商** 中新增一项，点击 **获取模型**，勾选需要的 Claude 模型并保存。

| 配置项 | 填写内容 |
| --- | --- |
| 名称 | `CDKAPI-Claude` |
| 协议 | **Anthropic 兼容（Messages）** |
| Base URL | `https://www.cdkapi.com` |
| API Key | 对应 Claude 分组的密钥，例如 `sk-user-替换为你的密钥` |

进入 **Agent → Claude Code**，选择 CDKAPI-Claude 下的模型。显示“已接入”后，新开终端运行 `claude`，输入 `hi`。

![Magpie 中 Claude Code 已接入并选择 Claude Opus 5.5](/img/guides/magpie-claude-connected.png)

*模型切换会写入客户端配置，新开的会话生效。*

![Claude Code 经 CDKAPI-Claude 调用 claude-opus-5-5 成功，状态 200](/img/guides/magpie-claude-request.png)

*实际 hi 测试的调用记录：CDKAPI-Claude、claude-opus-5-5、状态 200。*

## 6. 跨客户端使用模型

**Claude Code 是客户端，Claude 或 GPT 是它调用的模型。** 接入 Magpie 后，在 **Agent → Claude Code → 模型选择** 中，也能看到 CDKAPI 的 GPT 模型；网关负责在客户端协议和上游协议之间转换。

![Claude Code 的模型选择器中显示 CDKAPI 的 GPT-6.2 Sol](/img/guides/magpie-cross-models.png)

*图中当前仍是 Opus 5.5，列表展示可切换的 GPT。出现于列表不代表已经切换。*

选择时同时核对**模型名与供应商**。客户端的专有工具是否可用，仍取决于所选模型与协议支持。

### API 与订阅集中管理

**供应商** 页面既可添加 CDKAPI 这样的 API 服务，也可接入 Magpie 支持的订阅账号。模型会进入统一列表，按所选来源的额度和计费方式使用；接入 Magpie 不会增加套餐额度。

### 本地地址和密钥怎么填？

通过 **Agent** 接入时，Magpie 自动写入配置，无需手动替换。接入其他 OpenAI 兼容客户端时，本机模式可参考：

| 项目 | 示例 |
| --- | --- |
| Base URL | `http://127.0.0.1:3425/v1` |
| API Key | `magpie`（本机模式的网关凭据） |
| 模型 | `cdkapi/gpt-6.2-sol` |
| 上游 CDKAPI Key | 保存在 Magpie 的供应商中，不填进上面的本机 Key 栏 |

Codex 自动接入可能使用专用路径，保留 Magpie 写入的地址。跨设备访问时需另配共享与网关密钥，以 **网关 → 连接** 的提示为准。

## 7. 路由组：主线路不可用时尝试备用

**添加多个供应商后，还要让客户端选中路由组。** 一个组可以包含多家供应商的同一模型，也可以包含不同模型。

![Magpie 中的自定义路由组与自动发现的 GPT-6.2 Sol 路由组](/img/guides/magpie-routing-groups.png)

*自定义组使用 group/…；自动发现的同名模型组使用 auto/…。图中组名是用户命名，不代表可用性保证。*

1. 先添加主、备用供应商，分别确认模型可用。
2. 进入 **路由 → 路由组 → 新建组**，填写名称并添加模型。
3. 将策略设为 **按顺序**，把主用模型排在前面。
4. 回到 **Agent**，为客户端选择这个路由组，再新开会话。

例如：`CDKAPI 的 Claude → 备用供应商的 Claude`。遇到可重试的故障时尝试下一成员；若备用是另一种模型，回答能力和价格也会变化。

### 自动成组与等待设置

![路由设置中的自动创建路由组、限流、首字等待与成员全忙选项](/img/guides/magpie-routing-options.png)

*自动成组、首字等待和重试等待可分别设置；截图展示当前界面，并非统一推荐值。*

- **自动创建路由组**：启用后，多个供应商提供的同名模型会形成 `auto/…` 组。
- **迟迟不出字**：可设置首字等待时间。选择“一直等”时，不会仅因为迟迟未出字就主动超时切换。
- **成员全都忙**：控制暂时性故障后的额外等待；全部来源不可用时仍可能失败。

查看 **用量 → 请求 → 详情 → 查看路由**，确认实际由哪家供应商响应。详细行为见 [官方路由说明](https://github.com/yetone/magpie/blob/main/docs/reference.md#routing-groups)。

## 8. 用量与请求排查

进入 **用量 → 请求**，按模型或供应商筛选，查看 Token、缓存命中率、首字耗时和估算费用；点击请求查看实际模型及状态，也可以导出 CSV。

![Magpie 用量卡片显示 Claude 测试的 Token、请求数、费用和缓存命中率](/img/guides/magpie-usage-cards.png)

*本次 Claude 测试的统计。Magpie 按模型价格估算费用，实际扣费以 CDKAPI 用量记录为准。*

排查时先看**供应商、实际模型、状态码**：选了路由组却走错来源，检查组成员；出现 401 检查供应商密钥；没有经过 Magpie 的请求则先检查客户端接入状态。

## 9. 本地脱敏

进入 **脱敏**，点击 **打开脱敏**，或前往 **设置 → 隐私** 调整。启用后，识别出的密钥、密码和令牌在发出请求前替换为占位符；个人信息脱敏需要单独开启。

![Magpie 脱敏页面显示当前未开启，并提供打开脱敏入口](/img/guides/magpie-masking.png)

*此截图中尚未开启脱敏。开启后可在这里查看处理记录。*

## 已经用过 CC Switch？

在 **供应商 → 添加供应商 → 导入** 中查看已有配置，确认需要的条目后再导入，无需重新抄写全部地址和密钥。导入后，仍需在 **Agent** 中选择模型；不要同时用两个工具反复改写同一客户端配置。

## 常见问题

| 现象 | 检查方法 |
| --- | --- |
| Agent 中没有客户端 | 先安装客户端，再重新打开 Magpie |
| 获取模型失败或 401 | 检查 API Key 是否完整、启用，地址是否正确 |
| 模型不可用或额度不足 | 核对 CDKAPI 密钥绑定的分组、模型权限和限额 |
| 本地网关连接失败 | 保持 Magpie 运行，检查本地网关状态 |
| 切换后仍使用旧配置 | 新开客户端会话，并检查其他配置管理工具是否再次改写了配置 |

更多命令见 [Magpie 官方参考](https://github.com/yetone/magpie/blob/main/docs/reference.md)。
