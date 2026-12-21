---
title: "用量查询与排错"
seoTitle: "用量查询与排错：调用日志、余额查询与错误排查 | CDKAPI"
summary: "在用量记录里定位某一次调用的 token 与实际费用，用接口查询余额与密钥额度，按余额、密钥、分组、协议与服务状态的顺序排查失败请求。"
keywords: "用量查询，使用日志，api 报错，402 错误，401 错误"
icon: chart-no-axes-combined
sort: 8
---

# 用量查询与排错

准备好调用的大致时间、使用的模型和密钥名称。收到客户端回复后，或遇到错误时，都可以打开[消费明细](https://cdkapi.com/usage-logs/common)核对。

## 找到一次调用

1. 点日期按钮，设置「起始时间」和「结束时间」，也可以直接点「今天」「7 天」「本周」「30 天」「本月」，再点「确认」。
2. 点「展开」，在「令牌名称」里输入对应密钥的名称，也可以按「模型名称」「分组」筛选，再点「搜索」。
3. 查看表格，翻页找到目标时间与模型的记录。
4. 点该行的「详情」，核对请求 ID、令牌、分组、响应时间、Token 明细和计费详情。

**完成标志**：找到对应调用记录并核对模型和费用。查不到记录时先扩大日期范围、清空筛选条件并点「重置」。

### 看懂表格

页面顶部的「全部消费」「模型」「数据接口」「其他日志」用来切换日志类型，调用模型时看「模型」或「全部消费」即可。

| 列名 | 用来核对什么 |
| --- | --- |
| 时间、令牌 / 分组、模型 | 是否是目标请求，以及实际使用的密钥和分组。 |
| 输入、输出、缓存 | 本次 token 用量；缓存读取与写入在缓存列分开显示。 |
| 首字 / 耗时、吞吐量 | 首字等待时间、整个请求耗时和输出速度。 |
| 费用 | 本次实际扣费；点该行的「详情」可查看计费模式、单价、分组倍率和总费用。 |

非成功状态可能在模型信息旁显示状态码。状态码需结合客户端返回的错误文字判断。

## 通过接口查询余额与额度

使用现有 API Key 发送 `GET` 请求，将示例 `sk-user-example` 替换为自己的完整密钥。`Authorization` 需要带 `Bearer` 前缀。

```bash
curl "https://www.cdkapi.com/api/usage/token/" \
  -H "Authorization: Bearer sk-user-example" \
  -H "Accept: application/json"
```

| 返回字段 | 含义 |
| --- | --- |
| `data.user_quota.total_available` | 账户可用余额，单位是额度；除以 `500000` 转为 USD |
| `data.user_quota.total_used` | 账户累计已用额度；除以 `500000` 转为 USD |
| `data.total_used` | 当前密钥累计已用额度；除以 `500000` 转为 USD |
| `data.total_granted` / `data.total_available` | 当前密钥的总额度与剩余额度；不限额密钥的剩余额度可能为负数，以 `unlimited_quota` 为准 |
| `data.unlimited_quota` | 为 `true` 表示这把密钥不设额度上限，只受账户余额限制 |
| `data.name` | 当前密钥名称 |

接口返回的是余额和额度快照，逐条请求的模型、Token 和费用仍在上方的消费明细中查询。账户余额不等于密钥剩余额度；不限额密钥的 `total_available` 没有参考意义，判断可用性看账户余额。

### 用于客户端的余额查询脚本

支持 `request` / `extractor` 格式的客户端可使用下面的脚本。将示例 Key 替换为自己的 Key；`remaining` 显示账户可用余额，不限额密钥的 `extra` 显示账户已用额度。

```
({
  request: {
    url: "https://www.cdkapi.com/api/usage/token/",
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: "Bearer sk-user-example",
      "Content-Type": "application/json",
    },
  },
  extractor: function (response) {
    const usd = (q) => (q / 500000).toFixed(2);
    return {
      remaining: usd(response.data.user_quota.total_available),
      unit: "USD",
      extra: response.data.unlimited_quota
        ? `账户已用 $${usd(response.data.user_quota.total_used)}`
        : `密钥已用 $${usd(response.data.total_used)}`,
    };
  },
});
```

`remaining` 显示账户可用余额。返回 `401` 时检查密钥是否完整、`Bearer` 前缀是否遗漏。

## 费用为什么与预期不同

输入、输出、缓存、模型计费方式和分组规则都可能影响费用。长对话会带上历史上下文；只看这次输入的字数无法准确估算 token 数。具体规则见[定价说明](/zh/guides/pricing)。

区分一次请求日志、所选日期范围的合计和账户余额；它们的统计范围不同。排查重复消耗时，检查客户端是否重试或同时发送了多个请求。

## 按这个顺序排查

| 现象 | 先检查 | 下一步 |
| --- | --- | --- |
| 402 / 账户余额不足 | [钱包](/zh/guides/wallet)的可用余额 | 充值补足后重试，见[充值与额度](/zh/guides/wallet)。 |
| 402 / 账户欠费已超出上限 | 余额是否已是负数 | 充值后欠费先被冲抵，余额转正再重试。 |
| 密钥额度不足 | [密钥](/zh/guides/api-keys)的已用额度与上限 | 按需调整上限，同时保留足够账户余额。 |
| 401 / Invalid API Key | 是否复制完整、是否多了空格、是否停用或已删除 | 更新客户端凭证，再发一条短请求验证。 |
| 模型不存在或协议不支持 | 模型标识、密钥分组、客户端协议 | 按[模型与分组](/zh/guides/models)重新匹配。 |
| 429 / 请求过于频繁 | 是否并发过多或连续自动重试 | 降低并发，按服务提示等待；持续发生时联系支持。 |
| 超时、连接失败或 5xx | 网络、API 地址、服务状态 | 按客户端教程核对地址和路径，记录失败时间；不要无限重试。 |
| 有回复但暂时没有日志 | 时间范围、密钥筛选与页面刷新 | 稍后重查，仍缺失时提供调用时间供支持核查。 |

错误原因以返回的具体信息为准；同一个状态码可能有不同原因。

## 联系客服前先准备这些

带上这些信息：

- 问题发生时间与时区、使用的客户端及版本。
- 模型名称、分组名称、脱敏密钥标识或密钥名称。
- 重现步骤、完整错误文字，以及页面或错误响应中已有的请求标识（如有）。
- 已检查的余额、密钥状态、端点和服务状态，以及脱敏截图。

不要提交完整 API Key、密码、验证码、银行卡信息或私人对话。付款问题额外提供订单号与脱敏凭证，见[充值与额度](/zh/guides/wallet)。

## 下一步

修正配置后只发一条短请求，确认正常回复和日志记录，再恢复日常使用。工具专属问题继续查看[常见问题](/zh/faq/general)。

- [联系客服与服务状态](/zh/guides/support)
