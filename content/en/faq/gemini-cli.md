---
title: "Gemini CLI"
seoTitle: "Gemini CLI FAQ: Connection and Auth Issues"
summary: "Diagnose Gemini CLI connection failures, authentication errors, model names that do not match and settings that never take effect, plus billing notes."
keywords: "gemini cli errors, gemini cli faq"
icon: brands/gemini-color.svg
sort: 3
---

# Gemini CLI FAQ

Here are common questions and solutions when using Gemini CLI.

For help, choose a channel under [pre-sales and after-sales support](/en/faq/general#pre-sales-and-after-sales-support).

::: info
### Base URL and routes {.ignore-header}

The examples use the API endpoint `https://www.cdkapi.com`. Keep any request path when switching routes. See [API endpoints and Base URL configuration](/en/guides/endpoints).
:::

---

## Usage Tips

::: details What to do if Gemini CLI usage experience is poor?
Gemini CLI currently has some usage issues, such as inability to properly call models or paste images. If you encounter problems, suggestions:

1. Use third-party VSCode extensions like **Roo Code** as an alternative
2. If using Roo Code, select `OpenAI Response` request format
:::

::: details Which Gemini models are supported?
The [Gemini CLI setup guide](/en/cli/gemini-cli) uses `gemini-4-argon` as its example. You can choose another currently available Gemini model in [Model Plaza](https://cdkapi.com/pricing) and put its exact ID in `GEMINI_MODEL`. Confirm that your key’s group supports both the model and the Gemini protocol; a public catalog listing does not grant access to every key.
:::

---

## Configuration Issues

::: details What to do if model doesn't exist error appears?
1. Check if `GEMINI_MODEL` in `.env` file is correct
2. Confirm model name is spelled correctly
3. Confirm the model is available in CDKAPI console
:::

::: details What to do if no available channel error appears?
1. Check if API Key is correct
2. Confirm account balance is sufficient
3. Check if `GOOGLE_GEMINI_BASE_URL` is set correctly
:::

::: details What to do if API Key configuration doesn't take effect?
1. Confirm `.env` file is in the correct location (`~/.gemini/.env`)
2. Confirm `selectedType` in `settings.json` is set to `gemini-api-key`
3. Restart the terminal and try again
:::

---

## Other Issues

::: details What to do if Gemini model doesn't have internet access?
Gemini models typically don't have built-in internet capabilities. If you need internet access:

1. Use MCP tools to extend internet capabilities
2. Manually copy web content into the conversation
:::

::: details What to do about connection timeout?
1. Check if network connection is normal
2. Confirm `GOOGLE_GEMINI_BASE_URL` matches the root URL of your selected route, such as `https://www.cdkapi.com` for Mainland China
3. If using a proxy, ensure proxy configuration is correct
:::
