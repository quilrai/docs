---
sidebar_position: 2
sidebar_label: "Turn on device certificates"
description: "Turn device certificates on or off for your organization from the Endpoint Agent settings."
sidebar_custom_props:
  icon: Wrench
console_path: []
aliases: [Device Certificates switch, turn on device certificates, turn off device certificates, virtual machines, key protection]
---

# Turn on device certificates

Use the **Device certificates** card in the Endpoint Agent settings to turn the feature on or off for your whole organization.

<ConsolePath console="QuilrAI console" path={['Settings', 'Endpoint Agent', 'Device certificates']} />

## Turn device certificates on or off

1. Go to **Settings › Endpoint Agent**.
2. In the **Device certificates** card, switch **Device Certificates** to **On**.

The console shows **Device Certificates turned on**.

![The Device certificates card in Settings, Endpoint Agent, with the Device Certificates switch On.](/img/device-certificates/device-certificates-card.png)

**What happens next:** devices pick up the change within 5 minutes. Devices that already have a setup file enroll on their own. Other devices enroll once you [deploy a setup file](./deploy-to-devices).

To turn it off, switch **Device Certificates** to **Off**. Devices pick this up within an hour. They keep their existing key and use the shared Quilr certificate until you turn it on again.

## Virtual machines and key protection

The console doesn't show these settings. Quilr sets them for your organization:

- **Virtual machines** are refused by default, because they have no hardware key. To let them enroll with a key kept on disk, contact Quilr support.
- **Key protection** decides where a device may keep its key: **TPM** on Windows, **Secure Enclave** on macOS, or a **software key** on disk.

## If the switch can't be changed

Hover over the switch to see why.

| Message | What to do |
| --- | --- |
| **You don't have permission to change Endpoint Agent settings.** | Ask an administrator with Endpoint Agent management permission. |
| **Device certificate settings are unavailable right now. Try again later.** | The certificate service couldn't be reached. Wait a few minutes, then reload the page. |

## Related guides

- [Deploy to devices](./deploy-to-devices)
- [Agent settings](../configure/agent-settings)
