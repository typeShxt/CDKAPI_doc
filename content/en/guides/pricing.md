---
title: "Pricing"
seoTitle: "Pricing: Pay-as-You-Go Rates, Multipliers and Examples | CDKAPI"
summary: "How CDKAPI pay-as-you-go billing works: per-model rates, token tiers, image and cache charges, group multipliers and a worked example request."
keywords: "claude api pricing, claude code api pricing, api pricing, pay as you go"
icon: receipt
sort: 2
---

# CDKAPI pricing and billing

CDKAPI bills by actual model usage. Monthly subscription plans are currently not offered.

## Current model prices

The public [pricing page](https://cdkapi.com/pricing) lists CNY rates and token tiers for active models by group. The [model catalog](https://cdkapi.com/models) lists model identifiers and billing modes.

| Billing item | Unit |
| --- | --- |
| Input, output, cache read and cache write | CNY per 1 million tokens |
| Fixed image billing | CNY per returned image |
| Dynamic image billing | CNY per 1,048,576 pixels of returned image area |

Rates on Model Plaza cards are **CNY prices that already include the group multiplier**; do not apply the multiplier a second time. The discount has two parts: the exchange-rate discount (1 ÷ exchange rate for USD-priced models, 1 for CNY-priced models) multiplied by the group multiplier. Check your selected model and group on [Model Plaza](https://cdkapi.com/pricing) before calling.

Dynamic image billing is capped at the requested area when an explicit size is supplied; if returned dimensions cannot be read, requested-size billing applies.

## Balance and recharge

Recharge is **1 CNY for 1 USD of credit**; the checkout page shows the amount paid. Account balance is measured in credit while model rates are in CNY, so the units differ; reconcile against the charge records in [Consumption details](https://cdkapi.com/usage-logs/common).

You can review request usage and charges in the console. A positive balance does not guarantee uninterrupted service, nor access to every model.

## Referral rewards {#referral-rewards}

Reward eligibility, rates, settlement and withdrawal conditions depend on the applicable referral program and order. Check the rules shown on the console's Invitations page and in the transaction; this guide does not promise a fixed reward rate or instant withdrawal.

## Work out one request's cost

The numbers below are **illustrative and not a quote for any model**.

Assume the four usage categories in the log do not overlap, with rates in CNY per 1 million tokens:

| Item | Usage | Example rate | Subtotal |
| --- | --- | --- | --- |
| Ordinary input | 10,000 | ￥14 | ￥0.140 |
| Output | 2,000 | ￥56 | ￥0.112 |
| Cache read | 20,000 | ￥1.400 | ￥0.028 |
| Cache write | 4,000 | ￥17.500 | ￥0.070 |
| Total | — | — | ￥0.350 |

Each subtotal = tokens for that item ÷ 1,000,000 × applicable rate. These rates already include the group multiplier, so the total is ￥0.350 with no further multiplier. Upstream protocols differ in how they define input and cache fields; do not count an input total that already includes cache a second time. Reconcile using the separated items in CDKAPI's cost details. Whether cache is used depends on the model and the actual request; turning on a client switch does not guarantee a hit every time.

### How tiers and time windows affect the result

Tier selection uses total prompt tokens (input + cache write + cache read), with inclusive boundaries. In the example the prompt total for tier selection is 34,000, excluding the 2,000 output tokens. Once a tier matches, its rates apply to the whole request, rather than billing only the excess at another tier.

Prices and tiers change; do not use prices on today's page to reconstruct an earlier request. Check the request time, usage breakdown and cost details first.

## Image cost examples

- **Per image**: at a hypothetical ￥0.04 per image, two returned images have a base cost of ￥0.08 before applicable rules. Use the actual returned count.
- **Per area**: at a hypothetical ￥0.03 per 1,048,576 pixels, one returned 1536 × 1024 image with requested area not smaller than returned area has a base cost of `1536 × 1024 ÷ 1,048,576 × ￥0.03 = ￥0.045`.

With an explicit requested size, dynamic billing is capped at the requested area; if returned size cannot be read, it falls back to the requested size. Images may carry other restrictions; confirm the model's billing mode and do not mix per-image and per-area rates.

## Reconcile a charge

1. Go to the [Consumption details](https://cdkapi.com/usage-logs/common), choose the request time range and locate the request by model and key.
2. Open cost details to check input, output, cache or image usage.
3. Check the group the key was using at the time, plus the applicable tier and time rules.
4. Separate recharge transactions from request charges: recharges are in [Wallet](/en/guides/wallet), request charges in [Usage logs](/en/guides/usage).
5. If questions remain, provide the request time, model, redacted key identifier and the amount difference for support to verify.

Clients may show estimated tokens or costs without the group multiplier; reconcile against CDKAPI's actual usage records. Retries, tool calls and multi-turn conversations can create multiple requests; do not estimate total cost from one message on screen.

- [Invitations and rewards guide](/en/guides/invitations)
