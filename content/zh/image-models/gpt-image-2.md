---
title: "gpt-image-2（OpenAI）"
summary: "通过 CDKAPI 网站、Cherry Studio 或直接调用 API 三种方式使用 gpt-image-2 生成与编辑图片，附实际操作截图、参数说明与计费方式。"
icon: brands/openai.svg
sort: 0
---

# gpt-image-2 使用教程

`gpt-image-2` 用于根据文字生成图片，也可以结合参考图进行编辑，适合插画、海报素材和产品图等场景。CDKAPI 提供网页体验、客户端接入和 API 调用三种方式。

| 使用方式 | 适合谁 |
| --- | --- |
| 网站 Playground | 不安装软件，直接生成和编辑图片 |
| Cherry Studio | 在桌面客户端管理提示词和图片 |
| 自己调用 API | 将绘图能力接入程序或工作流 |

## 使用前准备

准备一个支持目标图片模型的 [CDKAPI API Key](/zh/guides/api-keys)，并确认余额和密钥额度足够。在[模型广场](https://cdkapi.com/dashboard/model-plaza)核对可用模型及分组；具体名称和价格以当前页面为准。

**API 根地址**：`https://cdkapi.com`。密钥示例 `sk-user-example` 不可直接使用，请换成自己的 Key。

## 方式一：在网站上使用

### 1. 选择图片模型

打开 [Playground](https://cdkapi.com/dashboard/playground?workspace=image)，切换到 **图片**，选择 `gpt-image-2` 或分组中开放的图片型号，再选择匹配的 Key。下图演示同系列 `gpt-image-2.5-sunburst` 的操作。

![网站图片工作区选择模型和分组](/img/guides/playground-image-model.jpg)

*核对模型、分组及 Key。*

### 2. 输入描述并生成

填写提示词，选择图片比例，点击 **生成图片**。例如：

> 一只橙色小猫坐在窗边，窗外是蓝天和绿树，温暖的水彩插画，无文字。

![网站填写提示词、选择比例并生成图片](/img/guides/playground-image-prompt.jpg)

*写清主体、场景和风格。*

### 3. 下载或继续编辑

生成完成后点击 **下载图片**。要修改结果，点击 **编辑此图**；也可以通过 **新增图片**上传自己的参考图。填写修改要求，点击 **编辑图片**。

![水彩小猫生成结果和下载入口](/img/guides/playground-image-result.jpg)

*结果下方可下载图片、查看费用或继续编辑。*

![添加参考图并填写冬日场景编辑要求](/img/guides/playground-image-edit.jpg)

*例如：把窗外改成下雪的冬日，保留小猫和水彩风格。*

更多操作见 [Playground 使用指南](/zh/guides/playground#%E5%9B%BE%E7%89%87%E7%94%9F%E6%88%90%E4%B8%8E%E7%BC%96%E8%BE%91)。

## 方式二：在 Cherry Studio 中使用

### 1. 配置图片服务商

打开 **设置 → 模型服务 → New API**，填写并启用：

| 字段 | 填写内容 |
| --- | --- |
| API 地址 | `https://cdkapi.com/v1` |
| API Key | 自己的图片分组 Key，例如 `sk-user-example` |

![Cherry Studio New API 服务商的 API 地址、密钥和同步模型按钮](/img/gpt-image-2/cherry-provider.jpg)

*此处使用 New API，地址带 /v1。*

### 2. 同步图片模型

点击 **同步模型**，搜索 `gpt-image-2`，将需要的模型添加到列表。已经添加的模型会显示移除按钮，不需要重复添加。

![Cherry Studio 从接口获取到的 gpt-image 系列模型](/img/gpt-image-2/cherry-models.jpg)

*优先同步模型，再选择密钥可用的型号。*

若同步失败，先核对地址和密钥；只有列表缺少型号时才用 **手动添加模型**，填写完整模型 ID，并将模型用途或端点类型设为 **图像生成（OpenAI）**。绘图使用 Images 接口；文本 GPT 对话的 Responses 配置见 [Cherry Studio 对话教程](/zh/tools/cherry-studio)。

### 3. 进入绘画并发送提示词

回到主界面，点击左侧 **绘画 → 新建图片**。在输入框下方选择 **gpt-image-2 | New API**，点击设置调整张数和尺寸，输入提示词后发送。

![Cherry Studio 绘画输入框选择 gpt-image-2、尺寸和提示词](/img/gpt-image-2/cherry-compose.jpg)

*确认是绘画工作区，并选中自己的服务商。*

生成后在图片区域预览和缩放。当前版本此模型的附件入口显示“仅文档”，需要编辑参考图时，使用上面的网页方式或下面的 API 编辑接口。

![Cherry Studio 使用 gpt-image-2 实际生成的水彩小猫](/img/gpt-image-2/cherry-result.jpg)

*确认图片正常返回后，可到 CDKAPI 使用分析核对费用。*

## 方式三：自己调用 API

下面示例使用 `gpt-image-2`。若改用其他型号，请填入模型广场或模型列表返回的完整 ID。

| 功能 | 请求地址 | 请求格式 |
| --- | --- | --- |
| 文生图 | `https://cdkapi.com/v1/images/generations` | JSON |
| 图片编辑 | `https://cdkapi.com/v1/images/edits` | multipart/form-data |

### 1. 生成图片

保存为 `image-request.json`：

```json
{
  "model": "gpt-image-2",
  "prompt": "一只橙色小猫坐在窗边，温暖的水彩插画，无文字。",
  "n": 1,
  "size": "1024x1024"
}
```

在文件所在目录执行，把示例 Key 换成自己的密钥。Windows PowerShell 中将 `curl` 改成 `curl.exe`。

```bash
curl --fail-with-body https://cdkapi.com/v1/images/generations -H "Authorization: Bearer sk-user-example" -H "Content-Type: application/json" --data-binary @image-request.json -o image-response.json
```

### 2. 将返回数据保存成图片

成功响应的 `data[0].b64_json` 是 Base64 图片数据。安装 Python 3 后，保存下面代码为 `save-image.py`：

```
import base64
import json
from pathlib import Path

response = json.loads(Path("image-response.json").read_text(encoding="utf-8"))
if response.get("error"):
    raise SystemExit(response["error"])
Path("result.png").write_bytes(base64.b64decode(response["data"][0]["b64_json"]))
print("图片已保存为 result.png")
```

运行 `python3 save-image.py`，Windows 可使用 `py save-image.py`，然后打开 `result.png`。

### 3. 编辑已有图片

将原图命名为 `cat.png` 放在当前目录，执行：

```bash
curl --fail-with-body https://cdkapi.com/v1/images/edits -H "Authorization: Bearer sk-user-example" -F "model=gpt-image-2" -F "[email protected]" -F "prompt=把窗外改成下雪的冬日，保留橙色小猫和水彩风格" -F "n=1" -F "size=1024x1024" -o image-response.json
```

不要手动设置 multipart 的 `Content-Type`，由 curl 自动生成。请求成功后再次运行 `save-image.py`，新图片会覆盖 `result.png`；需要保留原结果时先改名。

## 用量与常见问题

三种方式都会消耗账户额度。生成或编辑完成后，在[使用分析](https://cdkapi.com/dashboard/analytics)核对模型、时间和实际费用，价格说明见[定价说明](/zh/guides/pricing)。

| 问题 | 处理 |
| --- | --- |
| 找不到模型或无权限 | 核对图片分组与 Key，重新同步模型 |
| Cherry 按聊天接口调用 | 进入绘画工作区，检查模型的图像生成用途 |
| 404 | 核对 Images 接口路径，避免重复 `/v1` |
| 上传失败 | 检查图片格式、文件大小及页面提示 |
| 请求中断 | 先检查历史和用量记录，再决定是否重试；重复生成是新的请求 |
