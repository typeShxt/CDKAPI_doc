---
title: "Models & Groups"
seoTitle: "Models & Groups: Model Plaza, Multipliers, Pricing | CDKAPI"
summary: "Pick a model and group in Model Plaza, and check the protocol, client restrictions, input and output pricing units, group multiplier and live status."
keywords: "model plaza, model groups, group multiplier, claude gpt gemini models"
icon: boxes
sort: 5
---

# Models and groups

[Sign in](/en/guides/account) and open [Model Plaza](https://cdkapi.com/pricing). A model determines capabilities; a group determines which models you can call, which protocol it uses and its billing multiplier. The same model can differ in protocol, price and availability across groups.

## Choosing a group

| Client or use case | Recommended group |
| --- | --- |
| Claude Code | CCMAX (recommended), CC-均衡, CC-特惠 |
| Codex | GPT-优质, GPT-特惠 |
| Gemini CLI, Antigravity | Gemini |
| Grok Build | Grok |
| DeepSeek inside Claude Code | DeepSeek |

A lower multiplier means a lower price; a higher one usually means a better channel. Card prices already include the group multiplier, so do not apply it again. See [Pricing](/en/guides/pricing).

## Claude

The three CC groups cover the same set of Claude models and differ in multiplier and channel.

::: groups

::: group CCMAX
High-quality Claude channel; recommended for Claude Code.
:::

::: group CC-均衡
A relatively stable channel for third-party clients.
:::

::: group CC-特惠
Discounted Claude group.
:::

:::

## GPT / Codex

::: groups

::: group GPT-优质
High-quality GPT channel; recommended for Codex.
:::

::: group GPT-特惠
Discounted GPT group.
:::

:::

## Gemini

::: groups

::: group Gemini
Discounted Gemini channel; use it with Gemini CLI, Antigravity and similar clients.
:::

:::

## DeepSeek

::: groups

::: group DeepSeek
Discounted DeepSeek channel.
:::

:::

## Grok

::: groups

::: group Grok
Discounted Grok channel.
:::

:::

## Protocols and addresses

A similar model name does not mean the same protocol. The request format listed above is what a group supports; pick the matching protocol in your client's setup guide.

Take the API address from [API Info on the dashboard overview](https://cdkapi.com/dashboard/overview) or the [endpoint guide](/en/guides/endpoints). Website URLs, model identifiers and API addresses go in separate fields.

## How pricing works

Text is billed by tokens, with separate input, output and cache rates; image models bill by image count or dimensions. Model Plaza shows **CNY prices that already include the group multiplier**. Verify actual charges in [usage logs](/en/guides/usage).

## Troubleshooting

| Situation | What to do |
| --- | --- |
| Cannot find a model | Check the search terms, provider and group filters, and current account and group availability. |
| Visible model fails in a client | Check the key's group, exact model identifier, protocol and client restrictions. |
| Group degraded or under maintenance | Check Service Status; wait or select another available group. |
| Cost changes after switching groups | New requests use the new group's pricing; review its rates and your logs. |

## Next step

[Create an API key](/en/guides/api-keys), send a short test request, and [check usage](/en/guides/usage).
