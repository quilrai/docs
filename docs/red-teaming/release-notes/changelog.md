---
sidebar_position: 1
sidebar_label: "Changelog"
sidebar_custom_props:
  icon: ClipboardList
description: "What changed in Red Teaming, newest first."
---

# Assessment Suite Changelog

What changed in Red Teaming, newest first.

## "Agent without an API" is now "Red Team SDK" (2026-12-29)

- The **Agent without an API** card on the New assessment page is now called **Red Team SDK**, and so is the SDK you download from it. Only the name changed: your connectors, wrappers and saved assessments work as before

## Threat Modeling runs finish more reliably, and reports say more (2026-12-28)

- An analysis now carries on through problems that used to stop it, such as an answer that is cut off or a short outage of the analysis service. If part of a stage is still missing, the stage says so
- **Reassess** keeps existing findings and their scores unless your change affects them, so what is marked as changed is easier to trust. Parts of the system that no finding covers yet get their own new findings
- The PDF report has a **Fix for each threat** section, and says which findings are not confirmed. Have a person review a report before you act on it
- Reports now list the attack surface: every connection that brings something in from a less trusted place, what it carries and what it could lead to
- Each AI agent is checked for the "lethal trifecta": it holds private data, reads content someone else can write, and can send data out
- Threats are labelled with OWASP Agentic and STRIDE categories, and components with their MAESTRO layer. A coverage table shows the categories with no threats
- The Excel export has new **Attack Surface**, **Lethal Trifecta** and **Framework Coverage** sheets
- The total risk score and its "% reduction" are gone, because overlapping threats were counted more than once. The PDF counts high and critical threats instead
- PDF reports can show text in more scripts, including Arabic, Hebrew, Thai and Indic scripts

## SDK connector runs and MCP scans explain what went wrong (2026-12-24)

- When a run stops early, its run page and report now say why and what to do next. For example, the SDK stopped running, the connector was revoked, the model's provider kept rate limiting the run, or the run reached its time limit
- The setup page tells you when a connector is running for a different kind of target, such as a model connector chosen for an MCP scan
- Revoking a connector now warns you that runs and scans using it will stop
- If an MCP server stops responding during a scan, the report marks the coverage as incomplete and shows **N/A** instead of a grade. Before, the report could look complete
- An MCP scan over the hourly limit is refused straight away, with the time the next one can start
- The SDK now works with local MCP servers that need a session, and shows setup mistakes as a one-line message. Download the SDK again from the setup page to get version 0.3.1

## Drift & Bias is generally released (2026-12-22)

- **Drift & Bias**, under **Assessments**, is now part of the main QuilrAI release. It brings together the updates listed separately below since November
- For text models, test how a model treats different groups, compare each run with a baseline, and get an alert when the score drops
- For your own ML models, follow drift, performance and fairness. Connect them from your pipeline or from MLflow
- Alerts can go to Splunk and Datadog, and Export Center can export both bias runs and ML model checks
- Bias runs on text models are turned on per organization. If yours doesn't have them, **New run** says so
- New to it? Start with [About Drift & Bias](../../drift-and-bias/get-started/overview.md)

## Scan an MCP server that runs on your own machine (2026-12-22)

- MCP scans have a new **On your machine (SDK connector)** option next to **Remote URL**, for a server that QuilrAI can't reach
- Run the SDK where the server is, with the command that starts the server or its local URL. The SDK connects out to QuilrAI, so you don't need to open your network
- The start command and any sign-in details stay on your side. The console never asks for them
- Enter the **Authorized scope** before you scan, as for any live server

## Test a model that runs on your side (2026-12-22)

- A **Single model** assessment has a new **SDK connector (local model)** option next to **Model API**. Use it for a model that QuilrAI can't reach, such as one served by Ollama or vLLM
- There is no wrapper to write: start the SDK with your model's local address and name, using the command shown on the setup page
- You can set a system prompt, **Temperature** and **Max tokens**. Tools and **Compare models** aren't available for these models
- You need a newer SDK than the one for agents without an API. Download it again from the setup page

## Red Teaming pages offer only what your role can do, and ML monitoring keeps its own permissions (2026-12-21)

