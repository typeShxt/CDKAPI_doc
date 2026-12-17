---
title: "零基础入门：第一次 AI 对话"
seoTitle: "零基础入门：第一次 AI 对话全流程 | CDKAPI"
summary: "不懂 API、不会命令行也能开始：认识密钥、模型、分组和额度这几个词，注册后用 Cherry Studio 完成第一次对话，并学会检查这次调用花了多少钱。"
keywords: "claude code 注册，ai api 入门，国内使用 claude code，api 入门教程"
icon: message-circle
sort: 1
---

# 零基础入门：完成第一次 AI 对话

这篇教程不写代码、不用命令行：在网页里准备好账户和密钥，用 Cherry Studio 发出第一条消息。

## 先选一条路线

- **想先试试 AI**：继续往下，跟着步骤完成第一次对话。
- **想用 AI 帮忙编程**：先完成一次对话，再读[终端基础](/zh/start/terminal)，然后只选一种编程工具安装。
- **已经用过 API**：可以直接看[快速开始](/zh/start/quick-start)。

## 先认识几个词

| 术语 | 解释 |
| --- | --- |
| 模型 | 实际回答问题的 AI。不同模型的能力、价格和可用状态不同。 |
| API | 软件向 AI 发送请求、接收回答的接口；用 Cherry Studio 时由客户端代劳。 |
| API Key / 密钥 | 工具调用服务时用的凭证，会关联你的使用额度。 |
| 分组 | 模型的调用渠道和计费配置。一个密钥绑定一个分组，可用模型和费用与分组有关。 |
| 账户额度 / 余额 | 账户可用于支付调用费用的额度。 |
| 密钥额度限制 | 这把密钥的用量上限。把上限调大不会给账户充值。 |
| Token | 模型使用的计量单位，不等于固定数量的汉字。输入和输出产生费用。 |
| Base URL / API 地址 | 客户端发送请求的服务地址。 |

::: info
### 先了解费用 {.ignore-header}

通过客户端发起的模型调用会消耗账户额度。发送前查看所选模型和分组的价格。详见[定价说明](/zh/guides/pricing)。
:::

## 第一步 注册并进入控制台

1. 打开 [CDKAPI 注册页](https://cdkapi.com/sign-up)。已有账户就直接[登录](https://cdkapi.com/sign-in)。
2. 选择邮箱或页面提供的第三方账户注册。具体填写方法见[注册与登录](/zh/guides/account)。
3. 登录后打开[控制台](https://cdkapi.com/dashboard/overview)。

![账号注册页面](/img/guides/account-register.png)

## 第二步 确认可用额度

打开[钱包管理](https://cdkapi.com/wallet)，查看账户可用额度。额度不足时，在「添加资金」里选金额档位，核对「待支付金额」和付款方式，点「立即充值」。

![钱包充值页面与充值金额选项](/img/guides/wallet-recharge.png)

## 第三步 创建 Key 并选好模型

1. 打开[密钥管理](https://cdkapi.com/keys)，点击「创建 API 密钥」，选业务范围、填名称、选分组，再点「创建密钥」。分组决定了能用哪些模型，以及按什么价格计费。
2. 创建后复制 Key，不要发给别人或贴进截图。
3. 在[模型广场](https://cdkapi.com/pricing)查看该分组下可用的文字模型和价格。

![创建 API Key 页面](/img/guides/create-api-key.png)

::: tip

不同用途可以使用独立密钥，方便分别设置限额和排查问题。详见[API Key 管理](/zh/guides/api-keys)。
:::

## 第四步 在 Cherry Studio 中连接 CDKAPI

[Cherry Studio](https://www.cherryai.com/) 是图形化的 AI 对话客户端，安装后按下面几步填写即可：

1. 安装 Cherry Studio，打开 **设置 → 模型服务 → 添加服务商**。
2. 提供商名称填 `CDKAPI`，API Key 填上一步复制的 Key；展开 **更多设置**，在 **OpenAI Responses 端点** 填 `https://www.cdkapi.com`，其他端点留空，点击 **添加**。
3. 点击 **同步模型**，搜索并添加第三步选好的模型。

各字段的详细写法、协议选择和排错，见 [Cherry Studio 对话配置](/zh/tools/cherry-studio)。

## 第五步 发送第一条消息

回到对话页，新建对话并选择 **CDKAPI** 下的模型，在输入框输入下面这句话，然后点击发送：

```
hi
```

等待回复完成，先不要连续重复发送。如果出现错误，记下错误提示，再按下方表格排查。

**完成标志**：看到 AI 的正常文字回复。随后打开[使用分析的日志页](https://cdkapi.com/usage-logs/common)，核对刚才调用的模型、时间、用量和费用。日志未立即出现时，稍后刷新查看。

![用量统计页的筛选条件](/img/guides/usage-filters.jpg)

*完成对话后，在使用分析筛选模型和时间核对记录。*

## 遇到问题先检查这里

| 看到的情况 | 下一步怎么做 |
| --- | --- |
| 提示余额不足 | 到钱包检查可用额度。 |
| 提示密钥额度不足 | 到密钥管理检查这把 Key 的剩余额度和限制，同时检查账户余额。 |
| 没有可选模型或匹配的 Key | 检查模型是否可用，以及密钥分组是否匹配；到密钥管理创建或更换适用的 Key。 |
| 客户端提示 401、Invalid API Key | 检查是否还填着示例密钥、是否多了空格，以及密钥是否已失效。 |
| 提示 429 或请求过于频繁 | 先停止连续重试，稍后再试；仍然出现就记下时间、模型和分组，联系客服。 |
| 连接失败或一直没有正常回复 | 记录错误提示，检查网络和服务状态；外部客户端还需按对应教程核对 API 地址与协议。 |

需要帮助时联系客服，或查看[常见问题与支持入口](/zh/faq/general)。提供出错步骤、发生时间、模型、分组和错误文字；截图先遮住完整 API Key、密码、验证码及私人对话内容。

## 接下来学什么

::: cards
- [终端基础](/zh/start/terminal)：用编程工具前先会打开终端、输入命令、看懂文件路径。
- [Claude Code 安装配置](/zh/cli/claude-code)：已有账户和密钥后，按系统选择对应的配置步骤。
- [Codex 安装配置](/zh/cli/codex)：把 CDKAPI 接入 Codex，完成客户端连接验证。
- [Gemini CLI 安装配置](/zh/cli/gemini-cli)：按教程安装、配置密钥并验证首次调用。
:::

费用和地址分别见[定价说明](/zh/guides/pricing)和[线路说明](/zh/guides/endpoints)。

## 详细操作指南

- [注册与登录](/zh/guides/account)
- [充值与额度](/zh/guides/wallet)
- [API Key 管理](/zh/guides/api-keys)
- [模型与分组](/zh/guides/models)
- [用量查询与排错](/zh/guides/usage)
