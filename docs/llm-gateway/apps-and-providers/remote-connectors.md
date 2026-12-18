---
sidebar_position: 2.5
sidebar_label: "Remote connectors"
sidebar_custom_props:
  icon: Route
description: "Create a remote connector in the console or Management API to reach private model endpoints and hook receivers."
console_path: []
aliases: [remote connectors, private models, private endpoints, self-hosted models]
---

# Remote Connectors

Connect an LLM endpoint running in a private network, VPC, Kubernetes cluster, or on your laptop to the QuilrAI LLM Gateway. The connector opens an outbound WebSocket tunnel (`wss://`), so the model endpoint does not need public ingress or inbound firewall rules.

The process is the same as [MCP Gateway remote connectors](../../mcp-gateway/servers-and-connections/remote-connectors), using the same `quilr-connector` binaries and container image.

## 1. Create a connector

1. Go to **Settings > AI Gateway > LLM Gateway** and open **Remote Connectors**.
2. Select **New remote connector**. Enter a **Connector name**, such as `private-models`, and select the **Region** that serves your gateway. You cannot change the region later.
3. Select **Create & issue token** and copy the generated `qrc_...` token.
4. For a hook, use the connector name or copy **Connector ID** from the connector card. Keep the token for installation only.

:::warning
The console shows the token once. Save it in your secret manager or environment configuration. It includes the gateway address, so no separate gateway URL is needed.
:::

### List or create connectors with the Management API {#connector-api}