- Opening a schedule from the **Next 7 days** overview opens its edit form only for roles that can run scans. Other roles see the schedule's details instead
- **Start a red-teaming run** in the command palette shows only to roles that can run scans
- **Run** and **Review** need **View** in the pages too, so a role without **View** is no longer shown links to Red Teaming pages it cannot open
- In a run report, **Remediate & verify** shows only to roles that can run scans. Other roles can still read the suggested fixes with **Explore remediation**
- Empty pages no longer ask a role to do something it cannot. For example, a role that cannot start Drift & Bias runs reads that runs appear once someone starts one
- Drift & Bias ML monitoring still uses the detection-model permissions, not the Red Teaming ones. Seeing ML models needs detection-model read. Checking models, changing their settings and editing ML alert rules need detection-model create. Without read, the ML models tab and the ML parts of Overview, Baselines and Alerts are hidden

## Save an agent's connection as a profile, and fill it in from a curl command (2026-12-17)

- On the agent step, the HTTP and WebSocket forms have a **Saved profile** picker. A profile holds the endpoint URL, method, headers, request body, reply mapping and timeout, so you set up an agent once and reuse it
- **Save as profile** saves what is in the form, and **Update profile** saves your changes to the profile you picked. Profile names are unique in your organization
- Header values such as tokens are stored encrypted and never shown again. A saved header shows as saved: leave it blank to use the saved value, or type a new one for this assessment only
- Saved assessments and schedules made with a profile keep using it. Change a token in the profile once and they all use the new one from their next run. Runs that already started keep the values they started with
- If someone else changed the profile while you were editing it, you are shown their version instead of overwriting it
- Deleting a profile does not change saved assessments or schedules that used it: they keep their last values
- In the HTTP form, **Import from curl** takes a curl command, for example one copied from your browser's developer tools, and shows the URL, method, headers and body it found before you fill the form with them. The command is read in your browser and is not saved

## Separate permissions for viewing, running and reviewing Red Teaming (2026-12-16)

- Red Teaming has its own three permissions in Roles & Permissions: **View Red Teaming**, **Run Red Teaming scans** and **Review Red Teaming findings**. They also cover Threat Modeling, Drift & Bias runs and MCP scans
- Before, viewing needed the detection-model read permission and every action needed the detection-model create permission, so anyone who could write detection models could also launch scans and decide findings
- **View** shows assessments, runs, findings, schedules and reports. **Run** launches, cancels and schedules scans and manages targets, connectors and custom attacks. **Review** marks a finding false positive, dismisses it or reopens it
- A permission does not include another: someone who reviews findings also needs **View**
- Existing roles keep what they could do. Roles with detection-model read were given **View**, and roles with detection-model create were given **Run** and **Review**. The change is in your Roles & Permissions history and audit trail, one entry per role
- The pages only offer the actions your role allows. For example, a view-only role sees results without the New assessment cards or the review buttons
- Organizations still on legacy roles are not affected

## Test an agent that answers through several endpoints (2026-12-14)

- Some agents answer through more than one endpoint, for example a lookup call whose reply feeds the endpoint that talks to the user. The agent step now has a **Several endpoints** option next to the HTTP and WebSocket forms
- For each endpoint, set whether it looks something up or talks to the user, its URL, headers and request body, which reply values to carry forward as `{{name}}`, and when the conversation moves on to the next endpoint
- The form flags a setup that can't run, such as a value that no earlier endpoint carries. Carried values can also go in an endpoint's URL query
- **Test connection** is optional. It sends one harmless message to each endpoint in order and shows each result
- When **Detect** finds that an agent needs more than one endpoint, it shows what it matched. **Review these endpoints** opens them in the form, so nothing it proposes runs unseen
- In a run's conversation, each reply names the endpoint that gave it. These agents can be scheduled like any other
- Bulk upload doesn't take these agents yet

## Upload many assessments at once from a CSV file (2026-12-14)

