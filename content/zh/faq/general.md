---
title: "通用问题"
seoTitle: "CDKAPI 常见问题：密钥、充值与报错 | CDKAPI"
summary: "按主题查阅 CDKAPI 常见问题：API Key 与分组、充值与按量计费、API 调用报错、Claude Code 与 Codex 等客户端配置，以及技术支持入口。"
keywords: "cdkapi 常见问题，api key，中转站 常见问题，claude code 报错"
icon: circle-help
sort: 0
---

# 常见问题

这里汇总了使用 CDKAPI 平台时的常见问题和解决方案。

如需咨询或获取帮助，请查看[售前与售后支持](#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)，选择对应的群入口。

::: info
### Base URL 与线路 {.ignore-header}

本文统一使用 API 地址 `https://www.cdkapi.com`。Codex 的 Base URL 需要在所选端点后加 `/v1`；Claude Code、Gemini CLI 使用根地址。Cherry Studio 等自动补全路径的客户端请按对应教程填写。详见[API 线路与 Base URL 配置](/zh/guides/endpoints)。
:::

---

## API Key 相关

::: details API Key 丢失了怎么办？
登录[密钥管理](https://cdkapi.com/keys)，在对应卡片使用复制按钮。如果怀疑密钥已经泄露，立即停用旧密钥，创建新密钥并更新客户端，检查异常用量；迁移完成后再删除旧密钥。详见[密钥管理指南](/zh/guides/api-keys)。
:::

::: details 如何设置密钥权限和限额？
创建密钥时设置名称、额度上限并选择一个分组。分组决定可用模型、协议及适用限制；需要修改时在密钥卡片编辑。额度上限不是账户充值，也不是单次请求预算。详见[密钥管理](/zh/guides/api-keys)和[模型与分组](/zh/guides/models)。
:::

::: details 一个账号可以创建多少个密钥？
CDKAPI 支持创建多个 API Key，建议为不同的项目或环境（开发、测试、生产）创建独立的密钥，便于管理和安全控制。
:::

---

## 充值与计费

::: details 如何充值或购买额度？
打开[钱包](https://cdkapi.com/wallet)，按页面选择充值金额，在支付页面核对付款方式和金额。到账后检查余额与交易记录，详见[充值与额度](/zh/guides/wallet)。
:::

::: details CDKAPI 提供订阅套餐吗？
CDKAPI 按量计费，不提供月度订阅。您可以按需充值余额，调用前查看[当前定价](https://cdkapi.com/pricing)。
:::

::: details 如何查看消费记录？
进入[消费明细](https://cdkapi.com/usage-logs/common)查看请求日志和扣费；充值交易记录在钱包内查看。详见[用量查询与排错](/zh/guides/usage)。
:::

::: details 邀请奖励如何使用？
在控制台获取并分享邀请链接。奖励资格、比例与结算方式取决于适用计划和订单，请查看当前活动规则和奖励记录。
:::

---

## API 调用相关

::: details API 调用失败怎么办？
请按以下步骤排查：

1. **检查 API Token 是否正确**

   - 确认 Token 已正确复制，没有多余空格
   - 确认密钥处于启用状态，未被删除且有可用额度

2. **检查 Base URL 是否正确**

   - 确认使用所选线路的端点，具体地址见[线路说明](/zh/guides/endpoints)
   - Claude Code、Gemini CLI 使用根地址；Codex 需要带 `/v1`；其他客户端按对应教程核对最终请求路径

3. **检查账户余额**

   - 确认账户有足够的余额
   - 进入控制台查看余额情况

4. **检查速率限制**

   - 查看错误信息，确认是否超出速率限制
   - 适当降低请求频率或联系客服提升限额
:::

::: details 如何接入现有 API 客户端？
使用所选客户端和模型对应的协议、Base URL 及 CDKAPI API Key。兼容性取决于具体端点与支持功能，请按相应教程配置，不应假定所有上游 API 功能均被支持。
:::

::: details 支持哪些模型？
请在公开[模型目录](https://cdkapi.com/models)查看已启用的模型标识，在[定价页](https://cdkapi.com/pricing)查看基础单价。调用前还需在模型广场核对分组权限与区域可用性。
:::

::: details 如何查看 API 调用日志？
进入[消费明细](https://cdkapi.com/usage-logs/common)的日志区域，按时间、密钥或模型筛选，可以核对：

- 请求时间
- 使用的模型
- Token 消耗量
- 响应状态
- 错误信息（如有）
:::

---

## CLI 工具配置

::: details CLI 工具配置失败怎么办？
请查看对应工具的配置教程，按照步骤进行配置。支持的工具包括：Claude Code、Codex、Gemini CLI。

常见配置问题：

1. **API Token 未正确设置**：检查配置文件或环境变量
2. **Base URL 错误**：确认使用所选线路；Claude Code、Gemini CLI 使用根地址，Codex 需要带 `/v1`
3. **配置文件路径错误**：检查配置文件是否在正确的位置
4. **权限问题**：确保配置文件有正确的读写权限
:::

:::: details 如何在多台设备上使用？
每台设备都需要单独配置 CLI 工具：

1. 在 CDKAPI 控制台创建 API Token
2. 在新设备上按照对应的配置教程设置
3. 可以使用同一个 Token，也可以为不同设备创建独立的 Token

::: info
建议为不同设备创建独立的 Token，便于管理和安全控制。
:::
::::

---

## 技术支持

### 售前与售后支持 {#售前与售后支持}

- [售前 TG 群](https://t.me/+2NwwNIbNKUE2NjY5)：咨询接入方式、模型和价格。
- [售后 TG 群入口](https://t.me/cdkapiwatchdogbot)：先在机器人中验证订单号，再按提示加入售后群。
- [售后 QQ 群](https://qm.qq.com/q/LtqENEojCu)：获取售后与技术支持。

::: details 页面加载慢怎么办？
尝试以下方法：

- 使用手机访问

- PC 端强制刷新：

  - **Windows**: `Ctrl + F5` 或 `Ctrl + Shift + R`
  - **Mac**: `Cmd + Shift + R`

- 移动端：长按刷新按钮选择"强制刷新"

- 清除浏览器缓存后重新访问
:::

::: details 如何联系客服？
购买前的咨询可加入售前 TG 群；账户、订单或调用问题可通过售后 TG 群入口或售后 QQ 群获取支持，链接见[售前与售后支持](#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)。
:::

::: details 在哪里可以查看平台更新？
查看 CDKAPI 官网发布的公告与对应工具的配置文档；计费规则请单独查看[定价说明](/zh/guides/pricing)。
:::

---

## 其他问题

::: details 找不到我需要的答案？
如果以上内容没有解决您的问题，请通过[售前与售后支持](#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)中的对应入口获取帮助，或查看其他文档获取更多信息。
:::

## 详细操作指南

- [注册与登录](/zh/guides/account)
- [充值与额度](/zh/guides/wallet)
- [API Key 管理](/zh/guides/api-keys)
- [模型与分组](/zh/guides/models)
- [用量查询与排错](/zh/guides/usage)
