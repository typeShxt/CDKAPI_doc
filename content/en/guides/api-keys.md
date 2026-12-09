---
title: "API Key Management"
summary: "Create and copy a CDKAPI API key, pick a group and quota ceiling for Claude Code, Codex and Gemini, and disable, restore or replace an exposed credential."
icon: key-round
sort: 4
---

# API key management

Prepare your [account credit](/en/guides/wallet) and choose a [model and group](/en/guides/models). An API key authenticates client requests; it is not your website password.

## Create a key

1. Open [API Keys](https://YOUR_DOMAIN/dashboard/keys) and click Create Key.
2. Give it a recognizable name such as `my-editor`. Separate clients can use separate keys.
3. Check the quota setting. The current form defaults to Unlimited; uncheck it and enter a ceiling if you want a key spending limit.
4. Search for a model or group, read its protocol, client restrictions, usage conditions and cost, then select one group.
5. Review the selection and create the key. Use Copy in the success dialog or key list to obtain it.

**Success check:** the key appears in the list with the intended group and is enabled. You must select a group before creating it.

![CDKAPI key creation form with name, quota and group selection](/img/guides/create-api-key.jpg)

*Figure 1: Name the key, check its quota and choose a group before creating it.*

### Review the selected group

Selecting a group reveals its protocol, usage conditions and multiplier on the right, with the current selection at the bottom. Confirm client compatibility and usage restrictions before creating the key. The screenshot illustrates selection, not a group recommendation.

![Selected group with protocol, usage restrictions and multiplier](/img/guides/key-group.jpg)

*Figure 2: The highlighted row, detail panel and bottom selection should agree.*

## Copy into a client

Paste the key into the client's API Key field, then set the API address and model using that client's guide. The website login URL is not a Base URL, and example placeholders are not real keys.

Send a short test message and check [usage logs](/en/guides/usage) after a normal reply. Choose an installation guide from [Quick Start](/en/start/quick-start).

## Edit the group and quota

Use Edit on the key card to change its name, quota or group. Each key binds to one group. After a switch, new requests use the new group's model range and pricing; the client's previous model or protocol may no longer match.

The quota is a cumulative spending ceiling, not a per-request budget or a recharge action. Review used credit before setting a limit. Unlimited keys still depend on account balance.

**Success check:** the card shows the saved settings. After a group switch, check the client's model and protocol again.

![Quota input enabled after unchecking Unlimited](/img/guides/key-quota.jpg)

*Figure 3: Uncheck Unlimited to edit the ceiling. The displayed 10 is a form example, not free credit.*

## Disable, restore or replace a key

- To pause use, select Disable in the card's actions menu. Select Enable when you need it again.
- To retire a key, migrate every client before deleting it. Deletion is not a pause control.
- If a key may be exposed, disable it immediately, create a replacement, update all clients, and review unexpected usage. Delete the old key after migration.

Never include full keys in screenshots, tickets, chats or public code. Avoid surrounding spaces when pasting; share only redacted identifiers when reporting errors.

## Troubleshooting

| Situation | What to do |
| --- | --- |
| Cannot create a key | Check the name, quota, group and page error. Check Wallet if balance is insufficient. |
| Missing or unavailable group | Edit the key and select an available group supporting your model. |
| Key quota exhausted | Check used quota, ceiling and account balance. Raising the ceiling does not recharge the account. |
| 401 / Invalid API Key | Check for incomplete copying, spaces, an old key, or a disabled/deleted key. |
| Failure after switching groups | Check the new group's protocol, models and client restrictions. |

## Next step

Use the [Beginner Guide](/en/start/beginner) for a web conversation, or configure your client and verify requests with [Usage and troubleshooting](/en/guides/usage).
