---
sidebar_position: 13
sidebar_label: "Network access"
sidebar_custom_props:
  icon: Globe
description: "Restrict MCP servers to approved source IP addresses and CIDR ranges, and see what the gateway blocks automatically."
---

# Network access

Updated on 22 December 2026.

Limit which networks can reach your MCP servers. When a restriction is on, the gateway answers only requests that come from the IP addresses and CIDR ranges you list, for example your corporate egress, VPN or ZPA ranges. A request from anywhere else is refused before it reaches the MCP server, even when it carries a valid token.

This is in addition to sign-in, API tokens, [Server access](./server-access) and guardrails. It does not replace them.

## What is restricted

| Surface | Restricted |
|---------|------------|
| A server's own endpoint, `<YOUR_MCP_BASE_URL>/<your-mcp-slug>/mcp` | Yes |
| A server's sign-in (OAuth connect) flow | Yes |
| OneMCP | Yes |
| The Quilr console and the Management API | No. An administrator can always correct the list. |

A refused request gets HTTP `403` with the message "Access to this MCP server is restricted to approved networks, and your network address is not on the list."

## Restrict the whole organization

1. Go to **Settings > AI Gateway > MCP Gateway** and click **Network access**.
2. Turn on **Restrict MCP access by source IP**.
3. Under **Allowed networks**, enter one IPv4 or IPv6 address or CIDR range per line, for example `203.0.113.0/24`.
4. Click **Save**.

:::warning
Make sure the network you and your users connect from is on the list before you save. Anyone outside it loses access to MCP servers as soon as the list is saved.
:::

Turning the switch off removes the restriction and keeps the list, so you can turn it back on without retyping it. With the switch off, servers are reachable from any network.

## Set one server differently

Go to **Settings > AI Gateway > MCP Gateway**, click **Configure** on the server card and open **Network access**.

| Option | Effect |
|--------|--------|
| **Follow the organization list** | The default. The server uses the organization's list, or has no restriction when the organization has none. |
| **Use this server's own list** | Only the networks listed for this server can reach it, whatever the organization list says. |
| **No restriction for this server** | The server is reachable from any network, even when the organization restricts access. |

The same rule applies when people reach the server through OneMCP:

- From a network on the organization list, OneMCP shows every server except those whose own list excludes that network.
- From any other network, OneMCP shows only the servers with **No restriction for this server** and those whose own list includes that network. If there are none, OneMCP returns `403`.
- OneMCP's built-in memory and helper tools always need a network on the organization list.

## Entry format

- A single address (`198.51.100.17`) or a CIDR range (`203.0.113.0/24`, `2001:db8:1234::/48`).
- Up to 200 entries per list.
- A range that allows every address (`0.0.0.0/0` or `::/0`) is not accepted. Turn the restriction off instead.
- Saved entries are shown in standard form: a single address becomes `/32` (IPv4) or `/128` (IPv6).

## Blocked automatically

You do not need to set anything up for these protections. They are separate from your own lists.

| Protection | Applies to | What the caller sees |
|---|---|---|
| Known bad networks: Tor exit addresses and networks on the Spamhaus DROP list | Every request to the gateway, including MCP calls | `403` with the code `network_blocked` |
| Request limits | Log export, log and administration APIs. MCP tool calls are not counted. | `429` with the code `api_rate_limited` and a `Retry-After` header |

If a script gets a `429`, wait the number of seconds in `Retry-After`, then try again.

On a self-hosted gateway, your operator can change or turn off these protections.

## See refused requests

Each request refused by one of your lists is recorded with the source IP, the server, the time and, when it is already known, the user. The reason is `ip_not_allowed`. Administrators also see every change to a list, with the previous and the new entries, in the audit log.

## If the list cannot be checked

If the gateway cannot read the list, it refuses requests to the affected servers with HTTP `503` until it can. It does not let them through unchecked.

## Related

- [Server access](./server-access) - allow or deny a server by agent, smart group and user.
- [API tokens](../servers-and-connections/api-tokens) - direct-connection tokens, including tokens for AI agents.
- [Group and user rules](./group-and-user-rules) - override settings for a smart group or a single user.
