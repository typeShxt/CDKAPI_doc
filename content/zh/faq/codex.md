---
title: "Codex"
seoTitle: "Codex 常见问题：401 报错与配置排查"
summary: "排查 Codex 接入 CDKAPI 时的连接超时、401 鉴权失败、模型不可用与配置文件不生效等常见报错，附带上下文管理技巧与按量计费问题。"
keywords: "codex 报错，codex 401，codex 常见问题"
icon: brands/codex-color.svg
sort: 2
---

# Codex 常见问题

这里汇总了使用 Codex 时的常见问题和解决方案。

如需获取支持，请查看[售前与售后支持](/zh/faq/general#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)，选择对应的群入口。

::: info
### Base URL 与线路 {.ignore-header}

本文统一使用 API 地址 `https://www.cdkapi.com/v1`。切换线路时保留 `/v1` 和具体请求路径。详见[API 线路与 Base URL 配置](/zh/guides/endpoints)。
:::

---

## 使用技巧

::: details 感觉模型变笨了怎么办？
回答质量可能受任务描述、模型选择和上下文信息等因素影响。建议：

1. **任务分解**：将复杂需求拆分为小的、模块化的任务，而不是提交"帮我做一个管理系统"这样模糊的请求
2. **保留关键信息**：明确当前目标和验收条件，及时纠正过时或矛盾的信息；不以固定上下文占用比例判断任务是否合理
3. **理解上下文管理**：压缩会概括历史信息，重要决策可写入项目文档；参阅 [Codex 上下文管理](/zh/advanced/context-management)，先核对实验功能的适用条件
:::

::: details 如何提高使用效率？
1. 明确、具体地描述需求
2. 一次只做一件事
3. 适时开启新对话，避免上下文过长
4. 使用 `AGENTS.md` 文件添加全局提示词
:::

---

## 配置问题

::: details Windows 上遇到编码问题怎么办？
在 Windows 系统设置中启用 UTF-8 区域设置：

1. 打开"设置" → "时间和语言" → "语言和区域"
2. 点击"管理语言设置" → "更改系统区域设置"
3. 勾选"Beta 版: 使用 Unicode UTF-8 提供全球语言支持"
4. 重启电脑
:::

::: details 401 错误怎么解决？
401 错误通常表示 API Key 配置有问题：

1. 检查 `auth.json` 文件中的 API Key 是否正确
2. 确认 API Key 格式正确，没有多余的空格或引号
3. 在 CDKAPI 控制台确认 API Key 未过期
:::

::: details 403 错误怎么解决？
403 错误通常表示账户访问或请求权限问题：

1. 检查 CDKAPI 账户余额是否充足
2. 确认 API Key 有权限访问所选模型和分组
3. 稍等几分钟后重试
:::

::: details 如何切换模型？
在 `config.toml` 文件中修改 `model` 字段，例如：

```
model = "gpt-6.1-sol"
```

示例与[Codex 配置教程](/zh/cli/codex)一致。请在[模型广场](https://cdkapi.com/pricing)选择密钥所属分组支持的模型，并使用完整模型 ID；不要将分组名称当作模型名称。
:::

---

## 其他问题

::: details 连接失败怎么办？
1. 检查网络连接是否正常
2. 确认 `base_url` 使用所选线路并带 `/v1`，例如大陆线路 `https://www.cdkapi.com/v1`
3. 如果使用代理，确保代理配置正确
4. 尝试关闭 VPN 或代理后重试
:::

::: details Token 消耗过快怎么办？
1. 减少单次请求的内容长度
2. 及时开启新对话，避免上下文过长
3. 使用更简洁的提示词
4. 考虑使用 MCP 工具（如 Serena、Desktop-Commander）来优化文件操作
:::
