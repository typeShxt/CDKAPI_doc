---
title: "API Key Management"
seoTitle: "API Key Management: Create, Group and Quota Settings | CDKAPI"
summary: "Create and copy a CDKAPI API key, pick a group and quota ceiling for Claude Code, Codex and Gemini, and disable, restore or replace an exposed credential."
keywords: "api key, cdkapi api key, claude code api key, api key management"
icon: key-round
sort: 4
---

# API key management

Prepare your [account credit](/en/guides/wallet) and choose a [model and group](/en/guides/models). An API key authenticates client requests; it is not your website password.

## Create a key

1. Open [API Keys](https://cdkapi.com/keys) and click Create API Key.
2. Pick a scope: Model only for model calls, Data query only for data endpoints.
3. Give it a name such as `my-editor`. Separate clients can use separate keys, which makes failures easier to trace.
4. Choose a group. Each option shows its multiplier and what it is for; leave the default if unsure.
5. Set an expiry if you need one. Unlimited quota is on by default; turn it off to enter a ceiling.
6. Expand Advanced settings to restrict models, allowlist IPs, or create several keys at once.
7. Click Create Key, then copy it from the dialog or the list.

**Success check:** the key appears in the list with the right scope, group and status. The name is the only required field.

The list shows name, key, status, quota (￥), group, IP restrictions, created time and expiry. The quota is shown in CNY and is a ceiling separate from your account balance. Empty IP restrictions or expiry means no limit.

![CDKAPI key creation dialog with scope, name, group, expiry and quota](/img/guides/create-api-key.png)

*Figure 1: Scope, name, group, expiry and unlimited quota all live in one dialog.*

### Choosing a group

Each option in the dropdown shows its multiplier and a short description, such as "CCMAX 1.75x, recommended for Claude Code". The group decides which models the key can reach; the multiplier decides the price. Leave the default if unsure — you can change it later.

![Key group dropdown with multiplier and purpose for each group](/img/guides/key-group.png)

*Figure 2: The dropdown lists the multiplier and purpose of each group.*

## Copy into a client

Paste the key into the client's API Key field, then set the API address and model using that client's guide. The website login URL is not a Base URL, and example placeholders are not real keys.

Send a short test message and check [usage logs](/en/guides/usage) after a normal reply. Choose an installation guide from [Quick Start](/en/start/quick-start).

## Edit the group and quota

Use Edit on the key card to change its name, quota or group. Each key binds to one group. After a switch, new requests use the new group's model range and pricing; the client's previous model or protocol may no longer match.

The quota is a cumulative spending ceiling, not a per-request budget or a recharge action. Review used credit before setting a limit. Keys still depend on account balance even with a ceiling set.

**Success check:** the card shows the saved settings. After a group switch, check the client's model and protocol again.

## Disable, restore or replace a key

- To pause use, select Disable in the card's actions menu. Select Enable when you need it again.
- To retire a key, migrate every client before deleting it. Deletion is not a pause control.
- If a key may be exposed, disable it immediately, create a replacement, update all clients, and review unexpected usage. Delete the old key after migration.

Never include full keys in screenshots, support chats, group chats or public code. Avoid surrounding spaces when copying; share only redacted identifiers when reporting errors.

## Troubleshooting

| Situation | What to do |
| --- | --- |
| Cannot create a key | Check the name, quota, group and page error. Check Wallet if balance is insufficient. |
| Missing or unavailable group | Edit the key and select an available group supporting your model. |
| Key quota exhausted | Check used quota, ceiling and account balance. Raising the ceiling does not recharge the account. |
| 401 / Invalid API Key | Check for incomplete copying, spaces, an old key, or a disabled/deleted key. |
| Failure after switching groups | Check the new group's protocol, models and client restrictions. |

## Next step

Follow the [Beginner Guide](/en/start/beginner) to send your first message from Cherry Studio, or configure your client and verify requests with [Usage and troubleshooting](/en/guides/usage).