To automate setup, use a [management key and regional URL](../api-reference/management-api#1-prepare-access). The console can show several regions. The API lists and creates connectors only in the region you call.

**List connectors** with a key that has `read`.

```bash
curl --fail-with-body "$MANAGEMENT_URL/llmgateway/management/v1/remote-connectors" \
  --header "Authorization: Bearer $MANAGEMENT_KEY"
```

The response includes `region` and a `connectors` array. Each entry has `id`, `name`, `region`, `connected` and an optional `description`. Offline connectors appear with `connected: false`. The list never includes installation tokens.

**Create a connector** with a key that has `connectors:write`. Choose a new `Idempotency-Key` for each connector.

```bash
curl --fail-with-body "$MANAGEMENT_URL/llmgateway/management/v1/remote-connectors" \
  --header "Authorization: Bearer $MANAGEMENT_KEY" \
  --header "Idempotency-Key: create-private-models-001" \
  --header "Content-Type: application/json" \
  --data '{"name":"private-models","description":"Internal model and policy services"}'
```

Choose a `name` of 1 to 120 characters that is unique within your organization and region. You can include a `description` of up to 500 characters and a `region` (`us`, `eu` or `in`) that matches the regional URL.

A `201` response includes `connector`, `token` and `operation_id`. Save the token securely for the next step.

**If the request times out**, check the connector list. To recover a completed response, retry within 24 hours using the same regional URL, management key, request body and `Idempotency-Key`. If you cannot recover the installation token, rotate it in the console.

| Response | What to do |
| --- | --- |
| `409 connector_creation_uncertain` | The gateway could not confirm whether creation succeeded. Check the list before creating another connector. If your connector exists, rotate its token in the console. |
| `409 connector_name_taken` | Check the list for that name. If your earlier request created the connector and you lost its token, rotate the token in the console. To create a different connector, choose another name and a new `Idempotency-Key`. |
| `503 connectors_unavailable` | The connector service is temporarily unavailable in this region. Retry later with the same `Idempotency-Key`. |

### Rotate a token or delete a connector {#connector-lifecycle}

Use **Remote connectors** in the console for both actions. The Management API supports listing and creation only.

- **Rotate token** disconnects all running instances immediately. Restart each instance with the new token to restore access for linked providers and hooks.
- To delete a connector, move linked providers and hooks to another connector first. Select the trash icon and confirm **Delete connector**. Deletion disconnects all instances and invalidates the token. To create a replacement through the API, use a new `Idempotency-Key`. A replacement with the same name has a different ID.

## 2. Download and run the connector

Run the connector somewhere that can reach your model endpoint and make an outbound connection to the gateway. Choose a binary, Docker, or Kubernetes deployment.

### Binaries

Download and extract the archive for your platform from [GitHub Releases](https://github.com/quilrai/quilr-remote-connector/releases/latest). These are the same downloads used for MCP Gateway:

| Platform | Architecture | Download |
|----------|--------------|----------|
| Linux | x86_64 (`amd64`) | [Linux x86_64](https://github.com/quilrai/quilr-remote-connector/releases/latest/download/quilr-connector-x86_64-unknown-linux-musl.tar.gz) |
| Linux | ARM64 (`aarch64`) | [Linux ARM64](https://github.com/quilrai/quilr-remote-connector/releases/latest/download/quilr-connector-aarch64-unknown-linux-musl.tar.gz) |
| macOS | Apple Silicon | [macOS ARM64](https://github.com/quilrai/quilr-remote-connector/releases/latest/download/quilr-connector-aarch64-apple-darwin.tar.gz) |
| macOS | Intel (`x86_64`) | [macOS Intel](https://github.com/quilrai/quilr-remote-connector/releases/latest/download/quilr-connector-x86_64-apple-darwin.tar.gz) |
| Windows | x86_64 | [Windows x86_64](https://github.com/quilrai/quilr-remote-connector/releases/latest/download/quilr-connector-x86_64-pc-windows-msvc.zip) |

On macOS or Linux:

```bash
./quilr-connector --token qrc_your_token_here
```

On Windows (PowerShell):

```powershell
.\quilr-connector.exe --token qrc_your_token_here
```

To run it in the background as a service that starts at boot on Linux:

```bash
sudo ./quilr-connector service install --token qrc_your_token_here
sudo quilr-connector service logs -f
```

See [MCP Gateway remote connectors](../../mcp-gateway/servers-and-connections/remote-connectors#virtual-machine-linux-vm-ec2-or-gce) for service management, [logs](../../mcp-gateway/servers-and-connections/remote-connectors#logs), and [sizing](../../mcp-gateway/servers-and-connections/remote-connectors#sizing).

### Docker

Use the shared container image, available for `linux/amd64` and `linux/arm64`:

```bash
docker run -d \
  --name quilr-llm-connector \
  --restart unless-stopped \
  -e QUILR_CONNECTOR_TOKEN="qrc_your_token_here" \
  ghcr.io/quilrai/quilr-connector:latest
```

If the model runs on the Docker host, use `http://host.docker.internal:<port>/v1` as its base URL on macOS or Windows. On Linux, add `--network host` to the command and use `http://127.0.0.1:<port>/v1`. Adjust the port and path for your model server.

### Kubernetes

Deploy the connector in a cluster that can reach the model service. Save the following as `quilr-llm-connector.yaml`, replacing the placeholder token:

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: quilr-llm-connector-token
type: Opaque
stringData:
  QUILR_CONNECTOR_TOKEN: "qrc_your_token_here"
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: quilr-llm-connector
spec:
  replicas: 1
  selector:
    matchLabels:
      app: quilr-llm-connector
  template:
    metadata:
      labels:
        app: quilr-llm-connector
    spec:
      containers:
        - name: quilr-connector
          image: ghcr.io/quilrai/quilr-connector:latest
          env:
            - name: QUILR_CONNECTOR_TOKEN
              valueFrom:
                secretKeyRef:
                  name: quilr-llm-connector-token
                  key: QUILR_CONNECTOR_TOKEN
```

Apply it in your chosen namespace:

```bash
kubectl apply -n <namespace> -f quilr-llm-connector.yaml
```

Use your normal secret management process for the token in production.

### Allow outbound access to the tunnel

The connector only makes outbound connections. If your network restricts outbound traffic (firewall, proxy, or egress allowlist), allow the connector to reach the tunnel host for the region you chose when you set it up:

| Region | Tunnel host |
|--------|-------------|
| United States | `tunnel.us.quilr.ai` |
| Europe | `tunnel.eu.quilr.ai` |
| India | `tunnel.in.quilr.ai` |

Allow outbound HTTPS and WebSocket (`wss://`) traffic on TCP port `443` to that host. No inbound rules are needed. If you are not sure which region you chose, allow all three hosts.

### Trust a private certificate authority {#private-ca}

If a private HTTPS endpoint uses a certificate signed by your own certificate authority (CA), use `quilr-connector` v0.1.2 or later. Install the CA's root certificate in the trust store of the machine or container running the connector. On Linux, you can also point `SSL_CERT_FILE` at a PEM bundle that includes your CA and the usual public roots. Restart the connector and test the endpoint. Keep TLS verification enabled.

## 3. Route a provider through the connector

Once the connector shows **Connected** in the console:

1. Open **Provider configuration** in LLM Gateway and add or configure the provider for your model endpoint. For an OpenAI-compatible model server, use **Custom endpoint** with **Chat completions**. See [Providers and Models](./providers-and-models).
2. Enter the model endpoint's private **Base URL**, credentials, and model IDs.
3. Under **Network route**, choose your connector under **Remote connectors**.
4. Save the provider and link it to an app.

The base URL must be reachable from the connector. For example:

| Model location | Example base URL |
|----------------|------------------|
| Same machine as the connector | `http://127.0.0.1:8000/v1` |
| Private network | `https://models.internal.example.com/v1` |
| Kubernetes service | `http://model-server.inference.svc.cluster.local:8000/v1` |

Your application continues to call the LLM Gateway with its Quilr key. Send a test request using the [Quick Start](../get-started/quick-start), then check the app's logs to confirm the request succeeds.

## Route a hook through the connector

For a private policy service or export receiver, set `"remote_connector_name": "private-models"` or supply `remote_connector_id` on the [hook resource](../api-reference/hooks-api#private-endpoints). You can use the same connector as a model provider or choose a different one.

Each connector instance handles up to 128 concurrent streams. Model requests and hook calls share those slots. Long-running model streams can leave no room for hooks. If you see `connector_at_capacity`, run more instances or dedicate a separate connector to hooks.

## Related

- [Providers and Models](./providers-and-models) - configure providers and link them to apps.
- [Provider Support](./provider-support) - choose the provider type and credentials for your endpoint.
- [GPU connectors](./gpu-connectors) - run the LLM Gateway on your own GPU servers and run providers there.
- [MCP Gateway remote connectors](../../mcp-gateway/servers-and-connections/remote-connectors) - the equivalent setup for private MCP servers and APIs.
