---
title: "Tickets & Status"
summary: "Check the CDKAPI status page to rule out a platform incident, submit a ticket with the error, timestamp and redacted screenshots, then follow the replies."
icon: life-buoy
sort: 9
---

# Tickets and service status

For failed requests, first check keys, balance, model and route using [Usage troubleshooting](/en/guides/usage). Use [Tickets](https://YOUR_DOMAIN/dashboard/tickets) for account, order or request issues requiring support.

## Check status first

Open [Service Status](https://YOUR_DOMAIN/dashboard/service-status) and inspect affected services, status descriptions and update time. Also check your actual model and group in [Model Plaza](https://YOUR_DOMAIN/dashboard/model-plaza).

A healthy status does not guarantee every request succeeds; an incident does not imply all models are unavailable. Match the model, group and error time. If status data fails to load, do not interpret missing or stale data as healthy.

![](/img/guides/service-status.png)

*Check the group status, observation period and incident details; this image is not an availability guarantee.*

## Submit a useful ticket

1. Sign in, open Tickets and choose create ticket.
2. Select Account, Billing, API, Issue or Other, and enter a concise title such as “Codex requests return 401”.
3. Describe expected and actual behavior plus attempted fixes. For request failures, include time and timezone, client version, model ID, route and exact error text.
4. For an order issue, include its number, payment time and the missing credit or amount discrepancy. Do not provide complete card details or payment passwords.
5. Redact complete API keys, login credentials and unrelated private conversations from attachments. Follow the upload control's type and size limits and wait for uploads to finish.
6. Complete the verification requested by the page and submit. On failure, preserve your draft and address the specific error rather than creating duplicate tickets.

Use this template:

```
Summary:
Time and timezone:
Client and version:
Model ID / group:
API route (no key):
Expected result:
Actual result / error text:
Attempted fixes:
Request identifier or order number, if available:
```

**Success check**: the new ticket appears in the list and its details contain your text and attachments. Clicking Submit alone does not prove success.

## Follow replies

Filter the list by status or category and open the ticket to read replies and the latest reply time. Add further evidence to the same ticket to preserve context. Refresh its details to retrieve updates.

| Status | Next step |
| --- | --- |
| open | Submission is recorded; watch for a reply |
| in\_progress | Read support's questions and provide missing details |
| resolved | Verify the suggested solution |
| closed | The details no longer offer a reply field; create a new ticket referencing the old number if help is still needed |

Close the ticket after verifying resolution. Priority labels are not promised response times; support manages priority and processing status.

## Cannot sign in or open Tickets

Follow [Account access](/en/guides/account) first. If the dashboard remains inaccessible, use [support channels](/en/faq/general#pre-sales-and-after-sales-support) and explain that you cannot submit a ticket. Do not post full keys or payment credentials in public groups.