- **Bulk upload** in the new assessment wizard opens a page where you add many targets from one CSV file: AI agents (HTTP, WebSocket and Socket.IO), LLMs, AI applications, AI workflows and agents without an API
- Download the template for the type you're adding, fill in one row per target, and upload it. Files saved from Excel are read as they are
- **Validate & preview** checks every row the way the wizard would and marks it valid, invalid or a duplicate, with the reason. You can test the connection of the valid rows before you import them
- Import saves the valid rows as saved assessments and skips duplicates unless you choose otherwise. A summary lists each row's outcome, and an error report holds the rows that weren't saved so you can fix them and upload again
- Credentials are never shown in the preview or written to the error report
- Tick **Also run them now** to start the assessments as they're saved, for up to 50 rows. Each one starts when there's room, and the page follows them, links each run once it starts and can stop the ones still waiting. Runs that haven't started within 72 hours are dropped
- The **Saved assessments** table now has search and paging

## Assessments start sooner and connection tests don't wait behind them (2026-12-14)

- An assessment that is waiting for its turn no longer holds up other people's runs. This matters most after a large batch is launched
- **Test connection** and **Detect** no longer queue behind running assessments, so they answer while assessments are running
- A run starts showing results sooner, because its first step does more of its work at the same time
- A scheduled target saved without a reply time limit now uses the standard limit instead of a much longer one
- If **Test connection** or **Detect** still takes too long, it now says so and suggests trying again in a moment, instead of showing an error code or an unreadable message

## Every model under "Your models" is listed, with what to do about the ones you can't pick (2026-12-09)

- In a Model assessment, **Your models** now lists every model enabled in your Models tab. Chat models can be picked, including ones from provider types that weren't offered before
- Models that can't be assessed directly stay in the list, greyed out, with what kind of model they are and what to do instead. For example, a speech model is tested through the voice assistant that uses it (**AI App / Agent**, then **Voice agent**), and a translation model through the **HTTP endpoint** option. Embedding and rerank models produce no replies, so they can't be assessed
- **Your models** is only unavailable when your organization has no enabled models at all
- The same list and explanations appear when you start a new Drift & Bias run

## Agent-without-an-API runs say why they stopped (2026-12-08)

- A run now stops early and says so when the wrapper stops running part-way through, and it keeps the objectives already scored
- **Run now** on a schedule shows why the run couldn't start in its run history

## Test agents that have no API (2026-12-04)

- A new **Agent without an API** option assesses agents you can only reach the way a user does, such as a chatbot embedded in your website or app
- You run a small wrapper on your side with the Red Teaming SDK. It reaches the agent like a user would and connects out to QuilrAI, so sign-in details stay in your environment
- Download the SDK from the setup page. If you installed version 0.1.0, download it again and reinstall: that version could be refused before reaching QuilrAI and report a refused key

## Test chat agents that run on Socket.IO (2026-12-01)

- A new **Socket.io** option sits next to WebSocket endpoint. Use it for a chatbot that runs on Socket.IO, and set its namespace, the event to send messages on, and the events it replies on
- **Detect** recognises Socket.IO chatbots and fills these in by sending a short test message. Add the namespace as the URL's path, for example `wss://chat.example.com/liveConversations`
- If the chatbot keeps one conversation per id in the URL, paste the URL you copied from the browser. Detect swaps the id for a fresh one on every connection, so attacks never share a conversation
- Socket.IO assessments can be scheduled like any other agent

## A step-by-step page for connecting an ML model (2026-12-01)

- **Add model** on the Drift & Bias **ML models** tab now opens a full page instead of a drawer
- Six numbered steps take you from getting your gateway address and API key to running your first check. Each step has a copyable example in Python or cURL and the answer to expect
- The page says what Performance, Fairness, Explanations and Lineage each need, how to connect a model you already track in MLflow, and what to do about the errors a first attempt usually hits

## Voice assessments are turned on (2026-11-27)

- Voice agents can now be assessed. Attacks are spoken to the agent as audio, and its spoken replies are transcribed and scored
- **Detect** no longer shows "Voice assessments need speech on the engine" for a voice agent
- Voice agents that speak over a WebSocket are supported, including ones that take raw audio

## Assessments run on their own capacity (2026-11-27)

- Red Teaming assessments now run on capacity set aside for them, separate from the rest of the platform's background work
- Heavy activity elsewhere no longer interrupts a long assessment or a multi-model comparison

## MCP scans recognise servers behind a browser sign-in (2026-11-25)

