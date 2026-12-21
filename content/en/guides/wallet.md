---
title: "Wallet & Balance"
seoTitle: "Wallet & Balance: Recharge and Transactions | CDKAPI"
summary: "Check your CDKAPI account balance and transactions, tell account credit from a key quota, recharge or redeem a code, and resolve missing credit."
keywords: "cdkapi recharge, balance, redeem code, missing credit"
icon: wallet
sort: 3
---

# Wallet and balance

First [sign in](/en/guides/account), then open [My Wallet](https://cdkapi.com/wallet). Model requests consume account credit.

## Two kinds of limit

| Item | Meaning |
| --- | --- |
| Account balance | Available credit that pays for requests. Check it in Wallet after a recharge is credited. |
| Key quota limit | The cumulative spending ceiling for one key. Raising it does not add account credit. |

A key with **Unlimited Quota** turned on only means no quota ceiling is set on that key; it does not mean free requests or unlimited account balance. See [Pricing](/en/guides/pricing) for billing rules.

## Recharge steps

1. Open [My Wallet](https://www.cdkapi.com/wallet), pick an amount preset under **Add funds**, or enter a custom amount.
2. Check the **amount due** and confirm the payment method.
3. Click **Recharge now** to complete payment, return to Wallet and refresh the balance, then check the order status and credit in **Recent transactions**.
4. Past orders and payment status are in **Order history** on the same page.

![Credit, amount due and payment method on the recharge page](/img/guides/wallet-recharge.png)

*Wallet presets are counted as normal balance.*

**Success check**: the order status matches the payment result and the available balance has updated. Creating an order or scanning a code alone does not mean payment succeeded.

::: info
### Promotions change {.ignore-header}

Payment methods, conversion ratios, minimum amounts and promotions can change.
:::

## Redeem a code

If you have a valid redemption code, enter it in the wallet's **Redemption code** field and click **Redeem**. After a successful redemption, refresh the balance and transaction records.

A redemption code is a redeemable credential; without one, just use the recharge methods available on the page.

![Redemption-code input in the wallet](/img/guides/wallet-redeem.png)

*Figure 2: The redemption-code field sits below Add funds; check the success message and balance after redeeming.*

## Check transactions and missing credit

Use **Recent transactions** at the bottom of the wallet and check the type, amount, payment method, time, status and order number. For the full list click **View all records** or **Order history** at the top right. If an unfinished order offers **Continue payment**, resume the original order; if you have paid but credit has not arrived, do not pay again.

![Recent transactions column headings](/img/guides/wallet-records.png)

*Figure 3: Under Recent transactions, check type, amount, payment method, time, status and order number.*

| Situation | What to do |
| --- | --- |
| Payment cancelled or order expired | Check the original order status; restart only after confirming you have not paid. |
| Provider reports success but the wallet has not updated | Refresh Wallet and transactions; keep the order number, payment time and amount and contact support to verify. |
| Credit differs from expectations | Check the amount paid and estimated credit on the checkout page. Recharge is 1 CNY for 1 USD of credit. |
| Sufficient balance but requests fail | Check [key quota and group](/en/guides/api-keys); do not troubleshoot by recharging alone. |
| Balance shows a negative number | Normal. A recharge offsets the debt first; make calls once the balance is positive. |
| Still getting 402 after recharging | Check whether a previous long task has already consumed the balance; top up and retry. |
| Invalid or already-used redemption code | Check the input and source, and whether credit has already arrived; do not publish the full code. |

When a check is needed, contact support with the order number, time, amount and a redacted payment receipt. Hide card details and unrelated transactions.

## Next step

[Choose a model and group](/en/guides/models), then [create an API key](/en/guides/api-keys). For refunds, see [Refunds](/en/guides/invoices-refunds).
