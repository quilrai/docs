---
sidebar_position: 1
sidebar_label: "Overview"
description: "What device certificates are, why each device gets its own certificate authority, and how enrollment, renewal and revocation work."
sidebar_custom_props:
  icon: BookOpen
aliases: [device certificates, device CA, device certificate authority, per-device certificate, certificate management, CLM, setup file]
---

# Device certificates

Device certificates give each device its own certificate authority (CA) for inspecting AI traffic, instead of one shared certificate on every device. The private key stays in the device's hardware, so a certificate copied from one device can't be used on another.

## What you can do

- Turn device certificates on or off for your whole organization.
- Create the setup files your MDM pushes, so devices enroll on their own.
- See each device's certificate status, and revoke or archive a device's certificate.

## How it works

<StepFlow steps={[
  {label: 'Set up', items: ['Create a setup file in the console', 'Push it with your MDM, or run it on one device']},
  {label: 'Enroll', items: ['The device trusts your organization\'s root', 'The agent creates a key in hardware', 'Quilr issues the device its certificate']},
  {label: 'Inspect', items: ['The agent uses the device certificate', 'AI traffic is inspected on the device']},
  {label: 'Renew', items: ['Certificates last 7 days', 'The agent renews them on its own']},
]} />

1. **Your organization gets its own root.** Quilr creates a root CA for your organization. Its private key is kept in Quilr's key management service and never leaves it.
2. **You create a setup file.** It holds your organization's root certificate and the agent's enrollment settings, including an **enrollment token**. One setup file works for Macs and PCs.
3. **Devices get the setup file.** On macOS it's a configuration profile; on Windows it's a PowerShell script. Your MDM pushes it, or you run it on a single device.
4. **Devices enroll.** The agent creates a key, sends a certificate request, and gets back a certificate for that device only.
5. **The agent renews on its own.** Device certificates are valid for 7 days. The agent renews them with the same key before they expire. You don't need to do anything.

## Where the key is kept

| Device | Key protection |
| --- | --- |
| **Windows** | **TPM** (Trusted Platform Module) |
| **macOS** | **Secure Enclave** |
| **Virtual machine** | **Software key**, kept on disk. Virtual machines have no hardware key, so they're refused unless Quilr allows them for your organization. |

## Before you start

- The Endpoint Agent is installed, or you're about to install it. See the [installation SOP](../deploy-and-operate/installation-sop).
- Device certificates have been set up for your organization by Quilr. If they haven't, the **Deploy to devices** card says so. Contact Quilr support.
- You have permission to change Endpoint Agent settings.
- You can push a configuration profile (macOS) or a PowerShell script (Windows) with your MDM, or run them by hand on test devices.

## Important notes

- **The enrollment token is the only gate.** Any device with a valid setup file enrolls and gets a certificate straight away. A device you revoked is the exception: it needs a setup file created after the revoke. There is no approval step. Treat setup files like passwords, and set a device limit and expiry that fit each rollout.
- **Turning it off is safe.** While device certificates are off, devices keep their key and use the shared Quilr certificate. Turning it back on lets them continue with their own.
- **Virtual machines and key protection are set by Quilr.** The console no longer shows these settings. To let virtual machines enroll, contact Quilr support.

## Next steps

1. [Turn on device certificates](./turn-on-device-certificates)
2. [Deploy to devices](./deploy-to-devices)
3. [Manage device certificates](./manage-device-certificates)
