---
sidebar_position: 2.8
sidebar_label: "Pass-through endpoints"
sidebar_custom_props:
  icon: ArrowLeftRight
description: "Send calls to your own public HTTP APIs (OCR, speech, in-house models) through the gateway, with Quilr keys, access controls, data-risk checks and logs."
console_path: []
aliases: [pass-through, passthrough, pass-through endpoint, passthrough provider, custom api, any http api, ocr api, speech api, in-house model, proxy api]
---

# Pass-through endpoints

A pass-through endpoint lets apps call an HTTP API that is not an LLM provider, such as an OCR service, a speech API or an in-house model, through the QuilrAI gateway. Callers use a Quilr key instead of the upstream API's own credentials, and every call gets the app's access controls, rate limits, data-risk checks and a log entry.

<StepFlow steps={[
  {
    label: "Your app",
    items: [
      "Calls /passthrough/<path>",
      "Sends its Quilr key",
    ],
  },
  {
    label: "QuilrAI gateway",
    items: [
      "Checks key, access, limits",
      "Scans the fields you choose",
      "Adds the upstream's credentials",
    ],
  },
  {
    label: "Your API",
    items: [
      "Public https:// endpoint",
      "Response returned as is ✓",
    ],
  },
]} />

## Before you start

:::warning Public endpoints only
The upstream API must be reachable on the public internet:

- Its address must start with `https://`.
- It must use a host name, such as `api.example.com`. IP addresses are not accepted.
- Private, internal and local addresses (for example `localhost` or `*.internal`) are not supported, and redirects are not followed.
:::

You also need any credentials the upstream API expects, such as its API key.

## What a pass-through app does and does not do

| Included | Not included |
|----------|--------------|
| Quilr key authentication, source IP and user access rules | Models, model routing and failover |
| The app's request rate and concurrency limits | Other providers in the same app |
| Data-risk checks on the request fields you list (block or redact) | Checks on the response |
| One log entry per call, with an optional flat cost | Response cache, token budgets and quotas |

## Create a pass-through app

1. Go to **Settings > AI Gateway > LLM Gateway** and click **Create App**.
2. Enter the **Application name**, then select **App-only credentials**.
3. Select the **Pass-through endpoint** tile.
4. Add one or more routes (see [Routes](#routes)).
5. Optional: set the headers, query parameters, timeout and cost (see [Headers and other settings](#headers-and-other-settings)).
6. Finish creating the app and copy its Quilr key.

To change the settings later, open the app and edit its provider under **Routes and headers**.

### Routes

Each route sends one path on the gateway to one upstream address.

| Field | What to enter |
|-------|---------------|
| **Path prefix** | The path callers use after `/passthrough`, for example `/ocr`. |
| **Target URL** | The upstream address, for example `https://api.example.com/v1`. No query string or `#` fragment. |
| **Methods** | The HTTP methods the route accepts: GET, POST, PUT, PATCH, DELETE. |
| **Fields to scan** | Optional. JSON fields in the request body to check for sensitive data before the call, one per line, such as `prompt` or `messages[].content`. Leave empty to scan nothing. |
| **Route cost per request (USD)** | Optional. Replaces the app's **Cost per request** for this route. |

When a request matches more than one route, the route with the longest path prefix wins.

### Headers and other settings

| Setting | What it does |
|---------|--------------|
| **Forwarded headers** | Caller headers sent to the upstream unchanged. `Content-Type` and `Accept` are always sent. The caller's Quilr key never is. |
| **Header mappings** | Sends a caller header to the upstream under a different name. |
| **Upstream headers** | Added to every call, for example the upstream API's own key. Values are stored encrypted and are not shown again. |
| **Default query parameters** | Added to every call. A parameter the caller sends itself takes priority. |
| **Timeout (seconds)** | 1 to 600 seconds. Default 60. |
| **Cost per request (USD)** | Optional. Logged as the cost of every call on a route without its own cost. |

## Call a pass-through endpoint

Send requests to your region's [gateway URL](../get-started/integration-guide#region) followed by `/passthrough`, the route's path prefix and the rest of the path. Use the app's Quilr key.

```bash
QUILR_GATEWAY_URL="https://guardrails.us.quilr.ai"   # your region's base URL
QUILR_API_KEY="sk-quilr-xxx"

curl "$QUILR_GATEWAY_URL/passthrough/ocr/extract?lang=en" \
  -H "Authorization: Bearer $QUILR_API_KEY" \
  -H "Content-Type: application/json" \
  --data '{"prompt": "Read this invoice"}'
```

With a route whose **Path prefix** is `/ocr` and **Target URL** is `https://api.example.com/v1`, the gateway calls:

```text
https://api.example.com/v1/extract?lang=en
```

The upstream's response, including its status code and streamed output, is returned to the caller as it arrives.

### When data-risk checks apply

If a route lists **Fields to scan** and the app has data-risk checks turned on:

- The request body must be JSON, up to 10 MB.
- A blocked request returns `400` and is not sent upstream.
- Redacted values are replaced in the body before it is sent.

Requests on routes without **Fields to scan** are forwarded without being read.

## Errors

| Status | Meaning |
|--------|---------|
| `401` / `403` | The key, identity, source IP or user access check failed. |
| `400` | The request was blocked by a data-risk check, or the body could not be scanned. |
| `413` | The body of a scanned route is larger than 10 MB. |
| `404` | No route matches the path. |
| `405` | The route does not accept this method. |
| `429` | The app's rate or concurrency limit was reached. |
| `502` | The upstream could not be reached or does not resolve to a public address. |
| `504` | The upstream did not answer within the timeout. |

Any other status comes from the upstream API itself.

## Monitor calls

Each call appears as one request in the app's activity logs, with the route, method, upstream host, status, response size and cost. Request and response bodies are not logged.
