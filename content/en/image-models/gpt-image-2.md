---
title: "gpt-image-2 (OpenAI)"
summary: "Three ways to generate and edit images with gpt-image-2 — the CDKAPI website, Cherry Studio or the Images API — with screenshots, parameters and billing."
icon: brands/openai.svg
sort: 0
---

# gpt-image-2 guide

Use `gpt-image-2` to generate images from text or edit a reference image. It works for illustrations, poster assets and product imagery. Choose one of three workflows:

| Method | Best for |
| --- | --- |
| Website Playground | Generate and edit without installing software |
| Cherry Studio | Manage prompts and images in a desktop client |
| Direct API | Add image generation to applications and workflows |

## Before you start

Prepare a [CDKAPI API key](/en/guides/api-keys) with access to your image model and sufficient balance/quota. Check current models and groups in [Model Plaza](https://cdkapi.com/dashboard/model-plaza).

**API root:** `https://cdkapi.com`. Replace the non-working example `sk-user-example` with your own key.

## Option 1: use the website

### 1. Select an image model

Open [Playground](https://cdkapi.com/dashboard/playground?workspace=image), switch to **Image**, choose `gpt-image-2` or another image model available to your group, then select a matching key. The screenshots demonstrate the related `gpt-image-2.5-sunburst` model.

![Website image model and group selectors](/img/guides/playground-image-model.jpg)

*Check the model, group and key.*

### 2. Describe and generate

Enter a prompt, choose an aspect ratio and click **Generate image**. For example:

> An orange kitten by a window, blue skies and green trees outside, warm watercolor illustration, no text.

![Website image prompt, aspect ratio and generate button](/img/guides/playground-image-prompt.jpg)

*Describe the subject, scene and style.*

### 3. Download or edit

Click **Download image** after generation. Use **Edit this image** to reuse the result, or **Add image** to upload your own reference. Describe the changes and click **Edit image**.

![Generated watercolor kitten and download controls](/img/guides/playground-image-result.jpg)

*Download, check cost or edit the completed result.*

![Reference image and winter-scene editing instructions](/img/guides/playground-image-edit.jpg)

*Example: change the outdoors to a snowy winter day while preserving the kitten and watercolor style.*

See the [Playground guide](/en/guides/playground#image-generation-and-editing) for more details.

## Option 2: use Cherry Studio

### 1. Configure an image provider

Open **Settings → Model services → New API**, configure the fields below and enable the provider:

| Field | Value |
| --- | --- |
| API URL | `https://cdkapi.com/v1` |
| API key | Your image-group key, such as `sk-user-example` |

![New API provider URL, key and model sync control](/img/gpt-image-2/cherry-provider.jpg)

*This New API configuration uses a URL ending in /v1.*

### 2. Sync image models

Click **Sync models**, search for `gpt-image-2` and add the models you need. Already-added models show a remove control; do not add them again.

![Image models fetched from the configured API](/img/gpt-image-2/cherry-models.jpg)

*Fetch the list first, then select a model available to your key.*

If sync fails, check the URL and key. Use **Add model manually** only when needed, enter the full model ID and select **Image generation (OpenAI)** as its purpose/endpoint type. Image generation uses the Images API. See the [Cherry Studio chat guide](/en/tools/cherry-studio) for GPT text-chat Responses configuration.

### 3. Generate in the painting workspace

Return to the main window and open **Painting → New image**. Select **gpt-image-2 | New API** below the composer, adjust count/size in settings, enter your prompt and send.

![Cherry painting composer with gpt-image-2, dimensions and prompt](/img/gpt-image-2/cherry-compose.jpg)

*Use the painting workspace and your configured provider.*

Preview and zoom the result. This version shows a documents-only attachment control for this model. To edit a reference image, use the website workflow above or the API edit endpoint below.

![Watercolor kitten generated with gpt-image-2 in Cherry Studio](/img/gpt-image-2/cherry-result.jpg)

*After receiving the image, check the actual charge in CDKAPI Usage analytics.*

## Option 3: call the API

These examples use `gpt-image-2`. For another model, use the complete ID returned by the model list or Model Plaza.

| Action | URL | Format |
| --- | --- | --- |
| Generate | `https://cdkapi.com/v1/images/generations` | JSON |
| Edit | `https://cdkapi.com/v1/images/edits` | multipart/form-data |

### 1. Generate

Save as `image-request.json`:

```json
{
  "model": "gpt-image-2",
  "prompt": "An orange kitten by a window, warm watercolor illustration, no text.",
  "n": 1,
  "size": "1024x1024"
}
```

Run in the file’s directory with your own key. In Windows PowerShell use `curl.exe` instead of `curl`.

```bash
curl --fail-with-body https://cdkapi.com/v1/images/generations -H "Authorization: Bearer sk-user-example" -H "Content-Type: application/json" --data-binary @image-request.json -o image-response.json
```

### 2. Save the returned image

A successful response includes Base64 image data in `data[0].b64_json`. With Python 3 installed, save this as `save-image.py`:

```
import base64
import json
from pathlib import Path

response = json.loads(Path("image-response.json").read_text(encoding="utf-8"))
if response.get("error"):
    raise SystemExit(response["error"])
Path("result.png").write_bytes(base64.b64decode(response["data"][0]["b64_json"]))
print("Saved result.png")
```

Run `python3 save-image.py` (or `py save-image.py` on Windows), then open `result.png`.

### 3. Edit an existing image

Put your source image at `cat.png` in the current directory and run:

```bash
curl --fail-with-body https://cdkapi.com/v1/images/edits -H "Authorization: Bearer sk-user-example" -F "model=gpt-image-2" -F "[email protected]" -F "prompt=Change the outdoors to a snowy winter day, preserving the orange kitten and watercolor style" -F "n=1" -F "size=1024x1024" -o image-response.json
```

Let curl set the multipart `Content-Type` automatically. After success, run `save-image.py` again. It overwrites `result.png`; rename any result you want to retain first.

## Usage and troubleshooting

All three methods consume account credit. Check the model, time and actual charge in [Usage analytics](https://cdkapi.com/dashboard/analytics). See [pricing](/en/guides/pricing).

| Issue | Action |
| --- | --- |
| Missing model or access denied | Check the image group/key and sync models again |
| Cherry sends a chat request | Use Painting and check the model’s image-generation purpose |
| 404 | Check the Images path and avoid duplicate `/v1` prefixes |
| Upload fails | Check format, file size and the displayed limits |
| Request interrupted | Inspect history and usage before retrying; regeneration is a new request |
