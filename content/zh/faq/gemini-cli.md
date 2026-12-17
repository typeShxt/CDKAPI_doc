---
title: "Gemini CLI"
seoTitle: "Gemini CLI 常见问题：连接与鉴权排查"
summary: "排查 Gemini CLI 接入 CDKAPI 时的连接失败、鉴权报错、模型名称不匹配与配置不生效等常见问题，附带上下文控制技巧与按量计费说明。"
keywords: "gemini cli 报错，gemini cli 常见问题"
icon: brands/gemini-color.svg
sort: 3
---

# Gemini CLI 常见问题

这里汇总了使用 Gemini CLI 时的常见问题和解决方案。

如需获取支持，请查看[售前与售后支持](/zh/faq/general#%E5%94%AE%E5%89%8D%E4%B8%8E%E5%94%AE%E5%90%8E%E6%94%AF%E6%8C%81)，选择对应的群入口。

::: info
### Base URL 与线路 {.ignore-header}

本文统一使用 API 地址 `https://www.cdkapi.com`。切换线路时保留具体请求路径。详见[API 线路与 Base URL 配置](/zh/guides/endpoints)。
:::

---

## 使用技巧

::: details Gemini CLI 使用体验不好怎么办？
Gemini CLI 目前存在一些使用问题，如无法正常调用模型或粘贴图片等。如果遇到问题，建议：

1. 使用第三方 VSCode 插件如 **Roo Code** 代替
2. 如果使用 Roo Code，选择 `OpenAI Response` 请求格式
:::

::: details 支持哪些 Gemini 模型？
[Gemini CLI 配置教程](/zh/cli/gemini-cli)使用 `gemini-4-argon` 作为示例。也可以在[模型广场](https://cdkapi.com/pricing)选择当前可用的其他 Gemini 模型，将完整 ID 填入 `GEMINI_MODEL`。请同时确认密钥分组支持该模型和 Gemini 协议；公开目录中列出的模型不代表每把密钥都能调用。
:::

---

## 配置问题

::: details 提示模型不存在怎么办？
1. 检查 `.env` 文件中的 `GEMINI_MODEL` 是否正确
2. 确认模型名称拼写正确
3. 在 CDKAPI 控制台确认该模型可用
:::

::: details 提示无可用通道怎么办？
1. 检查 API Key 是否正确
2. 确认账户余额充足
3. 检查 `GOOGLE_GEMINI_BASE_URL` 是否设置正确
:::

::: details API Key 配置不生效怎么办？
1. 确认 `.env` 文件在正确的位置（`~/.gemini/.env`）
2. 确认 `settings.json` 中的 `selectedType` 设置为 `gemini-api-key`
3. 重启终端后再尝试
:::

---

## 其他问题

::: details Gemini 模型没有联网功能怎么办？
Gemini 模型通常没有内置联网能力。如需联网功能，可以：

1. 使用 MCP 工具扩展联网能力
2. 手动将网页内容复制到对话中
:::

::: details 连接超时怎么办？
1. 检查网络连接是否正常
2. 确认 `GOOGLE_GEMINI_BASE_URL` 与所选线路的根地址一致，例如大陆线路 `https://www.cdkapi.com`
3. 如果使用代理，确保代理配置正确
:::
