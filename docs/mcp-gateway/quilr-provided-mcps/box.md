---
sidebar_position: 24
sidebar_label: "Box (folder rules)"
sidebar_custom_props:
  icon: FolderLock
description: "Connect Box through the Quilr-built Box MCP and limit which Box folders and files each Smart Group can reach, with read-only access where needed."
aliases: [Box, Box MCP, Box folder rules, X-Box-Folder-Rules]
---

# Box (folder rules)

Updated on 22 December 2026.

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
| App type | **User Authentication (OAuth 2.0)** for sign-in. A **Client Credentials Grant** or **JWT** server app does not work for sign-in. |
| Folder-path app | Needed when you use folder rules and people have subfolders shared directly with them. A second, read-only **Client Credentials Grant** app. See [step 6](#6-add-the-folder-path-app). |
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

1. In **General**, under **Connect now to load this server's tools**, click **Connect**. The server card shows the same prompt until someone connects.
2. Sign in to Box and click **Grant Access to Box**.
3. Back in QuilrAI, the server shows **Loading tools…** for a few seconds, then **Serving** with **10** tools.
4. From an AI app, ask it to run `box_get_restrictions`. It should show your Box account, `"mode": "unrestricted"` and `"smart_groups_received": true`.

### 6. Add the folder-path app

Do this step if you use `deny_folders` or `allow_folders` and anyone has a subfolder shared directly with them.

Box shows each person a folder's location from their own point of view. When someone has only a subfolder shared with them, Box shows it at the top of their **All Files**, without the folders above it. Without this app, the MCP can't see that such a subfolder sits inside a denied folder.

The MCP uses this app only to read where a file or folder really is. It never reads file contents with it.

1. In the [Box Developer Console](https://app.box.com/developers/console), click **New App**.
2. Enter a name, for example `QuilrAI Box folder paths`. Choose **Server Authentication (Client Credentials Grant)**. Click **Create**.
3. On the **Configuration** tab:
   - Set **App Access Level** to **App + Enterprise Access**.
   - Under **Application Scopes**, keep only **Read all files and folders stored in Box**.
   - Under **Advanced Features**, turn on **Make API calls using the as-user header**.
   - Click **Save**.
4. Have a Box administrator authorize the app: **Admin Console > Integrations > Platform Apps Manager**, add the app by its **Client ID**, and authorize it.
5. Copy the app's **Client ID** and **Client Secret**, and your **Box Enterprise ID**. The Enterprise ID is under **General Settings** on the app in the Developer Console.
6. In QuilrAI, on the Box server, open **General > Upstream authentication > Custom headers & query parameters** and click **Edit custom values**.
7. Add a third header and click **Save custom values**, then **Save settings**:

   | Name | Value |
   |------|-------|
   | `X-Box-Folder-Path-App` | `{"enterprise_id":"<Enterprise ID>","client_id":"<Client ID>","client_secret":"<Client Secret>"}` |

8. Run `box_get_restrictions`. It should show `"shared_content_check": "owner_path"`.

The app is used only for people in the same Box enterprise as `enterprise_id`. Its secret is stored with your other gateway settings, like the Box app's client secret from step 2, and the Box MCP never returns it in tool results or writes it to its logs.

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

### Subfolders shared directly with someone

Rules apply to a file or folder's real location in Box, not only to the location the person sees.

For example, deny `Atlas Projects`, and share only its subfolder `Atlas Monthly` with someone. That person sees `All Files/Atlas Monthly`. The MCP checks where `Atlas Monthly` really is, finds it inside `Atlas Projects`, and hides it.

To check the real location, the MCP needs the [folder-path app](#6-add-the-folder-path-app). `box_get_restrictions` shows how shared content is checked:

| `shared_content_check` | Meaning |
|------------------------|---------|
| `owner_path` | The folder-path app is set up. Shared content is checked against its real location. |
| `hidden_when_unverified` | No folder-path app. While any `deny_folders` rule applies, content other people shared with this person is hidden, even when it's outside the denied folders. |
| `path_app_wrong_enterprise` | `X-Box-Folder-Path-App` is set, but its `enterprise_id` isn't this person's Box enterprise. Shared content is treated as if there were no app. |

The MCP can't check content owned by people outside your Box enterprise. While a `deny_folders` rule applies, that content stays hidden.

### Change rules

1. On the server, open **General > Upstream authentication > Custom headers & query parameters** and click **Edit custom values**.
2. Enter the new rules as the `X-Box-Folder-Rules` value. Leave `X-Quilr-Gateway-Key` as it is; it keeps its saved value.
3. Click **Save custom values**, then **Save settings**.

Saved values are hidden, so paste the complete rules each time, not only the part that changed. `X-Box-Folder-Path-App` keeps its saved value too.

The new rules apply to the next call. Nobody needs to reconnect.

## Troubleshooting

| Error or symptom | Likely cause | Fix |
|------------------|--------------|-----|
| `redirect_uri_mismatch` on the Box page | The Box app is not a **User** app, or its redirect URI doesn't match | Create a **User** app and use the exact callback URL from QuilrAI. |
| `invalid_scope` / "Unsupported scope was requested" | Box AI is not turned on for the app | Turn on **Manage AI**, or set OAuth scopes to `root_readwrite` (step 3). |
| Server shows **0** tools | No administrator has connected yet | Click **Connect** and sign in to Box. The server shows **Loading tools…** for a few seconds, then 10 tools. |
| Every tool says the folder rules are invalid | `X-Box-Folder-Rules` is not valid JSON | Clear the value and paste the rules again. All tools stay blocked until it is fixed. |
| Calls are refused after a rules change | `X-Quilr-Gateway-Key` was removed or changed | Enter the gateway key from Quilr support and save again. |
| `smart_groups_received` is `false` | **Forward user claims** is off or not saved | Turn it on and click **Save settings**. |
| A call was blocked and you need to know which rule did it | A folder rule matched | Open the call in the server's **Inspect > Logs**. The banner names the item and the rule. See [See why a call was blocked](../monitor/analytics-and-insights#see-why-a-call-was-blocked). |
| A group rule doesn't apply | The group name doesn't match, or the person isn't in the group | Check the name in **Smart Groups**. |
| Folders shared with someone are missing, even outside denied folders | No folder-path app, so `shared_content_check` is `hidden_when_unverified` | Set up the [folder-path app](#6-add-the-folder-path-app). |
| `shared_content_check` is `path_app_wrong_enterprise` | The `enterprise_id` in `X-Box-Folder-Path-App` is wrong | Copy the Enterprise ID again from the app's **General Settings** and save the header. |
| Notes say `X-Box-Folder-Path-App` is not valid JSON | The header value is incomplete | Paste the whole value again, including all three fields. |
| Content from someone outside your company is hidden | Its owner is outside your Box enterprise, so its real location can't be checked | Expected while a `deny_folders` rule applies. |

## Related

- [Claims forwarding](../protect/claims-forwarding) - how the gateway sends a person's Smart Groups.
- [Adding MCP servers](../servers-and-connections/adding-mcp-servers) - custom headers and connecting OAuth servers.
- [OAuth permissions](../servers-and-connections/oauth-permissions) - choose which scopes a server asks for.
- [Tool visibility](../protect/tool-visibility) - turn individual tools on or off.
