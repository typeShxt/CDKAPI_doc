---
title: "总览"
summary: "CDKAPI 控制台的完整使用说明：注册登录、充值与额度、API Key 与分组、模型与线路选择、Playground 试跑，以及用量查询、开票与工单支持。"
icon: book-open
sort: 0
---

# 网站使用说明

CDKAPI 控制台的全部功能说明。按下面的顺序看，就是一个新账户从注册到正常调用、再到查账和开票的完整流程。

## 先把账户跑通

::: cards
- [注册与登录](/zh/guides/account)：完成邮箱或第三方账户注册、登录与密码找回，处理验证码和授权问题。
- [充值与额度](/zh/guides/wallet)：查看余额、充值与兑换记录，区分账户额度和密钥限额，处理未到账问题。
- [定价说明](/zh/guides/pricing)：按量单价、计费单位与分组倍率，算清一次调用到底扣多少钱。
- [API Key 管理](/zh/guides/api-keys)：创建和复制密钥，设置分组与额度，管理启停并在泄露后更换凭证。
:::

## 选模型、配线路

::: cards
- [模型与分组](/zh/guides/models)：在模型广场选择模型和分组，核对协议、使用限制、价格单位与运行状态。
- [线路说明](/zh/guides/endpoints)：三种协议的 Base URL 分别填什么，以及地址填错时的典型报错。
- [Playground 使用指南](/zh/guides/playground)：不装任何客户端，直接在网页里试模型、试分组、试密钥。
:::

## 查账、对账与售后

::: cards
- [用量查询与排错](/zh/guides/usage)：查询调用日志和实际费用，按余额、密钥、协议与服务状态排查失败请求。
- [开票与退款咨询](/zh/guides/invoices-refunds)：申请发票、了解服务费，以及退款的受理范围和到账时间。
- [邀请与返佣](/zh/guides/invitations)：邀请链接、返佣比例与提现规则，以及不能和优惠码叠加的限制。
- [工单与服务状态](/zh/guides/support)：提交工单前先看服务状态页，以及一张有效工单该写哪些信息。
:::

## 第三方工具接入

想把 CDKAPI 接到现成的客户端上，直接看对应的配置文档：

- [Magpie](/zh/tools/magpie)：统一管理供应商，为编程工具切换模型
- [Cherry Studio](/zh/tools/cherry-studio)：图形界面客户端，支持对话和画图
- [OpenCode CLI](/zh/tools/opencode)：开源终端编码工具
- [DeepSeek Harness · Codex](/zh/tools/deepseek-harness)：通过 Responses 接入 Codex 模型
- [OpenClaw](/zh/tools/openclaw)：可读写文件、运行命令的常驻 Agent

命令行工具、官方桌面客户端、绘图模型和结构化决策的接入文档，见[平台介绍](/zh/start/introduction)里的「支持的工具」或左侧导航对应分类。

## 遇到问题？

先查 [常见问题](/zh/faq/general)，里面按客户端分类整理了报错对照表；仍然没有头绪时再提 [工单](/zh/guides/support)。

- [DeepSeek · Claude Code](/zh/cli/deepseek-claude-code)：通过 Messages 接口，在 Claude Code 中使用 DeepSeek。
- [Kimi · Kimi Code](/zh/cli/kimi-code)：在 Kimi Code 中使用 CDKAPI 的 Kimi 模型。
- [GLM · Claude Code](/zh/cli/glm-claude-code)：通过 Messages 接口，在 Claude Code 中使用 GLM。
