---
sidebar_position: 5
sidebar_label: "Troubleshooting"
description: "Fix common device certificate problems: devices that don't enroll, virtual machines that are refused, expired certificates and setup files that stop working."
sidebar_custom_props:
  icon: HeartPulse
aliases: [device certificate troubleshooting, not enrolled, enrollment failed, certificate expired, device CA logs, setup file]
---

# Troubleshooting device certificates

Start with the device's status in **Users › Endpoint deployment**, then use the table below.

## Common problems

| Problem | Likely cause | What to do |
| --- | --- | --- |
| Device shows **Not enrolled** | The device doesn't have a setup file, or its file expired, was revoked or is used up. | Check the root certificate and settings are on the device (see [Check a device](#check-a-device)). Check the file in **Active setup files**. Push a new setup file if needed. |
| Windows device never enrolls | The script didn't run as administrator, or the root certificate is in the current user's store instead of the machine store. | Run the console's Windows script as administrator (Intune: **Run this script using the logged on credentials** set to **No**). Don't install the root or write the settings by hand. |
| Mac never enrolls | The setup profile was pushed at user level instead of device level, or, on a Mac without MDM, it wasn't approved. | Push the **macOS › MDM** profile as a device-level (system) profile. On a Mac without MDM, approve the single-device profile in **System Settings › General › Device Management**. |
| Virtual machine never enrolls | Virtual machines are refused by default. | Contact Quilr support to allow virtual machines for your organization. |
| Device can't create a key | The TPM is off (Windows), or the device's key protection isn't allowed for your organization. | Turn on the TPM in the device firmware. If that doesn't help, contact Quilr support. |
| Device shows **Expired** | The device was offline longer than its certificate's 7-day validity. | Bring the device online. The agent enrolls again with its setup file. If the file has expired, push a new one. |
| Device shows **Not seen** | The device hasn't reached the certificate service recently. | Check the device is online and can reach the Quilr hosts in [Requirements](../get-started/requirements). |
| New devices stop enrolling | The setup file expired or reached its device limit. | [Replace the setup file](./deploy-to-devices#replace-a-setup-file) or create a new one. |
| A setup file shows **New agent profile** | It was made before the console's latest macOS agent profile. | [Replace it](./deploy-to-devices#replace-a-setup-file) and push the new macOS profile. |
| A revoked device doesn't enroll again | It can't use the setup file it had when you revoked it. | Create a setup file and push it to the device. See [Revoke a certificate](./manage-device-certificates#revoke-a-certificate). |
| A revoked device has a certificate again | It got a setup file created after you revoked it. | Remove the device from the MDM group that gets setup files, then revoke its certificate again. |

For messages on the **Deploy to devices** card, see [If the card shows a message](./deploy-to-devices#if-the-card-shows-a-message).

## Check a device

Run these on the device to confirm the root certificate and the settings are in place.

### Windows (administrator PowerShell)

```powershell
# Root certificate in the machine store: look for the one whose subject includes your tenant ID
Get-ChildItem Cert:\LocalMachine\Root | Where-Object Subject -like '*Quilr Root CA*' | Format-List Subject, Thumbprint

# Settings written by the setup script
reg query "HKLM\SOFTWARE\Policies\QuilrAI\EndpointAgent" /reg:64
```

The second command shows `tenant_id`, `backend_url`, `root_sha256` and `enrollment_credential`. Don't share its output: it contains the enrollment token.

To see the agent's certificate events:

```powershell
Get-ChildItem C:\ProgramData\QuilrAI\logs\agent*.log | Sort-Object LastWriteTime | Select-Object -Last 1 |
  Select-String 'cert_manager::lifecycle' | Select-Object -Last 3
```

A healthy device shows `device CA generation <N> active`.

### macOS (Terminal)

```bash
# Root certificates in the System keychain: one SHA-256 should match root_sha256 below (ignoring case)
security find-certificate -a -c "Quilr Root CA" -Z /Library/Keychains/System.keychain | grep SHA-256

# Settings from the setup profile
sudo defaults read "/Library/Managed Preferences/ai.quilr.endpoint.agent"

# Agent certificate events
sudo grep -h "cert_manager::lifecycle" /Library/Logs/QuilrAI/agent.stderr.log | tail -3
```

The settings command shows `tenant_id`, `backend_url`, `root_sha256` and `enrollment_credential`. Don't share its output: it contains the enrollment token.

:::note
The device certificate and its key aren't in the Windows **Personal** store or the macOS login keychain. The key is kept in the TPM or Secure Enclave, and the agent manages the certificate itself.
:::

## Still stuck?

Collect the agent logs as described in <SopLink track="endpoint-agent" step="troubleshooting" />, and send them to Quilr support with the workstation name and the time you saw the problem.
