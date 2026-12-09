---
title: "用量查询与排错"
summary: "在用量记录里定位某一次调用的 token 与实际费用，用接口查询余额与密钥额度，按余额、密钥、分组、协议与服务状态的顺序排查失败请求。"
icon: chart-no-axes-combined
sort: 8
---

# 用量查询与排错

准备好调用的大致时间、使用的模型和密钥名称。收到客户端回复后，或遇到错误时，都可以打开[使用分析的日志页](https://YOUR_DOMAIN/dashboard/analytics?tab=logs)核对。

## 找到一次调用

1. 在使用分析选择覆盖调用时间的日期范围，打开日志页签。
2. 在 API Key 筛选中选择对应密钥；不确定时先选全部密钥。
3. 调整每页条数并翻页，查找目标时间与模型的记录。密钥卡片上的查看日志入口也可帮助定位。
4. 核对模型、时间、状态、token 用量和费用，查看页面提供的费用与用量明细。

![使用分析的日期、日志页签、密钥筛选和表头](/img/guides/usage-filters.jpg)

*图 1：右上角选日期，日志页签中选密钥和每页条数；真实调用记录已裁去。*

**完成标志**：找到对应调用记录并核对模型和费用。查不到记录时先扩大日期范围、取消密钥筛选并刷新；不要直接认定请求免费或未发出。

### 调整日期并看懂表格

点击右上角的日期按钮，分别选择「开始日期」和「结束日期」，让范围覆盖请求发生时间。查不到时先扩大范围，再确认密钥筛选。

![开始日期与结束日期选择面板](/img/guides/usage-dates.png)

*图 2：起止日期分别选择；截图日期仅作演示，请使用实际调用日期。*

| 列名 | 用来核对什么 |
| --- | --- |
| 时间、密钥 / 分组、模型 | 是否是目标请求，以及实际使用的密钥和分组。 |
| 输入 / 输出、缓存 | 本次 token 用量；缓存写入与读取分开显示。 |
| 耗时 / 速度 | 请求耗时、首 token 等待时间和输出速度（页面有数据时）。 |
| 消耗 | 本次实际扣费；点击金额可展开消耗计算，核对单价、用量及倍率。 |

非成功状态可能在模型信息旁显示状态码。状态码需结合客户端返回的错误文字判断。

## 通过接口查询余额与额度

使用现有 API Key 发送 `GET` 请求，将示例 `sk-user-example` 替换为自己的完整密钥。`Authorization` 可以直接填写 Key，也支持 `Bearer sk-user-example`。

```bash
curl "https://YOUR_DOMAIN/api/v1/user/subscription-info" \
  -H "Authorization: sk-user-example" \
  -H "Accept: application/json"
```

| 返回字段 | 含义 |
| --- | --- |
| `normal_balance.amount_dollar` | 账户普通余额，单位 USD |
| `api_key_quota.quota_used_dollar` | 当前密钥已用额度，单位 USD |
| `api_key_quota.remaining_dollar` | 当前密钥剩余额度，单位 USD；不限额密钥不能仅据此判断可用性 |
| `subscription_window.five_hour` / `weekly` | 5 小时 / 周订阅窗口的 `used`、`limit`、`remaining`；除以 `1000000` 转为 USD |
| `reset_at` | 对应窗口重置时间，Unix 秒级时间戳；可能为 `null` |

接口返回的是余额和额度快照，逐条请求的模型、Token 和费用仍在上方的使用日志中查询。普通余额不等于密钥剩余额度；`quota_limit_units` 为 `-1` 表示密钥不限额。

### 用于客户端的余额查询脚本

支持 `request` / `extractor` 格式的客户端可使用下面的脚本。将示例 Key 替换为自己的 Key；`extra` 显示订阅窗口的“已用 / 上限”，没有订阅额度时显示提示。

```
({
  request: {
    url: "https://YOUR_DOMAIN/api/v1/user/subscription-info",
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: "sk-user-example",
      "Content-Type": "application/json",
    },
  },
  extractor: function (response) {
    const windows = response.subscription_window;
    const fiveHour = windows.five_hour;
    const weekly = windows.weekly;
    const usd = (units) => (units / 1000000).toFixed(2);

    return {
      remaining: response.normal_balance.amount_dollar,
      unit: "USD",
      extra: fiveHour.limit > 0 || weekly.limit > 0
        ? `订阅[5h $${usd(fiveHour.used)}/$${usd(fiveHour.limit)} | week $${usd(weekly.used)}/$${usd(weekly.limit)}]`
        : "无有效订阅额度",
    };
  },
});
```

`remaining` 显示普通余额，不把订阅额度混加进去。返回 `401` 时检查密钥是否完整；返回 `403` 时检查密钥及账户状态。

## 费用为什么与预期不同

输入、输出、缓存、模型计费方式和分组规则都可能影响费用。长对话会带上历史上下文；只看这次输入的字数无法准确估算 token 数。具体规则见[定价说明](/zh/guides/pricing)。

区分一次请求日志、所选日期范围的合计和账户余额；它们的统计范围不同。排查重复消耗时，检查客户端是否重试或同时发送了多个请求。

## 按这个顺序排查

| 现象 | 先检查 | 下一步 |
| --- | --- | --- |
| 402 / 账户余额不足 | [钱包](/zh/guides/wallet)余额是否仍在 $1 以上 | 调用的准入门槛是 $1，低于这个数就会被拒绝；充值补足见[充值与额度](/zh/guides/wallet)。 |
| 402 / 账户欠费已超出上限 | 余额是否已是负数 | 欠费超过 $2 后会全部拒绝；充值后欠费先被冲抵。 |
| 密钥额度不足 | [密钥](/zh/guides/api-keys)的已用额度与上限 | 按需调整上限，同时保留足够账户余额。 |
| 401 / Invalid API Key | 是否复制完整、是否多了空格、是否停用或已删除 | 更新客户端凭证，再发一条短请求验证。 |
| 模型不存在或协议不支持 | 模型标识、密钥分组、客户端协议 | 按[模型与分组](/zh/guides/models)重新匹配。 |
| 429 / 请求过于频繁 | 是否并发过多或连续自动重试 | 降低并发，按服务提示等待；持续发生时联系支持。 |
| 超时、连接失败或 5xx | 网络、API 地址、[服务状态](https://YOUR_DOMAIN/dashboard/service-status) | 按客户端教程核对地址和路径，记录失败时间；不要无限重试。 |
| 有回复但暂时没有日志 | 时间范围、密钥筛选与页面刷新 | 稍后重查，仍缺失时提供调用时间供支持核查。 |

错误原因以返回的具体信息为准；同一个状态码可能有不同原因。

## 如何提交有效工单

打开[工单](https://YOUR_DOMAIN/dashboard/tickets)，提供：

- 问题发生时间与时区、使用的客户端及版本。
- 模型名称、分组名称、脱敏密钥标识或密钥名称。
- 重现步骤、完整错误文字，以及页面或错误响应中已有的请求标识（如有）。
- 已检查的余额、密钥状态、端点和服务状态，以及脱敏截图。

不要提交完整 API Key、密码、验证码、银行卡信息或私人对话。付款问题额外提供订单号与脱敏凭证，见[充值与额度](/zh/guides/wallet)。

## 下一步

修正配置后只发一条短请求，确认正常回复和日志记录，再恢复日常使用。工具专属问题继续查看[常见问题](/zh/faq/general)。

- [工单与服务状态](/zh/guides/support)