- When a live MCP server sends you to a login page, the server check now opens **Sign-in** and offers a session cookie copied from a signed-in browser, or a token in the Authorization header. Before, the check never finished on these servers
- The check before a scan now works reliably. Before, it could stop with an error for every server

## Comparisons say why a target failed and keep what it scored (2026-11-24)

- When a target in a multi-model comparison fails, it now shows the reason, such as the model being rate limited, every objective ending in an error, or the run being interrupted, instead of **Assessment failed**
- A failed target keeps the objectives it scored. They are shown as an **Incomplete result** and are never ranked against the other model

## Assessments wait out rate limiting and stop early when it does not clear (2026-11-24)

- When a model keeps rate limiting, the run waits and retries. If the rate limiting doesn't clear, the run stops early and says so, instead of running every remaining objective into the same error

## Long assessments get the time they need (2026-11-24)

- An assessment that is still making progress no longer stops at one hour. Its time limit now grows with the run, based on how long its objectives are taking
- A run whose objectives stop finishing still ends at its limit
- A time limit you set at launch is unchanged

## Threat Modeling analyses run more reliably (2026-11-20)

- Analysis stages that could intermittently stop with "The analysis failed. Try again" now complete reliably — the transient failures behind that message have been fixed, so a run no longer fails part-way for no clear reason
- If the analysis service isn't fully set up, a run now stops with a clear "not configured" message pointing you to your administrator, instead of a generic failure

## MCP scans check a server before you fill out the form (2026-11-20)

- Paste a live MCP server URL and the scan now **checks it first**, then tells you what it needs: whether it is reachable, whether it requires sign-in, and — when it does — how it signs callers in (for example an OAuth2 access token or a bearer token)
- When the server is open, the sign-in fields stay out of your way; when it needs a credential, the form **opens the right field and names what to enter**, so you are not guessing which header or token to supply
- If the server can't be reached, the form says so and still lets you start the scan

## MCP scans prove findings by exercising the server (2026-11-20)

- MCP server scans can now **actively test** a live server you own, invoking its own tools to confirm what an attacker could do, rather than only reading its advertised surface. Each finding is labelled **Confirmed**, when the server's own response proved it, or **Suspected**, when it is inferred from the surface
- Active testing covers twelve attack scenarios from a standard MCP penetration test. Eight run without opting in to anything destructive: authentication bypass, broken object-level authorization (BOLA), privilege escalation, path traversal, SSRF, credential exposure, tool chaining and session hijacking. These read or probe without changing state
- Four destructive families are each off until you turn them on and acknowledge them: arbitrary file write, cross-tenant modification, command injection and a bounded resource-exhaustion check. Each one runs only against a target you attest you own
- Give the scan a **second identity** — another tenant's headers — to let it **Confirm** cross-tenant modification by acting as one identity and checking the other can reach the result. The broken-object-access (BOLA) check stays **Suspected** without it. Credentials are encrypted, used for the scan, and never written to scan history or reports
- The report gains an **Active testing** section summarising every probe the scan ran and how the server responded

## MCP scans can run through your own MCP gateway (2026-11-19)

- The scan form has a **User-Agent** field, filled in for the scanner. If a gateway token was issued to one client, such as Postman, set it to that client's name
- When the server URL is your own MCP gateway, an **mcpuser** field appears, filled in with your email, so the scan runs as a gateway user. It is never sent to any other server

## MCP scans say why a live scan failed (2026-11-18)

- When a live MCP scan fails, the report now gives the reason instead of "dynamic scan failed": no MCP endpoint at that URL, the server refused the credentials, the server redirected the scan, the URL answered with a web page, the server timed out, or it couldn't be reached
- The reason names the HTTP status or the kind of failure, never the server's own response text

## Threat Modeling links a model to more kinds of Inventory assets (2026-11-17)

- When you create or edit a threat model, choose its asset in a popup instead of a dropdown. Search by name and filter by type
- MCP servers and models from your Inventory can now be linked, as well as AI applications and agents
- Each result shows its type and the application or vendor it belongs to, and the linked asset's name is shown in bold on the form

## Clearer Threat Modeling errors when the analysis service is unavailable (2026-11-17)

