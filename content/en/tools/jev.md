---
title: "Jev guide"
seoTitle: "Jev Guide: Call Structured Decision Models via API | CDKAPI"
summary: "Call Jev structured decisions through the System One API — choices, yes/no judgments and scores — and read probabilities, usage and cost in your own app."
keywords: "jev, typesafe jev, structured decisions, system one api"
icon: brands/jev-typesafe.png
sort: 5
---

# Jev guide

## About Jev

[Jev](https://docs.typesafe.ai/introduction/quickstart) is TypeSafe’s structured decision model for routing support tickets, categorizing content, evaluating rules and scoring priorities.

Provide context and named questions to receive machine-readable answers. One request can include multiple questions with probabilities or scores. Integrate the **System One API** into your application.

| Answer type | Purpose | Example |
| --- | --- | --- |
| Choice | Select from supplied options | Route a ticket to billing, technical support or sales |
| Noul | Evaluate a yes/no question, returning a probability from 0 to 1 | Is this message about billing? |
| Score | Evaluate content against an ordered rubric | Low, medium or high urgency |

## Call the API

Jev uses **System One**, `POST /v1/systemone`, with `state` and `questions`. It does not use GPT’s Responses or Chat Completions payload. See the [official API reference](https://docs.typesafe.ai/api/system-one) for field definitions.

Save this as `jev-request.json`:

```json
{
  "model": "jev-latest",
  "state": "I was charged twice for my monthly subscription. Please refund the duplicate charge.",
  "questions": {
    "team": {
      "type": "choice",
      "instructions": "Which team should handle this request?",
      "criteria": {
        "Billing": "Billing, charges and refunds",
        "Support": "Technical issues",
        "Sales": "Purchase inquiries",
        "Other": "None of the above"
      }
    }
  }
}
```

Replace `sk-user-example` with your CDKAPI key and run in the file’s directory. In Windows PowerShell, use `curl.exe` instead of `curl`.

```bash
curl https://www.cdkapi.com/v1/systemone -H "Authorization: Bearer sk-user-example" -H "Content-Type: application/json" --data-binary @jev-request.json
```

Read `answers.team.choice` for the selected team, `answers.team.probabilities` for probabilities and `usage` for tokens. Response keys match your question names. The returned `model` may resolve `jev-latest` to a concrete version.

## Troubleshooting

| Issue | Action |
| --- | --- |
| Key mismatch | Use a key from the model’s group, or create one in [API key management](/en/guides/api-keys) |
| 401 or model access denied | Check key validity, status and group access |
| 404 or invalid payload | Use `/v1/systemone` with `state` and `questions`, not `messages` |
| Need a yes/no judgment or score | Set the question `type` to judgment or score and fill the criteria described in the TypeSafe docs |
| Request interrupted or timed out | Stopping the wait does not cancel the model call; check usage records before resubmitting |
| Cost pending | Check [usage records](/en/guides/usage) |
