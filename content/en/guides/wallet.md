---
title: "Wallet & Credits"
summary: "Check your balance and transactions, tell account credit from a key quota, learn the $1 admission threshold and negative balances, recharge or redeem a code."
icon: wallet
sort: 3
---

# Wallet and balance

[Sign in](/en/guides/account) and open [Wallet](https://YOUR_DOMAIN/dashboard/subscription). Model requests, including Playground requests, consume account credit.

## Account balance versus key quota

| Item | Meaning |
| --- | --- |
| Account balance | Available credit used to pay for requests. Check it after a recharge is credited. |
| Key quota limit | The cumulative spending ceiling for one key. Raising it does not add account credit. |

An “unlimited” key has no key-specific quota ceiling; requests are still billed and require account credit. See [Pricing](/en/guides/pricing).

## Requests need at least $1 of balance

An account needs **$1** of balance before it may send a request. This is an admission threshold, not a minimum charge: at $0.80 even a request worth $0.002 is rejected during authentication.

::: warning
##### The balance can go negative

The threshold is checked once, when the request arrives. A long conversation started at exactly $1 is still billed in full, so the balance can end up negative — CDKAPI is postpaid. Once the debt passes $2 every request is rejected until a recharge brings the balance back above the threshold.
:::

The two states return different messages:

| Message | Meaning | What to do |
| --- | --- | --- |
| `Insufficient account balance. Please add funds to your account.` | Balance is below $1 | Recharge above $1. Check whether a previous long task spent it. |
| `Account debt limit exceeded. Please add funds before continuing.` | Debt is past $2 | Recharge; the credit clears the debt first. |

Both come back as HTTP `402`. A `401` or any other status is not a balance problem — check [keys and groups](/en/guides/api-keys).

## Recharge

1. Select a balance preset in Wallet, or click Recharge to enter a custom CNY amount starting at the current minimum.
2. Review the estimated balance credit and total to pay, then choose an available payment method. Open Promo Code to apply a discount. It reduces the amount you pay while credit is calculated from the original recharge amount. When only cards are available, the USD total includes the displayed card fee.
3. Check the Invoice section before paying. If an invoice requires a manual recharge, open the support ticket with the recharge amount prefilled.
4. Accept the Terms of Service and Privacy Policy separately, then select the payment button showing the quoted total. Review and confirm again if payment details change. For WeChat Pay, scan the watermarked code yourself before it expires. For cards, enter your details in Stripe's secure form on this site. Alipay opens its cashier and returns you to the payment result after payment.
5. Return to Wallet, refresh the balance, and check the order status and credit in transaction history.

![Recharge dialog with balance credit, total to pay, payment methods and invoice options](/img/guides/wallet-recharge.png)

*Wallet presets show balance credit. The total to pay comes from the current quote.*

**Success check:** the order status matches your payment result and the available balance has updated. Creating an order or scanning a code alone does not mean payment succeeded.

::: info
##### Use the current checkout figures

Payment methods, conversion rates, minimum amounts and promotions can change. Review the live checkout instead of calculating credit from an old screenshot.
:::

## Redeem a code

If you have a valid redemption code, enter and submit it in the wallet’s Redeem Code panel, then refresh the balance and transaction history. For different code types, use the result shown in the success message.

A redemption code is a spendable credential. Do not expose its full value in screenshots, group chats or support tickets. Without a code, use an available payment method instead.

![Wallet redemption-code input](/img/guides/wallet-redeem.jpg)

*Figure 2: Redemption is on the wallet page. Check the code type and the success message.*

## Find a transaction or missing credit

Use the transaction history below the wallet, filter by transaction type, and locate the relevant time. Check the order number, status, amount and credited value. If an unfinished order offers Continue Payment, resume the original order. Do not pay again to troubleshoot a completed payment.

![Transaction filter and history column headings](/img/guides/wallet-records.jpg)

*Figure 3: Filter with All Transactions, then check Date, Status and Amount. Private transaction rows are cropped out.*

| Situation | What to do |
| --- | --- |
| Canceled payment or expired order | Check the original status. Start another order only after confirming you have not paid. |
| Provider reports success but credit is missing | Refresh Wallet and transactions; keep the order number, payment time and amount for support. |
| Credit differs from your expectation | Review currency, discounts, fees and expected credit. The payment number is not necessarily the USD balance added. |
| Requests fail despite sufficient balance | Check [key quota and group](/en/guides/api-keys) before adding more funds. |
| Balance shows a negative number | Normal for postpaid billing. A recharge clears the debt first; past $2 of debt requests are rejected. |
| Balance left but requests return 402 | Check whether it dropped below the $1 admission threshold and top it up. |
| Invalid or used redemption code | Check the input and source, and whether credit already arrived. Do not publish the full code. |

Open a [ticket](https://YOUR_DOMAIN/dashboard/tickets) with the order number, time, amount and a redacted payment receipt. Hide card details and unrelated transactions.

## Next step

[Choose a model and group](/en/guides/models), then [create an API key](/en/guides/api-keys). For an invoice or a corporate payment, see [Invoices, corporate payments and refunds](/en/guides/invoices-refunds).
