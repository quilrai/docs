---
sidebar_position: 3
sidebar_label: "Deploy to devices"
description: "Create a setup file and push it to macOS and Windows devices with your MDM, or run it on a single device, so devices enroll for their own certificates."
sidebar_custom_props:
  icon: Rocket
console_path: []
aliases: [deploy to devices, setup file, settings file, enrollment token, root certificate, rootca.cer, mobileconfig, Intune script, replace setup file, revoke setup file]
---

# Deploy to devices

A **setup file** gives a device what it needs to enroll for its own certificate: your organization's root certificate, and the agent's enrollment settings with an **enrollment token**. One setup file works for Macs and PCs. You create it in the **Deploy to devices** card, then push it with your MDM or run it on a single device.

<ConsolePath console="QuilrAI console" path={['Settings', 'Endpoint Agent', 'Deploy to devices']} />

:::note Before you start
[Turn on device certificates](./turn-on-device-certificates) first.
:::

![The Deploy to devices card with Create setup file, Download rootca.cer and the Active setup files list, where files show labels such as New agent profile and Expires in 7 days.](/img/device-certificates/deploy-to-devices-card.png)

## Create a setup file

1. Go to **Settings › Endpoint Agent**.
2. In the **Deploy to devices** card, click **Create setup file**.
3. Fill in:

   | Field | What to enter |
   | --- | --- |
   | **Name** | A name you'll recognize later, for example the MDM group it's for. Defaults to today's date, for example **1 Dec**. The name is part of the downloaded file's name. |
   | **Device limit** | The most devices that can enroll with this file, from 1 to 100,000. Default 50. |
   | **Valid for** | **1 day**, **7 days** or **30 days**. Default 30 days. |

4. Click **Create**.

![The Create setup file dialog with the Name, Device limit and Valid for fields.](/img/device-certificates/create-setup-file.png)

The dialog changes to **&lt;name&gt; is ready**. It shows how many devices can use the file, when it expires, and **works on Macs and PCs**. Below that are the downloads for each platform. The next sections say which one to use.

![The setup file is ready dialog with macOS MDM and single-device profiles, the Windows MDM script, the single-device script and the hidden enrollment token.](/img/device-certificates/setup-file-ready.png)

:::warning The token is shown only once
The enrollment token exists only in this dialog. Download the files you need, or copy the token, before you click **Done**. If you click **Done** without doing either, the console warns you that the token won't be shown again. Click **Done** again to close anyway.
:::

Downloaded files are named `quilr-<name>-SECRET.mobileconfig` (macOS) or `quilr-<name>-SECRET.ps1` (Windows). **SECRET** means the file contains the enrollment token: delete it once you've uploaded it to your MDM or run it.

If your MDM asks for the token value on its own, use **Enrollment token** at the bottom of the dialog: click **Show** to see it (and **Hide** to mask it again), or **Copy** to copy it without showing it. Every download, show and copy is recorded in the audit log. If the console can't record it, it stops the action and says why.

## macOS

### With an MDM

1. In the dialog, under **macOS › MDM**, click **Profile**.
2. Upload the file to your MDM (Jamf Pro, Kandji, Intune or another MDM) as a device-level (system) configuration profile, and scope it to your Macs.
3. Delete the file.

This profile is the Endpoint Agent's own MDM profile (system extension, network filter and privacy permissions) with your root certificate and enrollment settings added. It keeps the agent profile's identifier, so your MDM and your Macs treat it as an update of that profile. If your MDM already has the Endpoint Agent profile, replace it with this file instead of adding a second profile.

### On a single Mac

Use this on a Mac that isn't managed by an MDM, for example a test device.

1. In the dialog, under **macOS › Single device**, click **Profile**.
2. On the Mac, double-click the file, then approve it in **System Settings › General › Device Management** (on macOS 12 and earlier, **System Preferences › Profiles**).
3. Install the Endpoint Agent. Without an MDM, the installer asks the user to approve the system extension and permissions.

This profile holds only your root certificate and the enrollment settings, because macOS accepts the agent's other settings only from an MDM.

## Windows

### With Intune or Group Policy

1. In the dialog, under **Windows › MDM**, click **Script**.
2. Add the script to your MDM:
   - **Microsoft Intune:** add it as a **platform script**, set **Run this script using the logged on credentials** to **No**, and assign it to your device group.
   - **Group Policy:** add it as a computer **startup script**.
3. Delete the file.

The script needs administrator rights and switches to 64-bit PowerShell on its own. It checks the root certificate against its fingerprint, adds it to **Local Computer › Trusted Root Certification Authorities**, and writes the settings to `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\QuilrAI\EndpointAgent`. You don't need a separate certificate profile.

