---
sidebar_position: 2.7
sidebar_label: "Outbound IPs"
sidebar_custom_props:
  icon: Globe
description: "Send provider calls from fixed Quilr IP addresses that you allowlist on the provider."
console_path: []
aliases: [outbound ips, egress ips, static ip, fixed ip, ip allowlist, ip whitelist, source ip, firewall, network acl, quilr outbound ips, network route]
---

# Outbound IPs

Some providers accept calls only from IP addresses you approve, for example an Azure OpenAI resource with network rules, or a model endpoint behind your firewall. Turn on Quilr outbound IPs, and the gateway calls these providers from fixed Quilr addresses that you add to the provider's allowlist.

## Quilr outbound IP addresses

| Region | IP addresses |
|--------|--------------|
| United States | `3.139.141.219`, `18.209.218.150` |
| Europe | `18.193.225.5`, `34.241.128.52` |
| India | `13.206.52.65`, `16.112.107.166` |

Allowlist every address listed for the region you choose. Addresses may be added to a region over time. The **Outbound IPs** drawer in the console always shows the current list.

:::warning Before you turn it on
- **Not for private networks.** The provider must be reachable on the public internet over `https` (port 443). To reach a model in a private network, use a [remote connector](./remote-connectors) instead.
- **Not with connectors.** A provider linked to a [remote connector](./remote-connectors) or a [GPU server](./gpu-connectors) can't also use outbound IPs.
- **No fallback.** If the gateway can't reach the provider through the region you chose, the call fails. It is never sent from another address.
- **Allowlist first.** Add the addresses on the provider before you turn this on, or its calls are rejected.
:::

## Use outbound IPs for all providers

1. Go to **Settings > AI Gateway > LLM Gateway** and click **Outbound IPs**.
2. Turn on **Use Quilr outbound IPs**.
3. Select the **Region** whose addresses you allowlisted.
4. Click **Save**.

This applies to every provider that doesn't have its own network route.

## Use outbound IPs for one provider

1. Go to **Settings > AI Gateway > Models** and open the provider.
2. On the **Connection** tab, click **Change** in the **Network route** card.
3. Under **Quilr outbound IPs**, select a region.
4. Click **Test**, then **Save** when the test passes.

You can also choose the route under **Network route** when you add a provider. A provider's own route always takes priority over the setting for all providers.

## Block requests from other IP addresses

Quilr controls where requests come from. Your provider decides which requests to accept. Keep authentication enabled. The regional IPs are shared across Quilr customers.

