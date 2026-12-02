---
sidebar_position: 2
sidebar_label: "Alerts"
sidebar_custom_props:
  icon: Activity
description: "Set up channels and rules in MCP Gateway Alerts to get notified when an MCP server is unhealthy, its tool calls fail, or its tools change."
console_path: [/settings/mcp-gateway/alerts, /settings/mcp-gateway/alerts/rules, /settings/mcp-gateway/alerts/channels, /settings/mcp-gateway/alerts/activity]
aliases: [MCP alerts, server health, health check, MCP alert rules, MCP alert channels, tool call failures, tool change alerts, webhook signature]
---

# Alerts

Updated on 2 December 2026.

**MCP Gateway > Alerts** tells you when an MCP server stops working, when its tool calls fail, and when its tools change. You set up where alerts go once, then choose what to watch.

Alerts has two building blocks:

| Block | What it is |
|-------|------------|
| **Channels** | Where alerts are sent: **Slack**, **webhook** or **email**. Any channel works for any alert type. |
| **Rules** | What to watch. A rule has an alert type, the servers it covers, and the channels that hear about it. |

The page also has an **Activity** tab that lists every alert and its result for each channel.

![MCP Gateway Alerts with summary tiles and the Rules tab listing four rules, what each covers, its channels and status](/img/mcp-gateway/ui/alerts-rules.png)

MCP Gateway alerts work the same way as [LLM Gateway alerts](../../llm-gateway/monitor/alerts), with the same webhook format. The two gateways do not share channels or rules, so set them up on each page.

## Get started

1. Open **Settings > AI Gateway > MCP Gateway > Alerts > Channels** and select **New channel**. Select **Send test** to check it.
2. Open **Rules** and select **New rule**. Pick what to watch, the servers and one or more channels.
3. Open **Activity** to see the alerts that were sent.

![Channels tab with a Slack, a signed webhook and an email channel, each with its status and Enable switch](/img/mcp-gateway/ui/alerts-channels.png)

The tiles at the top show the number of rules, how many are **Firing**, **Servers healthy**, channels, and **Alerts sent** in the last 7 days.

