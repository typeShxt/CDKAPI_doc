---
title: "Jev 使用指南"
seoTitle: "Jev 使用指南：结构化决策 API | CDKAPI"
summary: "通过 System One API 调用 Jev 结构化决策，完成选择、判断与评分任务，并读取概率、用量与费用，把决策能力接入自己的应用。"
keywords: "jev，typesafe jev，结构化决策，system one api"
icon: brands/jev-typesafe.png
sort: 5
---

# Jev 使用指南

## 项目介绍

**项目定位**：[Jev](https://docs.typesafe.ai/introduction/quickstart) 是 TypeSafe 的结构化决策模型，适合客服分流、内容分类、规则判断和优先级评分。

**核心特色**：给它一段待分析内容和明确的问题，直接获得可供程序使用的答案；同一次请求可以包含多个问题，并返回对应的概率或评分。

**使用方式**：通过 TypeSafe 的 **System One API** 接入自己的应用。

| 回答类型 | 适合做什么 | 示例 |
| --- | --- | --- |
| 选择（Choice） | 从给定选项中选出答案 | 客服消息交给账单、技术还是销售团队 |
| 判断（Noul） | 判断一件事是否成立，返回 0–1 的概率 | 这条消息是否在询问账单 |
| 评分（Score） | 按设定的等级评估内容 | 事件紧急程度：低、中、高 |

## 通过 API 调用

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
curl https://www.cdkapi.com/v1/systemone -H "Authorization: Bearer sk-user-example" -H "Content-Type: application/json" --data-binary @jev-request.json
```

读取 `answers.team.choice` 获取所选团队，`answers.team.probabilities` 查看各项概率，`usage` 查看 Tokens。`team` 是自定义问题名称，响应中的名称与请求对应。`jev-latest` 返回的 `model` 可能是实际版本号。

## 常见问题

| 问题 | 处理方法 |
| --- | --- |
| 提示 Key 不匹配 | 检查模型分组，换用对应分组的可用 Key，或到[密钥管理](/zh/guides/api-keys)创建 |
| 返回 401 / 无模型权限 | 核对 Key、密钥状态与分组支持范围 |
| 返回 404 / 请求格式错误 | 使用 `/v1/systemone`，填写 `state`、`questions`，不要发送 `messages` |
| 想做是否判断或评分 | 把问题的 `type` 改为判断或评分，并按 TypeSafe 文档填写对应标准 |
| 请求中断或超时 | 停止等待不会撤销模型调用，不要立即重复提交；先到用量查询确认是否已有记录 |
| 费用显示待结算 | 到[用量查询](/zh/guides/usage)核对消费记录 |