1. Choose the region in the [address table](#quilr-outbound-ip-addresses). Check the **Outbound IPs** drawer for updates.
2. If the provider already filters traffic, add every address for that region before changing the route. Keep existing access while you test.
3. [Set the network route](#use-outbound-ips-for-one-provider) and test a model call through Quilr.
4. Follow the instructions below for the service that hosts your model. For example, for Claude on Amazon Bedrock, use the Bedrock policy.
5. [Verify access](#verify-access) after you enforce the restriction.

The examples use **India**. For another region, replace both addresses with the full list for your region. Where a provider requires CIDR notation, append `/32` to each IPv4 address.

### Amazon Bedrock

Use a dedicated AWS Identity and Access Management (IAM) role for Quilr. This policy restricts Bedrock calls made with that role, including calls using temporary credentials. Other roles and users keep their own permissions. The policy includes both service prefixes because [Bedrock Mantle](https://docs.aws.amazon.com/service-authorization/latest/reference/list_bedrock-mantle.html) uses separate IAM actions.

1. In the AWS console, open **IAM > Roles** and select the role Quilr assumes.
2. Check existing source IP restrictions in the role's permissions and trust policy. Include both Quilr addresses wherever required, including for `sts:AssumeRole`. Keep the trusted principal and external ID checks.
3. Under **Permissions**, select **Add permissions > Create inline policy**. Choose **JSON** and paste the following policy.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenyBedrockOutsideQuilrOutboundIPs",
      "Effect": "Deny",
      "Action": ["bedrock:*", "bedrock-mantle:*"],
      "Resource": "*",
      "Condition": {
        "NotIpAddress": {
          "aws:SourceIp": [
            "13.206.52.65/32",
            "16.112.107.166/32"
          ]
        }
      }
    }
  ]
}
```

4. Review the policy, name it `RestrictBedrockToQuilrIPs`, and create it.

Keep the role's [Bedrock permissions](./aws-bedrock) for listing and invoking models. This policy only denies access. An existing explicit deny still takes precedence over an allow. Requests through VPC endpoints lack `aws:SourceIp` and are also blocked by this rule. See [AWS source IP restrictions](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws_deny-ip.html).

### Microsoft Foundry (Azure AI Foundry) and Azure OpenAI

The firewall affects **every deployment on the resource**. Check which applications and playgrounds use it before restricting access.

1. In the Azure portal, open the resource that hosts the deployment and select **Networking**.
2. Under **Firewalls and virtual networks**, select **Selected Networks and Private Endpoints**. If the portal shows **Public network access**, choose **Enabled from selected networks**. Disabling public access blocks the Quilr route.
3. Add `13.206.52.65` and `16.112.107.166` as separate firewall rules. Azure requires individual addresses without `/32`.
4. To block other public IPs, remove other IP rules, including any rule for your current address. Review virtual networks, private endpoints, and trusted service exceptions separately. These can still grant access.
5. Select **Save**.

See [Microsoft's network rules for Foundry resources](https://learn.microsoft.com/en-us/azure/ai-services/cognitive-services-virtual-networks?tabs=portal).

### OpenAI API

1. Open **Settings > Security > IP allowlist** in the OpenAI platform.
2. Add both regional addresses. Use **Check** to verify each address.
3. Enable enforcement for the project that owns the Quilr key. Check that no other ranges allow direct access. Organization-wide enforcement affects other projects too.

See [OpenAI API IP allowlisting](https://help.openai.com/en/articles/20001201-ip-allowlisting-for-openai-api).

### Anthropic Claude API

:::warning Protect administrator access
The Claude Platform allowlist also restricts Claude Console access across the organization. Claude checks your current IP when you save. To let administrators recover access, you can select **Allow admins to access this settings page from any IP address**. This lets them edit the list from outside the approved networks. Any office or VPN range you keep can also reach the covered APIs with valid credentials.
:::

1. In Claude Console, open the organization's **Security** settings and turn on **IP allowlist** if available.
2. Add both regional addresses. Review [Anthropic's recovery options and covered endpoints](https://platform.claude.com/docs/en/manage-claude/ip-allowlist) before removing other ranges.
3. Select **Save** and confirm. Allow up to 15 minutes for changes to apply.

### Google Gemini API

1. In Google Cloud, open **APIs & Services > Credentials** and select the API key used by Quilr.
2. Under **Application restrictions**, choose **IP addresses**.
3. Enter only the regional addresses and select **Save**. This affects every application using that key.

See [Gemini API key restrictions](https://ai.google.dev/gemini-api/docs/api-key).

### Google Vertex AI

For projects protected by [VPC Service Controls](https://docs.cloud.google.com/vpc-service-controls/docs/access-level-design), ask your Google Cloud administrator to configure the service perimeter.

1. Create an access level containing the regional addresses as individual `/32` ranges.
2. Use that level as the source in an ingress rule that also requires the service account Quilr uses. Limit the destination to the target project and Vertex AI API (`aiplatform.googleapis.com`).
3. Test in dry-run mode and review other ingress rules and perimeter access levels for broader access before enforcing. Traffic already inside the perimeter can still reach the service.

### Oracle Cloud Infrastructure (OCI) Generative AI

1. Create an [OCI network source](https://docs.oracle.com/en-us/iaas/Content/Identity/networksources/Restricting_Access_to_Specific_IP_Addresses.htm) named `QuilrOutbound` with only the regional public IPs.
2. Restrict the Quilr group's Generative AI permissions with `where request.networkSource.name = 'QuilrOutbound'`. If a statement already has conditions, require this condition alongside them.
3. Check all groups the user belongs to. An unrestricted grant in another policy can still allow direct calls.

### ElevenLabs

Open the [API key settings](https://elevenlabs.io/docs/overview/administration/workspaces/api-keys#ip-allowlisting) for the key used by Quilr. Enable **IP allowlisting**, enter only the regional addresses, and save. Other keys keep their own settings.

### Custom and self-hosted endpoints

At the public firewall or reverse proxy that receives Quilr traffic, allow HTTPS on port 443 from the regional addresses and deny other sources for the model endpoint. If a load balancer sits in front of the endpoint, apply the rule where the original source IP is visible. Keep the origin inaccessible from the public internet except through that entry point.

## Verify access

1. Send a small model request through Quilr. Confirm it succeeds. Where available, check the provider's request logs for a source IP from your chosen region.
2. From a public IP outside the allowlist, have an authorized administrator repeat the request directly with the same provider identity using an approved test environment. The provider should reject it. Check the denial reason to confirm the network rule blocked it.
3. If both calls succeed, check that enforcement is active for the correct key, project, role, or resource. Look for broader rules and network exceptions.

## Set it up with the Management API

See [Outbound IPs](../api-reference/providers-and-configuration-api#outbound-ips) in the Providers and configuration API.