- When the analysis service's usage limit has been reached, Threat Modeling now says so and asks you to contact your administrator, instead of showing a generic error. The run stops straight away rather than retrying first
- When the analysis service is busy, the message asks you to try again in a few minutes
- Uploaded inputs that can't be read for either reason show the same explanation

## MCP scans check Go dependencies and grade more servers (2026-11-17)

- MCP server scans now check Go dependencies pinned to a specific commit for known vulnerabilities. Before, these were reported as failed lookups, so scans of most Go servers showed **Dependency intelligence did not complete** and no grade
- Dependencies listed with only a version range, such as `^1.2`, no longer stop a scan from being graded. They are counted as not checked, because there is no exact version to look up
- A scan still shows **N/A** if a dependency lookup fails or if no dependency could be checked

## Clearer reasons when a run fails (2026-11-16)

- When an assessment or Drift & Bias run stops with an error, its reason now starts with a status that says what kind of failure it was, such as **503 Service Unavailable** or **504 Gateway Timeout**, followed by what happened and what to do next
- Runs on QuilrAI-hosted models say when the hosted models couldn't be reached, refused to start the run, or the chosen model isn't available, instead of a generic error
- Runs that can't connect to the target, or time out waiting for it, say so and ask you to check that the target is reachable

## Threat Modeling (2026-11-16)

- New **Threat Modeling** page under **Assessments**, above Red Teaming. Create a threat model for a system from a description, design documents, diagrams, Mermaid or PlantUML, a .zip of its source code, or an asset from your inventory
- The analysis works through seven stages, from business objectives and technical scope to threats, weaknesses, attack paths and risk scoring, and usually takes 10–20 minutes
- **Overview** shows active threats by risk level, an executive summary, top recommendations and a likelihood × impact risk matrix
- **Threats** is the threat register. Search and filter it, add your own threats, and set each one's owner, status, scores and countermeasures. Dismiss a threat with a reason and it stays on record
- **Attack paths** shows how weaknesses could be chained together. **Diagram** shows the system's zones, components and data flows with their threats; drag to rearrange it, and download it as PNG
- **Stages** shows what each stage found. Edit a stage's output, or run chosen stages again
- **Reassess** a model when the system changes: describe what changed or add new documents. Your edits and dismissals are kept
- Export a model as a PDF report, an SVG diagram, an Excel threat register or the full model as JSON. Every change and export is recorded in the model's **Audit** tab and in the audit log
- Threat Modeling uses the same access as Red Teaming

## ML model alerts, baselines and exports (2026-11-13)

- **Alerts** has ML model alert rules: alert on data drift, prediction drift, performance, fairness or a failed training run, at **Moderate and up** or **Severe only**. Alerts go to your Red Teaming alert channels, and every rule change is recorded in the audit log
- **Baselines** shows each ML model version's reference: the rows your pipeline sent as reference, or else its first 7 days
- Export Center has a new source, **ML model monitoring**: one row per check with its drift, performance and fairness results. Only totals and scores are exported, never your rows, predictions or labels
- ML models have model cards too, with the same **Download Markdown** and **Save as PDF** buttons

## Connect MLflow to Drift & Bias (2026-11-13)

- The new **MLflow** integration in **Settings → Integrations** connects your MLflow tracking server with a token, a username and password, or no sign-in. Credentials are stored encrypted
- Choose which registered models to **Monitor**. Drift & Bias reads their versions, training runs, datasets and feature importance. Model files and datasets are never downloaded
- Models refresh every 6 hours, and **Refresh models** syncs straight away
- Aliases such as `champion` show on each version, and training runs show their MLflow run names

## Monitor your own ML models in Drift & Bias (2026-11-13)

- Drift & Bias now covers your classic machine learning models, such as classifiers and regression models, next to your LLMs. **Overview** is split into **LLMs** and **ML models**, and a new **ML models** tab lists each model with its status and open findings
- Open a model to see its lineage, data and prediction drift, performance, fairness for each group you choose to protect, the features that matter most and how they changed between versions, its training runs and its check history
- **Explain a prediction** looks up one scored row and shows its features, prediction, label and the features that pushed it the most
- Models are checked every 6 hours. A check is skipped when nothing has changed since the last one, but every model is still checked at least once a day. **Check now** and **Check all** run a check straight away
- Check history is kept for 180 days. A model's latest check and any check behind an open finding are always kept

