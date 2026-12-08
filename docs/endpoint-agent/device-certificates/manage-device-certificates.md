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

**What happens next:** the device learns about the revocation at its next status check, within a few hours. It then deletes its key and stops using the certificate. It can't enroll again with the setup file it already has, and until it enrolls again, the Endpoint Agent doesn't inspect that device's AI traffic.

To let the device enroll again, [create a setup file](./deploy-to-devices#create-a-setup-file) and push it to the device.

:::warning A newer setup file lets the device back in
A revoked device enrolls again with any setup file created after you revoked it. To keep a lost or compromised device out, remove it from the MDM group that gets setup files.
:::

## Archive a device

Archive a device you no longer use, so it drops out of the certificate list.

1. Select one or more workstations.
2. Click **Archive**.
3. Click **Archive** to confirm.

Any valid certificate is revoked straight away and the device shows **Archived**. Its history is kept. If the agent enrolls again later, it's treated as a new enrollment.

## Reinstalling the agent

When you reinstall the Endpoint Agent, or a device creates a new key, it enrolls again with its setup file and gets a new certificate straight away. You don't need to approve it. The old certificate is revoked with the reason **(replaced by a new certificate)**. A revoked device is the exception: it needs a setup file created after the revoke.

## Who can do this

To revoke or archive, you need permission to manage the Endpoint Agent, and the Endpoint Agent must be on for your organization. If the buttons are greyed out, hover over them to see why.

## Related guides

- [Deploy to devices](./deploy-to-devices)
- [Troubleshooting](./troubleshooting)
- [Deployment and status](../deploy-and-operate/deployment-and-status)
