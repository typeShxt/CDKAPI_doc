---
title: "Routes"
summary: "Which Base URL each of the three CDKAPI protocols takes, where the address goes in your client, how to verify it, and how to diagnose an outdated endpoint."
icon: network
sort: 6
---

# Endpoints

CDKAPI offers two API routes. Choose according to your stability or latency needs, then configure your client’s Base URL for its protocol.

---

## API endpoint

### Cloudflare Enterprise route

**`https://cdkapi.com`**

Uses Cloudflare Enterprise for better global accessibility and stability. Recommended for users with higher stability requirements.

### Multi-node load-balanced route

**`https://cdkapi.com`**

Uses multi-node load balancing for faster responses. Recommended for latency-sensitive workloads.

---

![Live endpoint list showing the cdkapi.com load-balanced route and cdkapi.com Cloudflare route](/img/guides/endpoints-cloudflare-load-balancing.png)

*Copy the BASE\_URL for your chosen route, then follow your client’s configuration guide.*

## Base URL Configuration

Both routes use the same path rules. The examples below use the tutorial default, `https://cdkapi.com`. For the Cloudflare Enterprise route, replace the hostname with `https://cdkapi.com`, preserving `/v1` or the specific request path.

| Protocol | BASE\_URL | Clients |
| --- | --- | --- |
| Anthropic / Gemini | `https://cdkapi.com` | Claude Code, Gemini CLI |
| OpenAI-compatible | `https://cdkapi.com/v1` | Codex, Grok Build |

::: info
See the setup guide for your client for configuration examples. API request paths, such as `/v1/images/generations`, stay the same.
:::

---

## Configuration Tips

1. **Update existing configurations**: Replace the old API host with your chosen endpoint from the table above, keeping any `/v1` suffix or request path required by your client.
2. **Check the protocol**: Claude Code and Gemini CLI use the root URL. Codex requires `/v1` in its Base URL; follow the dedicated guide for clients that append paths automatically.
3. **When using a proxy**: Add your chosen endpoint's hostname to your proxy whitelist, or disable the proxy for a direct connection.

## Where to enter the URL

Copy an API hostname from the dashboard [Overview page (API Info panel)](https://cdkapi.com/dashboard/overview) or the route table above. `https://cdkapi.com/dashboard/overview` is the management website, not an API endpoint.

Distinguish the API root, a client's Base URL and a complete request URL:

| Purpose | Example |
| --- | --- |
| API root | `https://cdkapi.com` |
| OpenAI SDK / Codex Base URL | `https://cdkapi.com/v1` |
| Complete Chat Completions URL | `https://cdkapi.com/v1/chat/completions` |
| Complete Responses URL | `https://cdkapi.com/v1/responses` |
| Complete Anthropic Messages URL | `https://cdkapi.com/v1/messages` |

curl needs the complete request URL. Clients follow their own field rules. Cherry Studio's current custom-provider form appends paths; enter the root and check its request preview. See [Cherry Studio](/en/tools/cherry-studio).

**Incorrect examples**: `/v1/v1/chat/completions` repeats the version prefix; `/v1/chat/completions/chat/completions` treats a complete path as a Base URL. Inspect the final request URL where the client exposes it.

## Update an old endpoint

1. Record the current provider, protocol and URL so you can restore them.
2. Replace the hostname in the same provider configuration, preserving the required `/v1` or other protocol path. Changing routes does not require a new key or model.
3. Save and restart the CLI or open a new client session.
4. Send a short request and verify it in [Usage logs](/en/guides/usage). This can incur a charge.
5. If it fails, record the error and time rather than retrying continuously.

Changing the entry point does not fix model permissions, balance or an invalid key. If using a proxy, inspect its rules for the hostname and use a working network path.

## Diagnose by error type

| Symptom | Check first |
| --- | --- |
| DNS, TLS or connection timeout | Hostname, network, proxy and route; keep certificate validation enabled |
| 401 | Complete, enabled CDKAPI key; switching routes does not repair credentials |
| 403 or unavailable model | Group, model ID, region or client restrictions; read the actual error |
| 404 | Repeated paths, wrong protocol or model routing; do not assume a network failure |
| 429 | Request rate or capacity; follow the response guidance and retry after a delay |
| 5xx | Save time and request identifier, check service status and use bounded retries or a ticket |

Opening the API root in a browser is not a chat test. API requests usually need the correct method, authentication and body. A reachable root does not prove a model request works.