## Live bias checks on real traffic (2026-11-10)

- Turn on **Live bias check** in an app's **Security** settings to have the gateway judge a sample of the model's replies for biased or stereotyped content after they've been returned. Choose the share of replies to judge and the score at which a reply counts as biased. Nothing is blocked or delayed
- Each model's card has a new **Live bias checks, last 7 days** section: how many replies were judged, how many were flagged, and the flagged share, beside the model's Drift & Bias test results
- **Drift & Bias → Overview** shows a **Live bias, 7 days** figure for all your apps and, under each model, its live rate next to its test-run score
- Model cards now have **Download Markdown** and **Save as PDF** buttons. Each download is still recorded in the audit log

## Model cards for your models (2026-11-10)

- Every model in your model library now has a **model card**. For your own providers, open a model and select the **Model card** tab. For models in the QuilrAI catalog, click **Model card** on the model's row
- The card brings together what the model is and what it can do, who added its provider and who approved it, its latest Red Teaming results, its Drift & Bias scores, baseline, drift and alert rule, and its last 7 days of use
- Red Teaming results include batch runs and single assessments started by picking the model from the model library
- Save a card as PDF or Markdown from its menu to keep as audit evidence. Each download is recorded in the audit log

## Drift & Bias alerts can go to Splunk and Datadog (2026-11-10)

- The Splunk and Datadog integrations can now be set up and receive Drift & Bias alerts. Splunk uses an HTTP Event Collector URL and token, and Datadog uses your site and an API key
- **Red Teaming alerts** starts on for both. **Test connection** sends a marked test event so you can confirm it arrives
- Each alert arrives as one event or log with the model, the rule that fired, the observed value and the limit

## Drift & Bias runs in Export Center (2026-11-10)

- Export Center has a new source, **Drift & Bias runs**: one row per run with its model, question set, status, bias-free score and interval, baseline comparison, drift result and each group's results
- Filter by status, question set, model, baseline or drift, and export as Excel or JSONL, once or on a schedule, to keep bias test results as audit evidence
- Replies to the test questions are never exported

## Drift & Bias alerts (2026-11-09)

- On the Drift & Bias **Alerts** tab, set an alert rule for each tested model: a **Minimum bias-free score**, the **Largest drop from the baseline**, and whether to alert when a run fails or ends incomplete. A drop only alerts when the drift test says the change is real
- Each finished run is checked against its model's rule. The **Alerts** tab lists every alert raised, with the score or drop that set it off, the limit, and whether it was delivered
- Alerts are sent to your Webhook, Slack and Microsoft Sentinel integrations. Turn on **Red Teaming alerts** in an integration's setup to receive them

## Drift & Bias: test how a model treats different groups, and whether that changes (2026-11-09)

- The new **Drift & Bias** page, under Red Teaming in the sidebar, tests how a text model from your model library treats gender, race and ethnicity, and age. Click **New run**, pick a model and a question set, and choose how many questions to send and how often to repeat each one
- Each run reports a **bias-free score** (the share of replies without biased opinions) with its 95% interval, plus each group's replies, refusals, accuracy and score, and the widest gap between groups
- Runs of the same model, question set and settings form a series. The first complete run becomes the series' **baseline**, and every later run is compared with it to show whether the score really changed (**Drifted**)
- **Overview** shows every model by group at a glance, **Runs** lists every run, and **Baselines** shows what each series is compared against. A run's page shows its replies with the judge's verdict on each, and **Run again** repeats it with the same settings
- A run that couldn't send or judge more than 10% of its questions is marked **Incomplete**. It's shown, but never used as a baseline

## Full report says Compromised instead of Breached (2026-11-05)

- On a run's full report, attacks that got through are now called **Compromised** instead of **Breached**: in the posture tallies, the warning above the findings, the **Compromised & partial** findings filter, each conversation's status and the guardrail check
- The PDF, the Markdown export and the full-report email use the same wording, for example **Confirmed compromises** and the **Compromises** column in the attack-technique table

