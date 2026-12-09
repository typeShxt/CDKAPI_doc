---
title: "Jev 使用指南"
summary: "在 CDKAPI Playground 体验 Jev 结构化决策，完成选择、判断与评分任务，再通过 System One API 把同一套决策能力接入自己的应用。"
icon: brands/jev-typesafe.png
sort: 5
---

# Jev 使用指南

## 项目介绍

**项目定位**：[Jev](https://docs.typesafe.ai/introduction/quickstart) 是 TypeSafe 的结构化决策模型，适合客服分流、内容分类、规则判断和优先级评分。

**核心特色**：给它一段待分析内容和明确的问题，直接获得可供程序使用的答案；同一次请求可以包含多个问题，并返回对应的概率或评分。

**使用方式**：在 CDKAPI 网页上直接体验，或通过 TypeSafe 的 **System One API** 接入自己的应用。

| 回答类型 | 适合做什么 | 示例 |
| --- | --- | --- |
| 选择（Choice） | 从给定选项中选出答案 | 客服消息交给账单、技术还是销售团队 |
| 判断（Noul） | 判断一件事是否成立，返回 0–1 的概率 | 这条消息是否在询问账单 |
| 评分（Score） | 按设定的等级评估内容 | 事件紧急程度：低、中、高 |

## 方式一：在网页中使用

### 1. 打开决策工作区

进入 [Playground](https://cdkapi.com/dashboard/playground?workspace=decision)，点击 **决策**，选择 **Jev**。核对模型分组，再在右上角选择属于该分组的 Key；若提示不匹配，点击页面提供的 **切换 Key**。

没有合适的 Key？先到[密钥管理](/zh/guides/api-keys)创建对应分组的密钥。

![Playground 顶部选中决策、Jev 和 typesafe-off 分组](/img/guides/jev-workspace.png)

*选择决策工作区，再核对模型与分组。*

### 2. 从示例开始

点击 **客服分流**，页面会自动填好内容、问题和选项。你也可以替换成自己的内容：

- **待分析内容**：需要模型理解的消息或记录。
- **设定问题**：希望模型回答什么。
- **回答类型与选项**：本例选择“选择”，填写可能负责的团队。

需要同时分析多个问题，点击 **添加一个问题**。填好后点击 **执行决策**。

![客服分流示例的待分析内容、问题、四个团队选项和执行决策按钮](/img/guides/jev-input.jpg)

*先运行内置示例，再替换成自己的业务内容。*

### 3. 查看答案与费用

本例的重复扣款请求被分到 **账单团队**。结果中可查看各选项概率、置信度和输入输出 Tokens；下方 **查看消费记录**可核对实际费用。

![Jev 执行完成，返回账单团队，并展示概率、Tokens 和消费记录入口](/img/guides/jev-result.jpg)

*答案、用量和费用在同一处查看；数值以自己的请求为准。*

置信度是模型给出的判断依据，不代表结果一定正确。示例只演示消息分类，不会执行退款。

### 4. 查看请求格式

展开 **请求与原始回应**。**目前请求**展示表单生成的 JSON，**原始回应**展示模型实际返回的数据，方便接入自己的程序。

![展开请求与原始回应后显示 model、state 和 questions 的 JSON](/img/guides/jev-request.jpg)

*先在网页调好问题，再参考请求 JSON 接入应用。*

## 方式二：通过 API 调用

Jev 使用 **System One** 接口：`POST /v1/systemone`。请求包含 `state` 和 `questions`；不要套用 GPT 的 Responses 或 Chat Completions 格式。字段说明见 [TypeSafe 官方 API 文档](https://docs.typesafe.ai/api/system-one)。

保存下面的内容为 `jev-request.json`：

```json
{
  "model": "jev-latest",
  "state": "我的月度订阅被扣了两次费用，请帮我退回其中一笔重复扣款。",
  "questions": {
    "team": {
      "type": "choice",
      "instructions": "这条客户请求应该由哪个团队处理？",
      "criteria": {
        "账单团队": "账单、扣款和退款问题",
        "技术团队": "使用故障和技术问题",
        "销售团队": "购买咨询",
        "其他": "不属于以上类别"
      }
    }
  }
}
```

把 `sk-user-example` 换成自己的 CDKAPI Key，在该文件所在目录执行。Windows PowerShell 使用 `curl.exe` 替代 `curl`。

```bash
curl https://cdkapi.com/v1/systemone -H "Authorization: Bearer sk-user-example" -H "Content-Type: application/json" --data-binary @jev-request.json
```

读取 `answers.team.choice` 获取所选团队，`answers.team.probabilities` 查看各项概率，`usage` 查看 Tokens。`team` 是自定义问题名称，响应中的名称与请求对应。`jev-latest` 返回的 `model` 可能是实际版本号。

## 常见问题

| 问题 | 处理方法 |
| --- | --- |
| 无法执行或提示 Key 不匹配 | 检查模型分组，选择对应分组的可用 Key |
| 返回 401 / 无模型权限 | 核对 Key、密钥状态与分组支持范围 |
| 返回 404 / 请求格式错误 | 使用 `/v1/systemone`，填写 `state`、`questions`，不要发送 `messages` |
| 想做是否判断或评分 | 在网页改选“判断”或“评分”，填写标准后查看生成的请求 JSON |
| 等待中断或页面关闭 | 先恢复已有任务查看结果；停止等待不会撤销模型调用，不要立即重复提交 |
| 费用显示待结算 | 到[用量查询](/zh/guides/usage)核对消费记录，网页调用同样正常计费 |
