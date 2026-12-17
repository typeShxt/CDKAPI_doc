---
title: "总览"
seoTitle: "CDKAPI 使用说明：控制台与使用流程 | CDKAPI"
summary: "CDKAPI 控制台的完整使用说明：注册登录、充值与额度、API Key 与分组、模型与线路选择，以及用量查询、退款咨询与客服支持。"
keywords: "cdkapi 使用说明，cdkapi 教程，控制台，网站使用说明"
icon: book-open
sort: 0
---

# 网站使用说明

控制台的功能说明，按新账户从注册到调用、查账的顺序排。

## 先把账户跑通

::: cards
- [注册与登录](/zh/guides/account)：邮箱或第三方账户注册、登录与密码找回，处理验证码和授权问题。
- [充值与额度](/zh/guides/wallet)：查看余额、充值与兑换记录，区分账户额度和密钥限额，处理未到账问题。
- [定价说明](/zh/guides/pricing)：按量单价、计费单位与分组倍率，算清一次调用扣多少钱。
- [API Key 管理](/zh/guides/api-keys)：创建和复制密钥，设置分组与额度，管理启停并在泄露后更换凭证。
:::

## 选模型、配线路

::: cards
- [模型与分组](/zh/guides/models)：在模型广场选模型和分组，核对协议、使用限制、价格单位与运行状态。
- [线路说明](/zh/guides/endpoints)：三种协议的 Base URL 分别填什么，以及地址填错时的典型报错。
:::

## 查账、对账与售后

::: cards
- [用量查询与排错](/zh/guides/usage)：查询调用日志和实际费用，按余额、密钥、协议与服务状态排查失败请求。
- [退款咨询](/zh/guides/invoices-refunds)：查询订单与未到账，以及退款的受理范围和到账时间。
- [邀请与返佣](/zh/guides/invitations)：邀请链接、返佣比例与提现规则，以及不能和优惠码叠加的限制。
- [联系客服与服务状态](/zh/guides/support)：先看服务状态页，以及联系客服前该准备哪些信息。
:::

## 第三方客户端接入

- [Magpie](/zh/tools/magpie)：统一管理供应商，为编程工具切换模型
- [Cherry Studio](/zh/tools/cherry-studio)：图形界面客户端，支持对话和画图
- [OpenCode CLI](/zh/tools/opencode)：开源终端编码工具
- [DeepSeek Harness · Codex](/zh/tools/deepseek-harness)：通过 Responses 接入 Codex 模型
- [OpenClaw](/zh/tools/openclaw)：可读写文件、运行命令的常驻 Agent
- [DeepSeek · Claude Code](/zh/cli/deepseek-claude-code)：通过 Messages 接口，在 Claude Code 中使用 DeepSeek
- [Kimi · Kimi Code](/zh/cli/kimi-code)：在 Kimi Code 中使用 CDKAPI 的 Kimi 模型
- [GLM · Claude Code](/zh/cli/glm-claude-code)：通过 Messages 接口，在 Claude Code 中使用 GLM

命令行工具、官方桌面客户端、绘图模型和结构化决策，见[平台介绍](/zh/start/introduction)的「支持的工具」或左侧导航。

## 遇到问题？

先查[常见问题](/zh/faq/general)，按客户端分类的报错对照表都在那里；还解决不了就[联系客服](/zh/guides/support)。
