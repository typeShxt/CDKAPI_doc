---
title: "Python、Node.js 与 cURL"
seoTitle: "Python 与 Node.js 调用 API | CDKAPI"
summary: "用 OpenAI 官方 Python、Node.js SDK 接入 CDKAPI：只改 Base URL 与密钥，附环境变量写法、流式输出示例与常见报错排查。"
keywords: "openai sdk，python openai，nodejs openai，curl api"
icon: package
sort: 0
---

# Python、Node.js 与 cURL

使用 OpenAI 官方 SDK 接入 CDKAPI，只需要改 Base URL 和密钥，其余代码不变。注意 SDK 的 Base URL 需要带 `/v1`。

## 准备

1. 在控制台创建 API Key，见 [API Key 管理](/zh/guides/api-keys)。
2. 查询可用模型名，见[模型列表](/zh/ai-api/models)。
3. 安装 SDK：

```bash
pip install openai        # Python
npm install openai        # Node.js
```

## 用环境变量保存密钥

不要把密钥直接写进代码或提交到仓库。OpenAI SDK 会自动读取下面两个环境变量：

```bash
export OPENAI_BASE_URL="https://www.cdkapi.com/v1"
export OPENAI_API_KEY="sk-YOUR_KEY"
```

Windows PowerShell：

```powershell
$env:OPENAI_BASE_URL="https://www.cdkapi.com/v1"
$env:OPENAI_API_KEY="sk-YOUR_KEY"
```

设置后，下面示例里的 `base_url`、`api_key` 参数可以省略。

## Python

```python
from openai import OpenAI

client = OpenAI(base_url="https://www.cdkapi.com/v1", api_key="sk-YOUR_KEY")
resp = client.chat.completions.create(
    model="MODEL_NAME",
    messages=[{"role": "user", "content": "你好"}],
)
print(resp.choices[0].message.content)
```

流式输出：

```python
stream = client.chat.completions.create(
    model="MODEL_NAME",
    messages=[{"role": "user", "content": "你好"}],
    stream=True,
)
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

## Node.js

```javascript
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://www.cdkapi.com/v1", apiKey: "sk-YOUR_KEY" });
const resp = await client.chat.completions.create({
  model: "MODEL_NAME",
  messages: [{ role: "user", content: "你好" }],
});
console.log(resp.choices[0].message.content);
```

流式输出：

```javascript
const stream = await client.chat.completions.create({
  model: "MODEL_NAME",
  messages: [{ role: "user", content: "你好" }],
  stream: true,
});
for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
}
```

## cURL

见 [OpenAI 兼容接口](/zh/ai-api/openai)。

## 常见报错

| 表现 | 优先检查 |
| --- | --- |
| 401 / 鉴权失败 | 密钥是否完整；环境变量是否在当前终端生效 |
| 404 / `/v1/v1/...` | Base URL 已带 `/v1`，不要在请求路径里再加一次 |
| 模型不存在 | 模型名是否来自[模型列表](/zh/ai-api/models)；是否在密钥绑定的分组内 |
| 连接超时 | 本机网络与代理规则，详见[线路说明](/zh/guides/endpoints) |

## 相关文档

- [OpenAI 兼容接口](/zh/ai-api/openai)
- [Claude 接口](/zh/ai-api/claude)
- [Gemini 接口](/zh/ai-api/gemini)