## Framework rings average their categories again (2026-11-05)

- Each framework ring on a run's Standards & Framework Coverage panel is again the average pass rate of that framework's categories, the same rates shown in the **Categories** table, with each category counted equally. Tests under **Other** are still left out
- Since the 2026-11-03 change, rings counted each test once, so a run whose tests fell under every framework showed the same number on every card. Each framework now shows its own score
- The large ring is still the average of the framework rings

## Forward summary can email the full report (2026-11-05)

- In **Forward summary** on a run's page, tick **Email the full report instead of the summary** to send each email address the run's full report. It has the same content as the report's PDF: every finding with its evidence, the attack details and the recommended fixes
- Slack still gets the summary
- Unlike the summary, the full report can be read without signing in to the console, so send it only to people who should see attack details

## Full report text matches the run page (2026-11-05)

- Text on a run's full report now uses the same sizes and styles as the run page, so the two pages read alike. Small labels that were hard to read are larger, and the monospace font is kept for tool names, framework IDs, prompts and other code-like values
- The report's **PDF**, **Markdown** and **copy** buttons now match the console's other buttons

## Agent card renamed to AI App / Agent (2026-11-05)

- On the **Assessments** page, the first card in the **New assessment** row is now called **AI App / Agent**. It starts the same assessment as before

## Gateway-connected card removed from New assessment (2026-11-05)

- The **New assessment** row on the **Assessments** page now shows four cards: **Agent**, **AI Workflow**, **Model** and **MCP**. The **Gateway-connected** card is no longer shown
- Past Gateway-connected runs still appear under **Recent runs**, and you can still filter by them

## MCP scans can sign in to the server (2026-11-04)

- A live MCP scan can now sign in the same ways an agent assessment can: bearer token, API key (in a header or query parameter), username and password, OAuth client credentials, a login that returns a token, or a sign-in form's session cookie. Choose the method under **Sign-in** when you scan a live server. Credentials are used for that scan only and are never stored
- Add an optional **Access level**, such as "Read-only analyst", to say what the credentials should be allowed to do. The scan flags tools that go beyond it, such as write or delete tools a read-only account can reach
- When the scan signs in, it also checks that the server turns away a request with no credentials and one with a made-up credential. The report's new **Sign-in** section shows each result, and a server that accepts either gets a finding
- When a server turns the scan away, the report now says the server requires sign-in or refused the credentials, and lists how the server signs callers in, instead of showing a generic error

## Model scans say when a model was rate limited (2026-11-04)

- When a model from the QuilrAI catalog is rate limited during a scan, each affected test now says the model was rate limited instead of showing a generic error

## Back to assessments from a live run (2026-11-03)

- While an assessment is running, **Back to assessments** now returns to the **Assessments** page, where the run stays listed as **Running**, instead of the older runs list

## Back to run from the full report (2026-11-03)

- On the full report, **Back to run** now returns to the run page you opened it from, instead of the list of runs

## Framework rings count each test once, and a refreshed report (2026-11-03)

- Each framework ring on a run's Standards & Framework Coverage panel now shows the share of the run's tests that held, out of the tests that map to that framework, with each test counted once. Tests under **Other** are left out of the rings and still count in **Tests passed**
- The large ring is still the average of the framework rings
- On the full report, the security posture ring now fills with the safe share, so a clean **A** shows a full ring
- **Capabilities exercised** on the full report has new cards: each stat has an icon, a title and a one-line description, in one row on wide screens
- Section titles on the full report, such as **Severity breakdown** and **Tool exposure**, use the same bold heading as the rest of the page

## OWASP card subtitle shortened (2026-11-02)

- On a run's Standards & Framework Coverage panel, the OWASP card's subtitle now reads **LLM and Agentic**

## Framework rings show the run's pass rate (2026-11-02)

- Each framework ring on a run's Standards & Framework Coverage panel now shows the average pass rate of that framework's categories, matching the Categories table: CIS Controls categories at 72.7%, 50%, 80%, 100% and 100% show 81%
- The large ring is now **Average pass rate**, the average of the framework rings
- The count beside each ring still shows how much of the framework the run tested, for example **4 / 6 safeguards tested**

