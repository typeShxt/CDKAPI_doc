---
title: "Jev guide"
summary: "Try Jev structured decisions in the CDKAPI Playground — choices, yes/no judgments and scores — then wire the same calls into your app with System One."
icon: brands/jev-typesafe.png
sort: 5
---

# Jev guide

## About Jev

[Jev](https://docs.typesafe.ai/introduction/quickstart) is TypeSafe’s structured decision model for routing support tickets, categorizing content, evaluating rules and scoring priorities.

Provide context and named questions to receive machine-readable answers. One request can include multiple questions with probabilities or scores. Use it in CDKAPI Playground or integrate the **System One API** into your application.

| Answer type | Purpose | Example |
| --- | --- | --- |
| Choice | Select from supplied options | Route a ticket to billing, technical support or sales |
| Noul | Evaluate a yes/no question, returning a probability from 0 to 1 | Is this message about billing? |
| Score | Evaluate content against an ordered rubric | Low, medium or high urgency |

## Option 1: use the browser

### 1. Open the decision workspace

Open [Playground](https://cdkapi.com/dashboard/playground?workspace=decision), select **Decision**, then **Jev**. Check the group and choose a matching key at the top right. If the page reports a mismatch, use **Switch key**. Create a matching key in [API key management](/en/guides/api-keys) if needed.

![Decision workspace with Jev and the typesafe-off group selected](/img/guides/jev-workspace.png)

*Select the decision workspace, then check the model and group.*

### 2. Start with an example

Choose **Support routing** to populate the form. Replace the sample with your own context, question and possible teams. Choose **Choice** for this example. Use **Add a question** to evaluate additional questions, then click **Run decision**.

![Support routing input, question, team options and run button](/img/guides/jev-input.jpg)

*Run the built-in example before replacing it with your own content.*

### 3. Read the result and check usage

The duplicate-charge example returns **Billing team**. The result shows option probabilities, confidence and input/output tokens. Use **View usage records** beneath the result to check the actual charge.

![Completed decision returning Billing team with probabilities, tokens and a usage link](/img/guides/jev-result.jpg)

*Answers and usage appear together; your request may produce different values.*

Confidence is a model estimate, not a guarantee. This example categorizes a message; it does not issue a refund.

### 4. Inspect the request

Expand **Request and raw response**. The request tab shows JSON generated from the form; the response tab shows the actual model output.

![Request panel showing model, state and questions JSON](/img/guides/jev-request.jpg)

*Refine your questions in the browser before integrating the request.*

## Option 2: call the API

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
curl https://cdkapi.com/v1/systemone -H "Authorization: Bearer sk-user-example" -H "Content-Type: application/json" --data-binary @jev-request.json
```

Read `answers.team.choice` for the selected team, `answers.team.probabilities` for probabilities and `usage` for tokens. Response keys match your question names. The returned `model` may resolve `jev-latest` to a concrete version.

## Troubleshooting

| Issue | Action |
| --- | --- |
| Run disabled or key mismatch | Choose a usable key for the model’s group |
| 401 or model access denied | Check key validity, status and group access |
| 404 or invalid payload | Use `/v1/systemone` with `state` and `questions`, not `messages` |
| Need a yes/no judgment or score | Select Noul or Score in the form, fill the criteria and inspect the generated JSON |
| Connection interrupted | Recover the existing run first; stopping the wait does not cancel the model call |
| Cost pending | Check [usage records](/en/guides/usage); browser calls are also billed |
