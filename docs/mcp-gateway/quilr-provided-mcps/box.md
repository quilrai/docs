---
sidebar_position: 24
sidebar_label: "Box (folder rules)"
sidebar_custom_props:
  icon: FolderLock
description: "Connect Box through the Quilr-built Box MCP and limit which Box folders and files each Smart Group can reach, with read-only access where needed."
aliases: [Box, Box MCP, Box folder rules, X-Box-Folder-Rules]
---

# Box (folder rules)

Updated on 30 November 2026.

<div className="mcp-product-hero compact"><span className="mcp-product-kicker">CONTENT ACCESS</span><h2>Box for AI apps, limited to the folders you choose.</h2><p>Ten tools for search, reading, Box AI, uploads and folders, with folder rules per Smart Group.</p></div>

The Quilr-built Box MCP lets AI apps search and read Box content. You decide which folders and files each group of people can reach.

Each person signs in with their own Box account, so Box's own permissions apply first. Folder rules can only narrow that access further. They never grant access a person doesn't already have in Box.

## Tools

| Tool | What it does | Changes data? |
|------|--------------|---------------|
| `box_get_restrictions` | Shows the signed-in Box account and which folders the rules allow | No |
| `box_search` | Searches files and folders by keyword | No |
| `box_list_folder` | Lists what is inside a folder | No |
| `box_get_items` | Gets details for up to 20 files or folders | No |
| `box_read_file` | Reads a file's text, cut at `max_chars` with `truncated: true` when longer | No |
| `box_ai_ask` | Asks Box AI a question about up to 25 files | No |
| `box_ai_extract` | Extracts values from up to 25 files with Box AI | No |
| `box_upload_file` | Uploads a new file or a new version | Yes |
| `box_create_folder` | Creates a folder | Yes |
| `box_move_item` | Moves a file or folder | Yes |

The MCP has no delete, sharing or collaboration tools, so content can't be shared out of a restricted folder.

Keep the write tools off in [Tool visibility](../protect/tool-visibility) until they are approved.

## Before you start

| Item | Requirement |
|------|-------------|
| Box account | A Box administrator who can create apps in the Box Developer Console. |
| App type | **User Authentication (OAuth 2.0)**. A **Client Credentials Grant** or **JWT** server app does not work. |
| Redirect URI | The exact **OAuth callback URL** QuilrAI shows, normally `https://mcpgateway.quilr.ai/oauth/callback`. |
| Gateway key | The Box MCP's gateway key. Quilr support gives it to you. |

## Set up Box

### 1. Create the Box app