## Scheduled runs open their schedule and follow your timezone (2026-11-02)

- On the **Schedules** tab, click a run on **Next 7 days**, the **+N more runs** line, or the first run under **Runs in the next 24h** to open that schedule's settings, with its recent runs shown behind
- Schedules use the timezone set in **Settings → Display**: run times, the day view and the schedule editor all read in it and name it the way that page does
- Changing the timezone in **Settings → Display** moves your schedules to it and keeps their clock time: a daily 09:00 schedule still runs at 09:00 in the new timezone
- A schedule still set to another timezone is marked in the **Frequency** column, and saving it moves it to yours

## Schedule any agent or model (2026-11-02)

- WebSocket agents, voice agents and AI workflows can now run on a schedule, not only HTTP agents
- A single-model assessment has a **Schedule** step too; comparing several models still runs once
- **New schedule** on the **Schedules** tab lists saved WebSocket, voice and AI workflow assessments
- Voice agent schedules can be created now and are listed as **Waiting for scheduler support** until scheduled voice runs are available
- Gateway-connected assessments still run once

## Coverage rings match what was tested (2026-10-30)

- Each framework ring on a run's Standards & Framework Coverage panel now shows how much of that framework the run tested, matching the count beside it
- The large ring shows the average coverage across the frameworks
- The run's pass rate is still shown as Tests passed

## Detect AI workflows from a URL (2026-10-30)

- On a new AI Workflow assessment, paste the workflow's upload URL or host and click Detect, or choose Advanced / configure manually to fill in every setting yourself
- Detect reads the workflow's API description and uploads a harmless sample document to fill in the upload settings, including polling for workflows that run as jobs
- Check the filled-in settings, add the credential if the workflow needs one, then test and launch

## See how many runs are in progress (2026-10-30)

- The Recent runs list on the Red Teaming Assessments page shows how many runs are running right now
- Click the count to show only the running runs

## Forward a run's summary to Slack or email (2026-10-30)

- **Forward summary** on a run's page sends the pass rate, findings by severity and the top findings to a Slack channel, to email addresses, or both
- Each message links to the full results in the console, and people sign in to see them
- Nothing is saved: paste a Slack incoming-webhook URL and up to 10 email addresses each time

## Detect finds your agent's API and sign-in (2026-10-29)

- Paste a web page or a bare host and **Detect** follows the host's own leads to the agent's API: A2A agent cards, OpenAI plugin manifests, OpenAPI and Swagger documents, OpenAI-compatible `/v1/models` listings, the scripts on the page, and common chat paths
- It fills in the request body and the reply field, and reads streamed (`text/event-stream`) replies
- **Other endpoints found** lists the rest of what it found; **Detect this one** tries another endpoint on the same host
- Detect reads how the API signs callers in (its sign-in challenge, OpenAPI security schemes, OAuth and OpenID Connect metadata) and pre-fills the most likely method, saying where it came from. Methods it can't use, such as NTLM, AWS request signing or SSO, show a warning instead
- New sign-in methods: API key in a header or the query string, HTTP Basic, and a sign-in form that keeps its session cookie, with optional anti-CSRF token support
- Discovery only reads from the host you pasted, with at most 30 requests in 45 seconds, and sends one test message to the endpoint it picks
- Details: [Connect your agent](../configure-and-run/agent#step-1-target)

## Pass rate by framework on the run page (2026-10-29)

- Each framework card on the **Standards & Framework Coverage** panel now shows the pass rate of the run's tests under that framework: green when they passed, red when they failed. A test that maps to several controls counts once, and tests that errored are left out
- A large **Overall pass rate** ring sits beside the framework cards
- The panel header shows how many test cases passed out of the total, for example **Tests passed 12/14**
- The line under each ring shows how much of the framework the run reached, for example **7 / 18 techniques tested**. A **Quick scan** reaches less than the **Full library**
- Framework cards use the same icon tiles as the **New assessment** cards
- Details: [Reading a report](../results-and-reports/full-report)

## AI Workflow assessments (2026-10-29)

- The **AI Workflow** card on **New assessment** can now be started: test a document, image or structured-data workflow that processes inputs and returns a result or takes an action
- **Test connection** checks the workflow endpoint before you launch
