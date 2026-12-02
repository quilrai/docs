---
sidebar_position: 4
sidebar_label: "Manage device certificates"
description: "Check each device's certificate status in Users › Endpoint deployment, and revoke or archive a device's certificate."
sidebar_custom_props:
  icon: ListChecks
console_path: []
aliases: [certificate status, revoke certificate, revoke certificates, archive device, device certificate status, enrolled, not enrolled, not seen]
---

# Manage device certificates

See which devices have their own certificate, and revoke or archive a device's certificate when it is lost, retired or compromised.

<ConsolePath console="QuilrAI console" path={['Users', 'Endpoint deployment']} />

## Check a device's certificate status

1. Go to **Users › Endpoint deployment**.
2. Search for the workstation.
3. Read the **Certificate** column.

![Users, Endpoint deployment with the Revoke certificates and Archive buttons in the toolbar, and the Certificate column showing Not enrolled and Enrolled devices.](/img/device-certificates/endpoint-deployment-certificate-column.png)

| Status | What it means |
| --- | --- |
| **Enrolled** | The device has a valid certificate of its own. |
| **Not enrolled** | Device certificates are on, but this device has no certificate yet. Check that it has a valid setup file. See [Troubleshooting](./troubleshooting). |
| **Not seen** | The device hasn't contacted the certificate service recently. The line below shows since when. |
| **Expired** | The device's certificate expired without being renewed, usually because the device was offline. |
| **Revoked** | The certificate was revoked. The line below shows when, and the reason, for example **(retired)**. |
| **Archived** | The device's certificate record was archived. |
| A dash, no status | Device certificates are off, or the certificate list couldn't be loaded. |

:::note
The **Last check-in** column comes from the Endpoint Agent, not the certificate service. A device can check in normally while its certificate shows **Not seen**.
:::

## Revoke a certificate

Revoke a certificate when a device is lost, stolen, retired or compromised.

1. In **Users › Endpoint deployment**, select one or more workstations.
2. Click **Revoke certificates**.
3. Choose a **Reason**: **Compromised**, **Retired**, **Lost** or **Other**.
4. Optionally, add a **Note**. It is saved in the audit log.
5. Click **Revoke**.

![The Revoke certificate dialog with a Reason and an optional Note for the audit log.](/img/device-certificates/revoke-certificate.png)

The **Certificate** column shows **Revoked**, with the time and reason.

**What happens next:** the device learns about the revocation at its next status check, within a few hours. It then deletes its key and stops using the certificate.

:::warning Revoking a certificate doesn't block the device
A revoked device that still has a valid setup file enrolls again and gets a new certificate. To keep a device out, also [replace the setup file with **Stop it now (leaked)**](./deploy-to-devices#replace-a-setup-file), or revoke it, and remove the setup file from the device with your MDM.
:::

## Archive a device

Archive a device you no longer use, so it drops out of the certificate list.

1. Select one or more workstations.
2. Click **Archive**.
3. Click **Archive** to confirm.

Any valid certificate is revoked straight away and the device shows **Archived**. Its history is kept. If the agent enrolls again later, it's treated as a new enrollment.

## Reinstalling the agent

When you reinstall the Endpoint Agent, or a device creates a new key, it enrolls again with its setup file and gets a new certificate straight away. You don't need to approve it. The old certificate is revoked with the reason **(replaced by a new certificate)**.

## Who can do this

To revoke or archive, you need permission to manage the Endpoint Agent, and the Endpoint Agent must be on for your organization. If the buttons are greyed out, hover over them to see why.

## Related guides

- [Deploy to devices](./deploy-to-devices)
- [Troubleshooting](./troubleshooting)
- [Deployment and status](../deploy-and-operate/deployment-and-status)
