---
title: "Playground Guide"
summary: "Try a model, group and API key straight from the browser: adjust parameters, manage chat history, generate or edit images, and see what the call really cost."
icon: flask-conical
sort: 7
---

# Playground guide

[Playground](https://YOUR_DOMAIN/dashboard/playground) lets you try enabled models in your browser. New users can start with [Your first AI chat](/en/start/beginner). Browser requests consume account credit; this is not a free testing endpoint.

## Select a model, group and key

1. Open the model picker, search for a model or group and inspect the model, group and reference prices in the results.
2. Check the selected group and restrictions. The same model may have different pricing and availability across groups.
3. Select an available key belonging to that group. If your keys belong elsewhere, explicitly switch or create a matching key as prompted. Creating a key does not automatically send a message.
4. Check account balance and key quota before sending. For similarly named keys, inspect the group and masked suffix.

If no models are available or sending is disabled, read the page's explanation and check [Model Plaza](/en/guides/models) rather than repeatedly creating keys.

![](/img/guides/playground-model-search.png)

*Check the group in the results, then select a matching key.*

## Text chat and settings

Start with a short question and wait for a complete reply before adjusting settings.

| Setting | Purpose |
| --- | --- |
| System prompt | Set conversation instructions such as language; save changes when editing an existing conversation |
| Maximum output tokens | Limit output length within the model's displayed range; this is not a spending cap |
| Temperature | Available only for supporting models; start with the default |
| Context usage | Monitor conversation length; history may be included and billed in later requests |

If the output limit cuts off a reply, use the offered continuation action. Start a new conversation for a different task or overly long history. Regeneration and continuation send new requests and may incur additional costs.

![](/img/guides/playground-parameters.png)

*Set output length within the allowed range; this is not a spending limit.*

## History and results

Open saved conversations from the history sidebar to inspect messages and charges. On mobile, use the history button to reveal it. Copy text with the copy control and use version controls where multiple responses exist.

Stopping generation does not erase usage already processed. After a disconnect or leaving the page, reopen history to inspect the run and result before deciding to resend.

## Image generation and editing {#image-generation-and-editing}

### 1. Choose an image model

Switch to **Image**, select an image model and group, then choose a matching key. This example uses `gpt-image-2.5-sunburst`; available models depend on the current catalog.

![Image workspace model and group selectors](/img/guides/playground-image-model.jpg)

*Choose an image model, then check the group and key.*

### 2. Describe the image and generate

Describe the subject, scene and style. Select an **Image aspect ratio** and click **Generate image**. For example:

> An orange kitten by a window, blue skies and green trees outside, warm watercolor illustration, no text.

![Image description, square aspect ratio and generate button](/img/guides/playground-image-prompt.jpg)

*Choose the image ratio; chat parameters are not needed.*

### 3. View and download

Inspect the completed image and click **Download image** below it. Cost and details appear below the result; actual settled charges apply.

![Generated watercolor kitten with edit and download controls](/img/guides/playground-image-result.jpg)

*Download the image or use it for another edit.*

### 4. Add a reference image for editing

Click **Edit this image** below a result to add it to the composer, or use **Add image** to upload your own PNG, JPEG or WebP file. Wait until the image is ready, then describe the changes:

> Change the view outside to a snowy winter day, keeping the orange kitten and watercolor style.

![Reference image thumbnail and editing instructions in the composer](/img/guides/playground-image-edit.jpg)

*Confirm the reference is attached before describing the changes.*

Click **Edit image** to submit the edit. Each generation or edit is a new request. Follow the upload controls’ count and size limits. If an existing result fails to load, retry loading it before generating again.

## Structured decisions

See the [Jev guide](/en/tools/jev) for a complete walkthrough with real screenshots.

When the selected model offers a decision workspace, enter the scenario state and questions. Use a built-in example to understand the fields before running. The result area exposes answers, request and response for checking structured output.

This workspace is not ordinary continuous chat. Business rules inside examples are not CDKAPI's actual refund or account policies. Runs are billed according to the model and actual usage.

## Inspect actual costs

Response details show usage, timing and costs. Wait for pending charges to settle. If cost is unavailable, check [Usage logs](/en/guides/usage); unavailable does not mean free.

**Success check**: a complete reply or image appears and the matching request can be reconciled in details or logs. Model-picker prices are reference rates; see [Pricing](/en/guides/pricing) for actual charging.

| Problem | Next step |
| --- | --- |
| Key and group mismatch | Explicitly select a matching key and confirm the model |
| Insufficient balance or quota | Check Wallet and key quota separately |
| Cannot send | Check service availability, parameter ranges, uploads and model capabilities |
| Unsure whether a disconnected run finished | Reopen its history and inspect status before retrying |
| Cost does not update | Check logs and [submit a ticket](/en/guides/support) with the request time |
