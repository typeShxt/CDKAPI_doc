---
title: "Endpoints"
seoTitle: "API Endpoints and Base URL Configuration | CDKAPI"
summary: "CDKAPI API endpoint reference: the Base URL for each protocol—Claude, OpenAI and Gemini—and how to troubleshoot an outdated address."
keywords: "api endpoint, base url, api proxy, api gateway url"
icon: network
sort: 6
---

# Endpoints

CDKAPI provides one API route. Configure the Base URL for the protocol your client uses.

---

## API addresses

| Node | Address | Purpose |
| --- | --- | --- |
| **Recommended** | `https://www.cdkapi.com` | Globally available, Cloudflare route |
| **CDN node** | `https://api.cdk.rest` | CDN-optimized accelerated route |

Both nodes share the same keys and groups; when switching, only the domain changes and path rules stay the same.

## Base URL configuration

Different protocols use different paths, shown here with `https://www.cdkapi.com`:

| Protocol | BASE\_URL | Clients |
| --- | --- | --- |
| Anthropic / Gemini | `https://www.cdkapi.com` | Claude Code, Gemini CLI |
| OpenAI-compatible | `https://www.cdkapi.com/v1` | Codex, Grok Build |

::: info
See the matching setup guide for client configuration examples. API request paths, such as `/v1/images/generations`, stay the same.
:::

---

## Configuration tips

1. **Update old configurations**: replace the old API domain with the endpoint you choose from the table above, keeping the `/v1` or specific request path your client needs.
2. **Check the protocol**: Claude Code and Gemini CLI use the root address; the Codex Base URL needs `/v1`; for clients that append paths automatically, follow their guide.
3. **When using a proxy**: add the chosen endpoint's domain to your proxy allowlist, or disable the proxy for a direct connection.

## Entering and verifying the address

Copy from **API info** on the console [Overview page](https://cdkapi.com/dashboard/overview) or from the API addresses above.

| Purpose | Example address |
| --- | --- |
| API root | `https://www.cdkapi.com` |
| OpenAI SDK / Codex Base URL | `https://www.cdkapi.com/v1` |
| Complete Chat Completions URL | `https://www.cdkapi.com/v1/chat/completions` |
| Complete Responses URL | `https://www.cdkapi.com/v1/responses` |
| Complete Anthropic Messages URL | `https://www.cdkapi.com/v1/messages` |

With curl, enter the complete request URL; with a client, follow its field rules. Cherry Studio's current custom-provider form appends paths; enter the root address and check the request preview. See [Cherry Studio](/en/tools/cherry-studio).

**Incorrect examples**: `/v1/v1/chat/completions` repeats the version prefix; `/v1/chat/completions/chat/completions` treats a complete path as a Base URL. Do not just check the input field; inspect the final request URL where the client exposes it.

## Updating an old address

1. Record the current provider, protocol and address so you can restore them.
2. Replace the domain in the same provider configuration, preserving the correct `/v1` or other protocol path. Keys and models do not need to be recreated because the address changed.
3. Save the configuration, restart the CLI or open a new client session.
4. Send a short request and confirm success in [Usage logs](/en/guides/usage). That request may be billed.
5. If it still fails, record the error and time and avoid continuous retries.

Changing the address only changes the entry point; it does not fix model permissions, balance or an invalid key. If using a proxy, check the proxy rules for that domain and choose a path that actually connects.

## Troubleshoot by error type

| Symptom | Check first |
| --- | --- |
| DNS, TLS or connection timeout | Domain spelling, local network and proxy; do not disable certificate validation |
| 401 | Whether the key is complete, enabled and a CDKAPI key; changing the address cannot fix a wrong key |
| 403 or model unavailable | Group, model ID, region or client restrictions; read the actual error text |
| 404 | Repeated paths, wrong protocol or model routing; do not treat it as a network issue |
| 429 | Request rate or service capacity; follow the returned guidance and retry after a delay |
| 5xx | Save the time and request identifier, check service status, retry a limited number of times later or contact support |

Opening the API root in a browser returning no chat output is normal; API endpoints usually need the correct method, authentication and body. A reachable root does not prove model requests succeed.

Full request examples per protocol: [OpenAI-compatible API](/en/ai-api/openai), [Claude API](/en/ai-api/claude), [Gemini API](/en/ai-api/gemini).
