---
sidebar_position: 0.5
sidebar_label: "Key management"
sidebar_custom_props:
  icon: KeyRound
description: Keep stored secrets, such as provider credentials, under an AWS KMS key in your own AWS account, choose a key per provider and app, and see what happens when a key stops working.
console_path: /settings/key-management
aliases: [key management, encryption key, customer managed key, bring your own key, byok, cmk, aws kms, kms key, key arn, key policy, default key, connect a key, disable key, key unavailable, provider key unavailable, re-encrypt]
---

# Key management

Keep your stored secrets, such as provider credentials and webhook URLs, under an AWS KMS key in your own AWS account. If you take the key away, QuilrAI can no longer open those secrets.

<ConsolePath console="QuilrAI Console" path={['Settings', 'AI Gateway', 'Key management']} />

## How it works

- You connect a key by adding one statement to its key policy in AWS. QuilrAI never receives your key and can't change, share or delete it.
- You choose a key for each provider and each app: your own key or the **Quilr-managed key**. One organization can use both.
- Everything else follows the **Default key**: new providers and apps, and organization-wide settings (alert destinations, policy secrets, function secrets and A2A agents).
- If your key can't be used, QuilrAI never falls back to another key. Whatever is stored under it stops working until the key works again.

:::note
Request logs (prompts and responses) are not encrypted with your key.
:::

## Before you start

- QuilrAI turns on key management for your organization. Until then, the page shows **Key management isn't available for your organization**.
- You have a **symmetric, encrypt and decrypt** AWS KMS key, in any region, and you can edit its key policy.
- You have these console permissions:

  | To do this | Access Control V2 | Legacy (V1) |
  |------------|-------------------|-------------|
  | See the page | **Read integrations** (`integrations.read`) | Integration > Instance > Read |
  | Connect a key | **Create integrations** (`integrations.create`) | Integration > Instance > Create |
  | Test a key or change the default key | **Update integrations** (`integrations.update`) | Integration > Instance > Update |
  | Disable a key | **Delete integrations** (`integrations.delete`) | Integration > Instance > Delete |

## Connect a key

1. Select **Connect a key**.
2. Copy the **Key policy statement**. It already contains your organization's ID.
3. In AWS, open your KMS key and add the statement to its key policy. Don't remove the condition, and don't add a source IP limit.
4. Back in the console, enter a **Name** and the **Key ARN**. Use the full ARN from the key's page in AWS KMS, not an alias or a key ID. You can't change the name later.
5. Select **Check and connect**. QuilrAI tries the key in AWS, which can take up to 30 seconds.

The key appears under **Your keys**. Nothing is saved for a key that doesn't work. You can have up to 20 active keys.

The statement lets QuilrAI use the key for your organization only, and only to encrypt and decrypt:

```json
{
  "Sid": "AllowQuilrToUseTheKey",
  "Effect": "Allow",
  "Principal": {"AWS": "<QuilrAI principal, shown in the console>"},
  "Action": ["kms:GenerateDataKey", "kms:Decrypt"],
  "Resource": "*",
  "Condition": {"StringEquals": {"kms:EncryptionContext:tenant_id": "<your organization ID>"}}
}
```

## Choose where a key is used

The **Encryption key** choice appears once your organization has a connected key.

| For | Where |
|-----|-------|
| A new provider or app | **Encryption key** on the create form. Leave it on **Organization default** to use the **Default key**. |
| A saved provider | The provider's **Connection** page > **Encryption key** > **Change**. |
| A saved app | The app's **Settings** > **LLM Providers** > **Encryption key** > **Change**. |
| Organization-wide settings | **Default key** > **Change default key** on this page. |

Saving re-encrypts the stored credentials with the chosen key. This can take some time, and requests keep working meanwhile.

An app that uses platform providers stores no credentials of its own. Each provider keeps its credentials under the key chosen on that provider.

## Manage your keys

Each key card shows its region, the result of its last check, and **Used by**: the providers, apps and organization settings stored under it.

| Action | What it does |
|--------|--------------|
| **Test** | Checks that QuilrAI can use the key right now. |
| **Set as default** | Makes it the **Default key** and re-encrypts your organization-wide settings with it. |
| **Disable** | Stops new secrets from being stored under the key. Move everything listed under **Used by** to another key first. A disabled key can't be enabled again; connect it again to use it later. |

## If a key stops working

A key stops working when you remove the statement from its policy, or disable or delete the key in AWS.

| What you see | What it means |
|--------------|---------------|
| **Last check failed** on the key card | QuilrAI can't use the key. **Not working right now** lists the providers and apps affected. |
| **Key unavailable** on an app | The app's own credentials are under the key. Its requests fail and its settings can't be opened. |
| **Provider key unavailable** on an app | One of the app's providers is under the key. Requests through that provider fail; the app's other providers keep working. |

While the **Default key** doesn't work, new providers, apps and organization settings can't be saved.

To recover, restore the key or its policy statement in AWS, then select **Test** on the key card. Everything works again about a minute after the key does.
