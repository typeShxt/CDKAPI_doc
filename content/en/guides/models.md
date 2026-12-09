---
title: "Models & Groups"
summary: "Pick a model and group in Model Plaza, and check the protocol, client restrictions, input and output pricing units, group multiplier and live status."
icon: boxes
sort: 5
---

# Models and groups

[Sign in](/en/guides/account) and open [Model Plaza](https://YOUR_DOMAIN/dashboard/model-plaza). A model determines capabilities; a group determines accessible models, protocols and billing configuration. The same model can have different pricing or availability across groups.

## Start with your use case

| Use case | What to check |
| --- | --- |
| Web text chat | Choose an available text model and test it in Playground. |
| Coding client | Follow its guide for the protocol and check group-specific client restrictions. |
| Image generation | Check image capability, request format and billing units; see the [image guide](/en/image-models/gpt-image-2). |

## Check Model Plaza

1. Search for a model or browse providers and groups, then open its information.
2. Confirm the exact model identifier to use in client configuration.
3. Read the group's protocol, client restrictions and availability. Do not select only by price.
4. Review units, input/output and cache pricing, and any applicable group multipliers or time rules.
5. Note the model and group, then [create or edit a key](/en/guides/api-keys) for that group.

![Model search, provider and group filters, and model cards](/img/guides/models-search.jpg)

*Figure 1: Search first, then filter by provider or group.*

**Success check:** the model is available in the chosen group, the client protocol matches, and your key belongs to that group.

## Match the protocol and address

**Choose Responses for GPT models** and check the client’s protocol setting.

Similar model names do not imply identical protocols. Groups may list formats such as Messages, Responses or Chat Completions; follow the current group information and client guide. “OpenAI support” alone does not establish compatibility with every client.

Check the API address in [Supported Endpoints](https://YOUR_DOMAIN/dashboard/endpoints) or the [endpoint guide](/en/guides/endpoints), then follow the client guide for the required path. Website URLs, model identifiers and API addresses are separate settings.

![Model detail showing protocol, base pricing and group pricing](/img/guides/kimi-model-detail.png)

*Figure 2: Details separate base and group prices. Check protocol, billing unit and multiplier.*

## Read pricing units

Text is commonly billed by tokens, with separate input, output and cache rates. Image models may charge by image count or dimensions. Do not compare every model as if it used one unit. See [Pricing](/en/guides/pricing) for calculations.

Use Model Plaza to choose, then verify actual consumption in [usage logs](/en/guides/usage). Models, multipliers and status shown in screenshots are historical examples, not permanent pricing or availability commitments.

## Troubleshooting

| Situation | What to do |
| --- | --- |
| Cannot find a model | Check search terms and provider/group filters, plus current account and group availability. |
| Visible model fails in a client | Check the key's group, exact model identifier, protocol and client restrictions. |
| Group is degraded or under maintenance | Read [Service Status](https://YOUR_DOMAIN/dashboard/service-status); wait or select another compatible group as appropriate. |
| Cost changes after switching groups | New requests use the new group's pricing. Review its rates and your logs. |

## Next step

[Create an API key](/en/guides/api-keys), send a short test request, and [check usage](/en/guides/usage).
