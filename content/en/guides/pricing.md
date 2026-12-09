---
title: "Pricing"
summary: "How CDKAPI pay-as-you-go billing works: per-model input and output rates, token tiers, image and cache charges, multipliers and a worked example request."
icon: receipt
sort: 2
---

# CDKAPI pricing and billing

CDKAPI uses pay-as-you-go billing. Monthly subscription plans are no longer offered.

## Current model prices

The public [pricing page](https://YOUR_DOMAIN/pricing) shows active model base rates and token tiers. The [model catalog](https://YOUR_DOMAIN/models) lists available model identifiers and billing modes.

| Billing item | Base unit |
| --- | --- |
| Input, output, cache read and cache write | USD per 1 million tokens |
| Fixed image billing | USD per returned image |
| Dynamic image billing | USD per 1,048,576 pixels of returned image area |

Base rates are not a final quote. Applicable group multipliers and peak/off-peak rules affect actual charges. When a token tier applies, its rates replace the base token rates for that request. Check your selected model and group in [Model Plaza](https://YOUR_DOMAIN/dashboard/model-plaza) before use.

Dynamic image billing is capped at the requested area when an explicit size is supplied. If returned dimensions cannot be read, requested-size billing applies.

## Balance and recharge

Sign in to the console to review available payment methods, recharge terms and your current balance. Payment currency, account credit and token billing units are different concepts; use the amounts shown at checkout rather than treating a credit label as a currency exchange rate.

Review request usage and charges in the console. A positive balance does not guarantee uninterrupted service or access to every model.

## Discontinued subscriptions

Previous Cube, Prism and Tesseract subscriptions are not available for purchase. For questions about an existing order, contact [support](https://YOUR_DOMAIN/cdn-cgi/l/email-protection#65161015150a171125061007000b06004b060a08) and include the order number. See the [refund policy](https://YOUR_DOMAIN/legal/refund-policy) for applicable terms.

## Referral rewards

Eligibility, reward rates, settlement and withdrawal conditions depend on the applicable referral program and order. Check your console's referral page and the terms shown for the transaction. This guide does not promise a fixed reward percentage or instant withdrawal.

## Worked token example

The following numbers are **illustrative, not model prices**. Use the tier rates applicable when the request occurred, together with group and time-dependent rules.

Assume four non-overlapping usage categories, with rates in USD per million tokens:

| Item | Usage | Example rate | Subtotal |
| --- | --- | --- | --- |
| Ordinary input | 10,000 | $2 | $0.020 |
| Output | 2,000 | $8 | $0.016 |
| Cache read | 20,000 | $0.2 | $0.004 |
| Cache write | 4,000 | $2.5 | $0.010 |
| Total | — | — | $0.050 |

Each subtotal equals tokens divided by 1,000,000, multiplied by the applicable rate. With a hypothetical group multiplier of 1.2 and no other time adjustment, the charge is `$0.050 × 1.2 = $0.060`.

Upstream protocols differ in how input and cache fields overlap. Do not count cache tokens again if they are already included in an input total. Use the separated categories in CDKAPI's cost details. Cache usage depends on the model and request; a client setting does not guarantee a cache hit.

### Tiers and time adjustments

Tier selection uses prompt tokens: input plus cache write plus cache read, with inclusive boundaries. The example has 34,000 prompt tokens for tier selection; its 2,000 output tokens are excluded. Matching tier rates apply to the request, rather than charging only an excess portion at another tier.

Applicable peak/off-peak rules can also change the charge. Do not use today's displayed prices to reconstruct an earlier request without checking its time, group, usage breakdown and cost details.

## Image examples

- **Per image**: at a hypothetical $0.04 per returned image, two returned images cost $0.08 before applicable adjustments. Use the actual returned count.
- **Per area**: at a hypothetical $0.03 per 1,048,576 pixels, one returned 1536 × 1024 image costs `1536 × 1024 ÷ 1,048,576 × $0.03 = $0.045` before adjustments, assuming the requested area is at least that large.

An explicit requested size caps the billable returned area. If returned dimensions cannot be read, requested-size billing applies. Check the model's billing mode and restrictions; per-image and per-area rates are different units.

## Reconcile a charge

1. In [Usage](https://YOUR_DOMAIN/dashboard/analytics), choose the request's time range and filter by model and key.
2. Inspect cost details for input, output, cache or image usage.
3. Check the key's group at the time and the applicable tier and time rules.
4. Separate recharge transactions in [Wallet](/en/guides/wallet) from request charges in [Usage logs](/en/guides/usage).
5. If the difference remains unexplained, provide support with request time, model, a redacted key identifier and the disputed amount.

Client cost displays may estimate tokens or omit group multipliers. Reconcile against CDKAPI's actual usage records. Retries, tools and multi-turn conversations can create multiple requests; one visible message is not necessarily one billable request.

- [Invitation and reward operations](/en/guides/invitations)