To open Alerts you need MCP Gateway configuration read access. To change it you need MCP Gateway configuration update access. See [Permissions](#permissions).

## Server health checks

The gateway checks every MCP server about every 5 minutes, even when no rule exists. A check does three things:

- It connects to the server with the credential the gateway would use for a real call.
- For a server that signs in with OAuth, it also checks that the sign-in service answers.
- For a server behind a remote connector, it checks that the connector is online.

Each server card shows the result on its **Health check** line, with the time of the last check:

| Card shows | Meaning |
|------------|---------|
| **Reachable** | The last check passed. |
| **Not reachable** | The gateway could not connect to the server. |
| **Not answering** | The server did not answer in time. |
| **Sign-in failing** | The server or its sign-in service refused the gateway's credential. |
| **Answering with errors** | The server answered with a server error. |
| **Connector offline** | The remote connector for this server is not connected. |
| **Can't be checked** | The gateway has no credential it can use to check this server right now. |

A server changes between healthy and unhealthy only when two checks in a row agree, about one minute apart. One slow answer does not raise an alert.

## Alert types

Each type has defaults, so you can save a rule without changing anything except its servers and channels.

![New rule panel for a Server health rule with its settings, All servers selected and one channel ticked](/img/mcp-gateway/ui/alerts-new-rule.png)

### Server health

The gateway's own check cannot reach a server, cannot sign in to it, or gets errors back.

| Setting | Default | Range |
|---------|---------|-------|
| **Alert on** | All five failure types | One or more |
| **Down for at least** | 0 minutes | 0 to 1440 |
| **Tell me when it recovers** | On | On or off |

With **Down for at least** set to 0, the alert is sent as soon as two checks in a row fail.

You get one alert for one outage. Later failed checks stay silent. When the server passes two checks in a row, you get one recovery message.

Example: GitHub stops answering at 10:00. The on-call channel gets **GitHub is not answering** at about 10:01, and **GitHub has recovered** once it is back.

### Tool call failures

Too many tool calls to a server are failing.

| Setting | Default | Range |
|---------|---------|-------|
| **Failure rate above** | 10% | 1 to 100 |
| **Over** | 15 minutes | 5 to 1440 |
| **With at least** | 20 calls | 1 to 100000 |
| **Repeat every** | 60 minutes | 0 to 1440 |
| **Count errors returned by the tool itself** | Off | On or off |
| **Tell me when it recovers** | On | On or off |

A failed call is one the server did not answer. Turn on **Count errors returned by the tool itself** to also count calls where the tool answered with an error.

Calls that stop before they reach the server are not counted. Examples: a call blocked by a policy or guardrail, a user who has not signed in, or a tool the user cannot see.

Set **Repeat every** to 0 to send the alert once and not repeat it.

Example: alert when more than 10% of tool calls to Jira fail over 15 minutes, once at least 20 calls came in.

### New tools waiting

A server has new tools held for admin approval. This type has no settings. See [Tool change watch](../protect/tool-change-watch) for how tools are held and approved.

### Tool changes

Tools are added, removed or changed on a server.

| Setting | Default | Range |
|---------|---------|-------|
| **Alert on** | Tools added, Tools removed, Tools changed | One or more |

:::note Tool change emails
If you already added email addresses under **Tool updates** for tool change emails, that list keeps sending. A **Tool changes** rule on an email channel with the same addresses sends a second email for the same change. Use one of the two.
:::

## Choose which servers a rule covers

| Scope | Covers |
|-------|--------|
| **All servers** | Every server, including servers you add later. |
| **Picked servers** | Only the servers you pick. |

## Avoid too many alerts

- **One alert for one outage.** A server health alert is sent once when the server becomes unhealthy and once when it recovers.
- **Repeats.** While tool calls keep failing, repeat alerts are spaced by **Repeat every**. A repeat alert's title says the calls are still failing.
- **Not enough tool calls.** A tool call failure rule does not alert until the server has at least the number of calls you set. It also never claims a recovery without enough calls to check. A rule in that state shows **Firing · not enough tool calls to re-check**. It is checked again once there are enough calls.
- **A server that can't be checked.** If an unhealthy server can no longer be checked, its alert stays open for up to 6 hours instead of closing and firing again.

## Turn a rule or channel off

Every rule and channel has an **Enable** switch in its table. New rules and channels start on. Quilr asks you to confirm before it changes anything.

- **Disable a rule:** no alerts are sent for it until you enable it again. Anything it had open is cleared.
- **Enable a rule:** it is checked again within about a minute.
- **Disable a channel:** no alerts are sent to it until you enable it again. If an alert opens while every channel of its rule is off, it is sent once a channel is on again, if the problem is still there.

If someone else changed the rule or channel since you opened it, the change is not saved. Reload to see the latest version, then try again.

## Delivery

Alerts are queued and sent to each channel. If a send fails, Quilr tries again after 1 minute, 5 minutes, 30 minutes and 2 hours. That is 5 attempts in all. A reply that says the request itself is wrong (most 4xx errors) fails at once and is not retried. Timeouts (408) and rate limits (429) are retried.

| Tool | What it does |
|------|--------------|
| **Send test** | Sends a test alert to one channel now. You can send 5 tests per channel in 10 minutes. |
| **Activity** tab | Lists each alert with its rule and the result for each channel. Filter by **Rule** or **Type**. |

Slack channels need an incoming webhook URL on `hooks.slack.com`. Webhook channels need an `https` URL.

Webhook URLs and signing secrets are encrypted. After you save, a URL is shown only as its host. To change a URL, enter it again.

**Activity** keeps alerts for 400 days.

![Activity tab listing breach, warning and recovered alerts with the rule and the result for each channel](/img/mcp-gateway/ui/alerts-activity.png)

:::note Email
If email is not set up for your deployment, email deliveries show **Email unavailable**. Use Slack or a webhook instead.
:::

## Webhook payload

A webhook channel receives a JSON `POST`. Slack channels get a formatted Slack message instead. Email channels get a short email with the same facts.

```json
{
  "schema_version": "1",
  "source": "mcp_gateway",
  "event_id": "evt_3b9f6c1a2d4e5f60",
  "delivery_id": "dlv_8a1c0e7b5d2f4963",
  "type": "server_health",
  "kind": "breach",
  "severity": "critical",
  "tenant_id": "acme",
  "rules": [{ "id": "rul_2d10a4c6e8", "name": "Production servers" }],
  "subject": { "server_id": "9f2c...", "server_name": "GitHub" },
  "text": "The server did not answer in 20 seconds.",
  "data": {
    "failure_type": "timeout",
    "http_status": null,
    "detected_at": "2026-12-02T04:31:00+00:00",
    "last_healthy_at": "2026-12-02T04:25:00+00:00"
  },
  "occurred_at": "2026-12-02T04:32:00+00:00"
}
```

| Field | Meaning |
|-------|---------|
| `source` | Always `mcp_gateway`. LLM Gateway alerts use the same format, so one receiver can handle both. |
| `type` | `server_health`, `tool_failure_rate`, `tools_waiting` or `tool_changes`. |
| `kind` | `breach`, `repeat`, `recovery`, `warning` or `test`. Tool alerts use `warning`. |
| `severity` | `critical`, `warning` or `info`. |
| `event_id` | Same for every channel that gets this alert. |
| `delivery_id` | Unique for each send to one channel. Retries keep the same value. |
| `data` | Details that depend on the alert type. |

The request also has the headers `X-Quilr-Event-Id` and `X-Quilr-Delivery-Id`.

### Verify the signature

Signing is optional. Turn on **Sign each alert** on the webhook channel. Quilr shows the signing secret once. Copy it then.

Each signed request has this header:

```
X-Quilr-Signature: t=<unix>,v1=<hex>
```

`<hex>` is `HMAC_SHA256(secret, "<t>.<body>")`, where `<body>` is the raw request body, exactly as received. Check the signature before you parse the JSON. Reject old timestamps to stop replays.

The signature is the same as for LLM Gateway alerts. See [Verify the signature](../../llm-gateway/monitor/alerts#verify-the-signature) for sample code.

A retry can arrive twice. Handle each `delivery_id` once: retries keep the same value.

If you lose the secret, select **Rotate signing secret** on the channel and update your receiver.

## Permissions

| Access | Can do |
|--------|--------|
| MCP Gateway configuration read access | View channels, rules and activity. |
| MCP Gateway configuration update access | Add, edit and delete channels and rules. Send tests. |
| Update access plus permission to reveal secrets | Create a signed webhook channel, turn on **Sign each alert** for an existing one, and rotate its signing secret, because these show the secret. |

## Limits

| Item | Limit |
|------|-------|
| Channels | 50 |
| Rules | 100 |
| Channels per rule | 10 |
| Picked servers per rule | 500 |
| Email recipients per channel | 50 |

## Related

- [Tool change watch](../protect/tool-change-watch) - review and approve new or changed tools.
- [Analytics and insights](./analytics-and-insights) - failures, servers and tools over time.
- [LLM Gateway alerts](../../llm-gateway/monitor/alerts) - the same channels and rules for LLM apps.
