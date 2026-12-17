---
sidebar_position: 8
sidebar_label: "API tokens"
sidebar_custom_props:
  icon: KeyRound
description: "Create, use and revoke direct-connection tokens for a server, sent with the mcpuser email header, or on their own by an AI agent."
---

# API Tokens

Replace `<YOUR_MCP_BASE_URL>` in the examples with your deployment's HTTPS base URL, without a trailing slash. This can be `https://mcpgateway.quilr.ai`, `https://mcpgateway.quilrai.com`, or another exact hostname assigned under `quilrai.com`. Copy the base from your Quilr dashboard; the placeholder includes `https://`.

Issue a direct-connection token so a script, service or AI client can call one MCP server through the gateway without signing in.

Go to **Settings > AI Gateway > MCP Gateway**, click **Configure** on the server card and open **API tokens** ("Direct-connection tokens"). A client sends the token in the `Authorization` header plus the `mcpuser` email of the person it acts for. An AI agent that has no email can leave `mcpuser` out; see [Tokens for AI agents](#agent-identity).

![API tokens section with the Create a token card (Token name, Agent, Add agent, Create token) and the Tokens table with Name, Agent, Created and Revoke](/img/mcp-gateway/ui/settings-api-tokens.png)

API tokens are not offered on OAuth servers, where each person signs in with their own account. A token works only for the server it was created on.

## Create a token

1. Under **Create a token**, enter a **Token name**, for example `reporting-service`.
2. Select the **Agent** the token is for. Choose a built-in agent or a custom agent registered in **Allowed Agents**. To add a new one, click **Add agent**.
3. Click **Create token**.
4. Copy the **Generated MCP token** and click **Done**.

:::warning
The token is shown once. Save it now; it cannot be revealed later. If you lose it, revoke it and create a new one.
:::

## Manage tokens

The **Tokens** table lists every active token with its **Name**, **Agent** and **Created** time. Click **Revoke** to revoke access immediately.

## Use a token

Send the token and the email of the user making the call on every request to the server's gateway endpoint (shown as **QUILR GATEWAY** on the server card):

| Header | Value |
|--------|-------|
| `Authorization` | `Bearer <your-api-token>` |
| `mcpuser` | Email of the person making the call, for example `jane@example.com` |

The `mcpuser` value is an identity assertion from the trusted token holder, not proof that the named person completed SSO. New tokens are bound to a selected agent, so the actual client User-Agent must match that binding.

The gateway applies [Access control](../protect/server-access), [Group & User Rules](../protect/group-and-user-rules) and guardrails for the person named in `mcpuser`, and records the calls against them. A request with no `mcpuser` runs as the token's agent instead; see [Tokens for AI agents](#agent-identity). A `mcpuser` value that is not an email is rejected.

For an administrator diagnostic, supply a User-Agent matching the token's selected agent. Production clients should use a token bound to their actual identity. This raw request is a limited transport/auth check; use the [client validation procedure](../client-setup/troubleshooting) for a complete initialized MCP session.

```bash
curl '<YOUR_MCP_BASE_URL>/<your-mcp-slug>/mcp' \
  -H "Authorization: Bearer <your-api-token>" \
  -H "mcpuser: jane@example.com" \
  -H "User-Agent: <token-configured-agent-key>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Most MCP clients let you set these as custom headers in their server configuration:

```json
{
  "mcpServers": {
    "github": {
      "url": "<YOUR_MCP_BASE_URL>/<your-mcp-slug>/mcp",
      "headers": {
        "Authorization": "Bearer <your-api-token>",
        "mcpuser": "jane@example.com"
      }
    }
  }
}
```

## Tokens for AI agents {#agent-identity}

An AI agent that calls a server on its own behalf is not a person and has no email address. It can send only the token and leave `mcpuser` out:

| Header | Value |
|--------|-------|
| `Authorization` | `Bearer <your-api-token>` |

```bash
curl '<YOUR_MCP_BASE_URL>/<your-mcp-slug>/mcp' \
  -H "Authorization: Bearer <your-api-token>" \
  -H "User-Agent: <token-configured-agent-key>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

The call then runs as the **Agent** the token was created for. The agent's keyword, for example `cursor` or a custom agent such as `underwriting-agent`, takes the place of the email:

- Logs show the agent keyword where they would show a person's email.
- [Access control](../protect/server-access) and [Group & User Rules](../protect/group-and-user-rules) match it like a user. Add the agent keyword to an allow or deny list, or write a rule for it, to control what the agent can do.
- Guardrails apply to the agent's calls as they do to a person's.

For separate rules per AI agent, register each one as a custom agent in [Allowed Agents](./allowed-agents) and create one token for each. A token works only for clients whose User-Agent matches its agent, so each AI agent needs a User-Agent that contains its own keyword.

If a client does send a valid `mcpuser` email, the call runs as that person. The value is supplied by the token holder, so give agent tokens only to clients you trust to leave it out.

API tokens only identify the client to the gateway. The credentials the gateway uses to reach the upstream server are set on the server itself, under **General > Upstream authentication**.

## Related

- [Allowed Agents](./allowed-agents) - register a custom agent for a token.
- [Access control](../protect/server-access) - limit which people can use the server.
- [Network access](../protect/network-access) - limit which networks can reach the server.
- [Integration guide](../get-started/integration-guide) - connect AI clients to the gateway.
