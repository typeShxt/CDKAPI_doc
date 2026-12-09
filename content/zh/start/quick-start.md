---
title: "快速开始"
summary: "适合有接入经验的用户：完成 CDKAPI 注册与额度确认，创建绑定分组的 API Key，再把 Claude Code、Codex、Gemini CLI 指向 CDKAPI 并验证首次调用。"
icon: zap
sort: 2
---

# CDKAPI 快速开始

这份清单适合已经了解 API 的用户，目标是用最短路径拿到一把可用密钥并把客户端接上。

::: tip
##### 第一次接触 AI 工具？

从[零基础入门](/zh/start/beginner)开始：先看懂 API、密钥和额度，再在网页里完成第一次对话，不需要安装任何软件。准备安装命令行工具时，可以先读[终端基础](/zh/start/terminal)。
:::

## 配置流程

#### 1. 注册账号

打开[注册页面](https://YOUR_DOMAIN/auth/register)，选择邮箱或页面支持的第三方账户，按提示完成验证、邀请码与协议确认。已有账户可直接[登录](https://YOUR_DOMAIN/auth/login)。

**完成标志**：进入控制台并能打开钱包管理。详细步骤和找回密码见[注册与登录](/zh/guides/account)。

#### 2. 确认账户额度

打开[钱包管理](https://YOUR_DOMAIN/dashboard/subscription)检查可用额度，不足时在钱包页面点击「充值」，核对结算信息后再支付。

调用消耗的是账户额度；密钥限额只是单把密钥的用量上限，调大限额不会增加余额。充值方式、到账与兑换码见[充值与额度](/zh/guides/wallet)。

#### 3. 创建 API Key

打开[密钥管理](https://YOUR_DOMAIN/dashboard/keys)，点击「创建密钥」，填写名称、设置额度限制，并选择支持目标模型与客户端协议的分组。当前表单默认勾选「无限制」，需要限制这把密钥的用量时取消勾选并填写上限。

一个密钥绑定一个分组，分组决定可用模型和计费倍率。不确定要用的模型属于哪个分组时，先查[模型与分组](/zh/guides/models)或[模型广场](https://YOUR_DOMAIN/dashboard/model-plaza)。

**完成标志**：创建后密钥出现在列表中，可以复制到客户端。完整步骤和更换密钥的方法见[API Key 管理](/zh/guides/api-keys)。

![](/img/guides/create-api-key.jpg)

*创建密钥时检查名称、限额和模型分组。*

#### 4. 配置客户端

选择下面的一种，按对应教程安装并填入 Base URL 和刚创建的密钥；不必全部安装。各协议对应的接入地址见[线路说明](/zh/guides/endpoints)。

- [Claude Code](/zh/cli/claude-code)：Anthropic 官方命令行工具
- [Codex](/zh/cli/codex)：OpenAI 官方命令行工具
- [Gemini CLI](/zh/cli/gemini-cli)：Google 官方命令行工具

更多客户端和图像模型的接入方式，见左侧导航的「官方客户端」「客户端集成」分类。

## 确认首次调用成功

配置完成后先发一个简短问题。收到正常回复后，打开[使用分析的日志页](https://YOUR_DOMAIN/dashboard/analytics?tab=logs)，核对调用时间、模型、用量和费用。

没有正常回复时，按[用量查询与排错](/zh/guides/usage)检查余额、密钥和分组是否匹配，再查看客户端对应的[常见问题](/zh/faq/general)。

## 遇到问题？

查看 [常见问题](/zh/faq/general)，或通过以下入口获取支持：

- [售前 TG 群](https://t.me/+2NwwNIbNKUE2NjY5)：咨询接入方式、模型和价格。
- [售后 TG 群入口](https://t.me/cdkapiwatchdogbot)：先在机器人中验证订单号，再按提示加入售后群。
- [售后 QQ 群](https://qm.qq.com/q/LtqENEojCu)：获取售后与技术支持。

## 接下来读什么

- [线路说明](/zh/guides/endpoints)
- [模型与分组](/zh/guides/models)
- [定价说明](/zh/guides/pricing)
- [用量查询与排错](/zh/guides/usage)