1. Open the [Box Developer Console](https://app.box.com/developers/console) and click **New App**.
2. Enter a name, for example `QuilrAI Box MCP`, and choose **User** as the app type. Click **Create**.
3. On the **Configuration** tab, under **OAuth 2.0 Redirect URIs**, remove the default URI and add the exact callback URL from QuilrAI.
4. Under **Application Scopes**, keep **Read all files and folders stored in Box** and **Write all files and folders stored in Box**. Turn on **Manage AI** if your Box plan includes Box AI.
5. Click **Save**.
6. Copy the **Client ID** and **Client Secret** from **App Details > Credentials** into your secret manager.

:::warning Box AI must match your scopes
The MCP asks for Box AI access by default. If **Manage AI** is not available or not turned on for your app, Box rejects sign-in with `invalid_scope`. Fix it in step 3 below.
:::

### 2. Add the server to the MCP Gateway

1. Go to **Settings > AI Gateway > MCP Gateway** and click **Add MCP**. Choose **Remote server**.
2. Enter a **Name**, for example `Box (folder rules)`, and the **Server URL** `https://box.mcp.quilr.ai/mcp`.
3. Keep **Auto-detect (recommended)** under **How the gateway signs in**.
4. Open **Custom headers & query parameters** and add two headers:

   | Name | Value |
   |------|-------|
   | `X-Quilr-Gateway-Key` | The gateway key from Quilr support |
   | `X-Box-Folder-Rules` | `{"rules":[]}` to start with no restrictions |

5. Click **Check and continue**. Enter the Box **Client ID** and **Client Secret**, and finish adding the server.

Do not choose **OAuth passthrough**. The gateway holds your Box app credentials and each person's tokens, and sends only their Box token to the MCP.

### 3. Match the Box scopes

Skip this step if **Manage AI** is turned on for your Box app.

1. On the server, open **Configure > General > Permissions**.
2. Under **OAuth scopes**, enter `root_readwrite`. Click **Save settings**.

The Box AI tools (`box_ai_ask`, `box_ai_extract`) won't work without Box AI. All other tools work normally.

### 4. Turn on Forward user claims

Folder rules for a Smart Group need to know which groups each person is in.

1. In **General**, turn on **Forward user claims**.
2. Click **Save settings** in the footer.

See [Claims forwarding](../protect/claims-forwarding) for what the server receives.

### 5. Connect and check

1. In **General**, under **Connect OAuth to discover tools**, click **Connect to fetch capabilities**.
2. Sign in to Box and click **Grant Access to Box**.
3. Confirm the server shows **Serving** with **10** tools.
4. From an AI app, ask it to run `box_get_restrictions`. It should show your Box account, `"mode": "unrestricted"` and `"smart_groups_received": true`.

## Write folder rules

Folder rules are a JSON value in the `X-Box-Folder-Rules` header. Each rule says who it applies to and what it limits.

```json
{"rules": [
  {"name": "hide-finance", "groups": ["*"], "except_groups": ["Finance"], "deny_folders": ["123"]},
  {"name": "contractors", "groups": ["Contractors"], "allow_folders": ["456"], "read_only": true}
]}
```

In this example, only the **Finance** group can see folder `123`. The **Contractors** group can see only folder `456`, and can't change anything.

| Key | Meaning |
|-----|---------|
| `name` | A label shown in `box_get_restrictions`. |
| `groups` | Smart Groups the rule applies to. `"*"` means everyone, and is the default. |
| `except_groups` | Smart Groups the rule never applies to. |
| `allow_folders` | Folder IDs. When set, people reach only these folders and everything inside them. |
| `deny_folders` | Folder IDs hidden with everything inside them. Always wins over `allow_folders`. |
| `deny_files` | File IDs hidden. |
| `read_only` | Blocks upload, create folder and move. |

Folder and file IDs are the numbers in Box URLs, for example `app.box.com/folder/123`.

Group names match the **Smart Groups** names in the console, ignoring upper and lower case.

### How rules combine

- Only rules that apply to the person count.
- Allowed folders from all of them add together. Denied folders and files add together, and a deny always wins.
- If any applied rule is `read_only`, the person is read-only.
- No rules, or `{"rules":[]}`, means no restrictions beyond Box's own permissions.

### What people see

- Hidden folders and files don't appear in lists or search results.
- Opening a hidden item by its ID returns **Item not found**, so rules don't reveal what exists.
- With `allow_folders`, the top level shows only the allowed folders.
- With `read_only`, writes are refused and nothing changes in Box.

### Change rules

1. On the server, open **General > Upstream authentication > Custom headers & query parameters** and click **Edit custom values**.
2. Select everything in the `X-Box-Folder-Rules` value, delete it, then paste the new rules.
3. Enter the `X-Quilr-Gateway-Key` value again.
4. Click **Save custom values**, then **Save settings**.

:::warning Enter both values every time
Saving replaces every custom header, and saved values can't be shown. Enter the gateway key again each time, or calls are refused. Clear the rules field before you paste, because typing adds to what is already there.
:::

The new rules apply to the next call. Nobody needs to reconnect.

## Troubleshooting

| Error or symptom | Likely cause | Fix |
|------------------|--------------|-----|
| `redirect_uri_mismatch` on the Box page | The Box app is not a **User** app, or its redirect URI doesn't match | Create a **User** app and use the exact callback URL from QuilrAI. |
| `invalid_scope` / "Unsupported scope was requested" | Box AI is not turned on for the app | Turn on **Manage AI**, or set OAuth scopes to `root_readwrite` (step 3). |
| Server shows **0** tools | No administrator has connected yet | Click **Connect to fetch capabilities** and sign in to Box. |
| Every tool says the folder rules are invalid | `X-Box-Folder-Rules` is not valid JSON | Clear the value and paste the rules again. All tools stay blocked until it is fixed. |
| Calls are refused after a rules change | The gateway key was not entered again | Enter `X-Quilr-Gateway-Key` and save again. |
| `smart_groups_received` is `false` | **Forward user claims** is off or not saved | Turn it on and click **Save settings**. |
| A group rule doesn't apply | The group name doesn't match, or the person isn't in the group | Check the name in **Smart Groups**. |

## Related

- [Claims forwarding](../protect/claims-forwarding) - how the gateway sends a person's Smart Groups.
- [Adding MCP servers](../servers-and-connections/adding-mcp-servers) - custom headers and connecting OAuth servers.
- [OAuth permissions](../servers-and-connections/oauth-permissions) - choose which scopes a server asks for.
- [Tool visibility](../protect/tool-visibility) - turn individual tools on or off.