### On a single PC with the script

1. In the dialog, under **Windows › Single device · script**, click **Script**.
2. Copy the file to the PC.
3. Open PowerShell as administrator in the folder that holds the file, and run the command the dialog shows, for example:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\quilr-<name>-SECRET.ps1
   ```

   It prints **QuilrAI setup applied: root trusted, settings written. Install or restart the agent.**
4. Install the Endpoint Agent, or restart it if it's already installed.
5. Delete the file.

If the script prints **Run this script as administrator.**, open PowerShell with **Run as administrator** and try again. If it prints **The root certificate in this file is damaged.**, download the script again.

## Download the root certificate on its own

The **Deploy to devices** card also has **Download rootca.cer** under **Root certificate**. Use it when your MDM pushes trusted certificates as a separate certificate profile. The setup files already contain the root, so you don't need it otherwise.

The root certificate is public. It's safe to share with your MDM team.

## What happens next?

Within about 5 minutes, the agent creates a key, enrolls and gets its certificate. In **Users › Endpoint deployment**, the device's **Certificate** column shows **Enrolled**. See [Manage device certificates](./manage-device-certificates).

## Manage setup files

The **Active setup files** list shows every file that can still enroll devices, with how many devices used it and when it expires. The file that expires soonest is first, and a file you just created or replaced stays on top. The list shows 5 files; click **Show all** to see the rest. Create one file for each MDM group or batch of devices you deploy to.

A file can show these labels:

| Label | What it means |
| --- | --- |
| **Expires in 3 days** or **Expires within a day** | The file expires within 7 days. |
| **85% used** | At least 80% of its device limit is used. |
| **New agent profile** | The file was made before the console's latest Endpoint Agent macOS profile. [Replace it](#replace-a-setup-file) and push the new macOS profile. Windows devices aren't affected. |

The console also warns you when every active file expires within 7 days or is at least 90% used. Replace a file or create a new one so new devices can still enroll.

### Replace a setup file

Use **Replace** before a file expires, when it's nearly used up, when it shows **New agent profile**, or if it leaked.

1. Click **Replace** on the file.
2. Under **Old file keeps working for**, choose how long the old file keeps enrolling devices while your MDM pushes the new one: **1 day**, **7 days** (default), **14 days** or **30 days**.
3. If the file or its token leaked, select **Stop it now (leaked)** instead.
4. Click **Replace**.

![The Replace dialog with Old file keeps working for set to 7 days and the Stop it now (leaked) option.](/img/device-certificates/replace-setup-file.png)

A new file with the same device limit and validity is created, and the dialog opens on its downloads, as after **Create**. Download the files you need and push them with your MDM. Devices already enrolled aren't affected.

Until it stops, the old file is listed under the new one as **Replaced · stops** with its date. A file that was already replaced can't be replaced again: replace the newer one.

If the console says **Your certificate service can't keep the old file working yet, so Replace stops it now.**, the old file stopped working immediately.

### Revoke a setup file

1. Click **Revoke** on the file.
2. Click **Revoke** to confirm.

The file stops enrolling devices immediately. Devices that already enrolled keep their certificates.

### See old setup files

Click **History** to open **Setup file history**, which lists revoked, expired and used-up files. Filter by **Revoked**, **Expired** or **Used up**, or search by name. Click **Load more** to see older files.

![The Setup file history panel with All, Revoked, Expired and Used up filters, search by name, and revoked and used-up files.](/img/device-certificates/setup-file-history.png)

## If the card shows a message

| Message | What to do |
| --- | --- |
| **Device certificates aren't set up for this console.** | Contact Quilr support. |
| **Your tenant doesn't have a device certificate authority yet. Contact Quilr support to set one up.** | Contact Quilr support. |
| **Your organization enrolls devices with an MDM device check, so it doesn't need setup files.** | Devices enroll without a setup file. You can still download the root certificate. |
| **Setup files could not be loaded** | The certificate service didn't respond. Click **Retry**, or reload the page in a few minutes. |
| **Create setup file** is greyed out: **The device certificate service address isn't set for this console. Contact Quilr support.** | Contact Quilr support. |
| **Create setup file** is greyed out: **The root certificate isn't available right now.** | Wait a few minutes, then reload the page. |
| **The root certificate changed. Reload the page and try again.** | Reload the page, then download again. |

## Related guides

- [Manage device certificates](./manage-device-certificates)
- [Troubleshooting](./troubleshooting)
- [Installation SOP](../deploy-and-operate/installation-sop)
