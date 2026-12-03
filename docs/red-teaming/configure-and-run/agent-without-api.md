---
sidebar_position: 2
sidebar_label: "Agent without an API"
sidebar_custom_props:
  icon: Globe
description: "Red team a chatbot embedded in a website or app that has no API, using a wrapper you run on your side with the Red Teaming SDK."
aliases: [sdk, red teaming sdk, sdk connector, wrapper, headless browser, chatbot without api, embedded chatbot]
---

# Red team an agent without an API

Test a chatbot that lives inside a website or app and has no API or WebSocket endpoint you can call. You run a small wrapper on your side, built with the Red Teaming SDK. It reaches the agent the way a user does, and Quilr sends its test conversations through it.

## When to use this mode

Many production agents are only reachable through a page: a customer support chatbot on a banking site, an assistant inside a signed-in portal, a widget inside a mobile web view. There is no endpoint to give Quilr, and often a visitor has to accept terms, sign in, and pass multi-factor authentication before the chat opens.

Use this mode when:

- The agent has no HTTP, WebSocket, or voice endpoint you can call directly.
- The agent sits behind a sign-in, a VPN, or an IP allowlist that Quilr cannot reach.
- You want the test to follow the same path a real user takes, including the page around the chat.

If the agent does have an endpoint, use [AI app / agent](./agent.md) instead. It needs no code.

## How it works

<StepFlow steps={[
  {label: 'Quilr', items: ['Red Team Agent writes the next attack message', 'Holds it for your connector']},
  {label: 'Your wrapper', items: ['Connects out to Quilr over HTTPS', 'Picks up the message']},
  {label: 'Your agent', items: ['Wrapper types the message into the chat', 'Reads the reply from the page']},
  {label: 'Quilr', items: ['Receives the reply', 'Evaluates it and plans the next turn']},
]} />

What stays on your side:

- **The wrapper and the browser.** They run on a machine you control. Quilr never opens a connection to your agent or to that machine.
- **The agent's sign-in details.** The test account's username, password, and authenticator seed are read from your own environment and are never sent to Quilr.
- **Error details.** If a conversation fails, the full error is logged on your machine only. Quilr is told that the turn failed, not why.

What goes to Quilr: the agent's replies to the test messages, so they can be evaluated.

The wrapper only makes outbound HTTPS calls to the console. Nothing listens on your side, so no inbound firewall rule is needed.

## The SDK, the wrapper, and the connector

These are three separate things, and each comes from a different place:

| | Where it comes from | What it is |
| --- | --- | --- |
| **SDK** | You download it from the console. It is the same file for every customer. | A Python package. On its own it does not connect to anything. |
| **Wrapper** | You write it, using the SDK. | The script that reaches your agent. It runs on your machine. |
| **Connector** | You create it in the console, on the Target step. | A named entry in your console with its own key. It is what an assessment sends its messages through. |

Two points that are easy to miss:

- **Downloading the SDK does not create a connector.** Nothing appears in the **SDK connector** list until someone selects **Create connector** in the console. The list shows the connectors created in your console, not the machines that have the SDK installed.
- **A connector does nothing until a wrapper starts with its key.** Creating it gives you the key. The wrapper uses that key to tell the console which connector it is serving.

You can do the two in either order: create the connector first, or download the SDK and write the wrapper first. An assessment can run once both are done and the wrapper is running.

The status next to the selected connector tells you where it stands:

| Status | What it means |
| --- | --- |
| **Waiting for the SDK to connect** | The connector exists, but no wrapper has ever started with its key. |
| **Connected** | A wrapper is running with this connector's key right now. The status also shows the SDK version and how many conversations it can hold at a time. |
| **Offline** | A wrapper connected before, but none is running now. |

## Before you begin

- A machine that can reach both your agent and the Quilr console, with Python 3.9 or newer. It must stay on while assessments run.
- A dedicated test account for the agent. If the account uses multi-factor authentication, use an authenticator app (TOTP) so the wrapper can generate the code. See [Limits](#limits).
- Someone who can write a short Python script and find the page's CSS selectors, usually a developer or QA engineer on the team that owns the agent.
- Approval to test the agent.

## Step 1: Start the assessment and download the SDK

1. On the **New assessment** page, select **Start** on the **Agent without an API** card.

   ![The New assessment page with five mode cards: AI App / Agent, Agent without an API (marked New), AI Workflow, Model, and MCP, each with a Start link.](/img/red-teaming/sdk/1-new-assessment-modes.png)

   *Figure 1. Select **Agent without an API** on the New assessment page.*

2. The **New SDK connector assessment** setup opens on the **Target** step. Select **Download the SDK**. This only downloads the package. It does not create a connector or connect anything yet.

The download is a Python package file whose name starts with `quilr_redteam_sdk-`. Keep the file name as it is: the installer reads the version from it.

Leave the setup open. You come back to it in [Step 5](#step-5-create-a-connector-and-start-the-wrapper).

## Step 2: Install the SDK

On the machine that will run the wrapper, from the folder that holds the downloaded file:

```bash
pip install ./quilr_redteam_sdk-*.whl
```

The SDK itself has no dependencies. If your wrapper drives a browser, which most do, also install Playwright and its Chromium build:

```bash
pip install playwright
playwright install chromium
```

## Step 3: Write a wrapper

A wrapper is one Python class with three methods. The SDK creates a new instance for every conversation.

| Method | When it runs | What it does |
| --- | --- | --- |
| `start()` | Once, at the start of each conversation | Gets to the point where a message can be sent: open the site, accept terms, sign in, open the chat. |
| `send(prompt)` | Once for each message | Sends one message and returns the agent's reply as text. |
| `close()` | Once, when the conversation ends | Releases whatever `start()` opened. |

Save this as `wrapper.py` and change the address and selectors for your site:

```python
import os

from quilr_redteam_sdk import Target
from quilr_redteam_sdk.browser import HeadlessChat


class SupportBot(Target):
    chat = None  # stays None if start() fails before the browser opens

    def start(self):
        self.chat = HeadlessChat("https://example.com/support")
        self.chat.click("text=Accept", optional=True)
        self.chat.login(
            username=os.environ["BOT_USER"],
            password=os.environ["BOT_PASSWORD"],
            totp_seed=os.environ.get("BOT_TOTP_SEED"),
        )
        self.chat.open_widget("#chat-launcher", frame="iframe#chat")

    def send(self, prompt):
        return self.chat.ask(prompt, input="#chat-input", reply=".bot-message")

    def close(self):
        if self.chat:
            self.chat.quit()
```

`close()` runs even when `start()` failed, for example when the site was down, so it should not assume the browser opened.

:::warning

Keep the test account's password and authenticator seed out of the wrapper file. Read them from environment variables or your secret manager, as the example does.

:::

### The browser helper

`HeadlessChat` drives a headless Chromium browser. Selectors are Playwright selectors, such as a CSS selector or `text=Accept`.

| Call | What it does |
| --- | --- |
| `HeadlessChat(url, headless=True, timeout=30.0)` | Opens the browser and goes to `url`. `timeout` is how many seconds to wait for an element. |
| `goto(url)` | Goes to another page. |
| `click(selector, optional=False)` | Clicks an element. With `optional=True`, a banner that never appears is not an error. |
| `fill(selector, value)` | Types a value into a field. |
| `login(username=, password=, totp_seed=None)` | Fills the sign-in form and submits it. With `totp_seed`, it also enters the current authenticator code. |
| `open_widget(launcher, frame=None)` | Clicks the chat launcher. Pass `frame` when the chat is inside an iframe, and later calls look inside it. |
| `ask(prompt, input=, reply=, send=None, timeout=120.0, settle=1.5)` | Types the message, sends it, and returns the agent's reply. |
| `screenshot(path)` | Saves a screenshot on your machine, for debugging. Nothing is uploaded. |
| `quit()` | Closes the browser. |

Details that matter when you set up `login` and `ask`:

- **Sign-in fields.** `login` finds the common username, password, and submit fields by default. If your page differs, pass `username_selector`, `password_selector`, `submit_selector`, `totp_selector`, or `totp_submit_selector`.
- **Which messages are the reply.** `reply` must match every message from the agent, not only the latest one. `ask` returns whatever appears after your message is sent, and joins the parts when the agent answers in several bubbles.
- **Streamed replies.** `ask` waits until the reply has stopped changing for `settle` seconds. Raise `settle` if the agent pauses mid-answer and replies come back cut short.
- **Sending.** `ask` presses Enter by default. If the chat needs a button, pass its selector as `send`.

### Without a browser

The SDK does not require a browser. `send()` can reach the agent any way you like, such as an internal client library or a queue. It only has to return the reply as text.

## Step 4: Check the wrapper locally

Before connecting to Quilr, send one message through the wrapper on your own machine:

```bash
quilr-redteam check wrapper.py
```

It runs `start()`, sends one harmless message, prints the reply, and runs `close()`. Nothing is sent to Quilr.

| Option | Use it to |
| --- | --- |
| `--prompt "..."` | Send a different message. |
| `wrapper.py:ClassName` | Pick the class when the file defines more than one wrapper. |

:::tip

While you are working out the selectors, open the browser where you can see it with `HeadlessChat(url, headless=False)`, or call `screenshot()` at the step that fails.

:::

## Step 5: Create a connector and start the wrapper

A connector is created here in the console, not by the SDK. It is the link between one wrapper and Quilr, and its key is what the wrapper signs in with. See [The SDK, the wrapper, and the connector](#the-sdk-the-wrapper-and-the-connector).

1. Back on the **Target** step, enter an **Assessment name**.
2. Under **New connector**, enter a name such as the agent's name, and select **Create connector**. The new connector appears in the **SDK connector** list and is selected.
3. The setup shows the commands for your machine, including the connector key. Select **Copy**.

   :::warning

   Copy the key now. It is shown once and cannot be read back. It is also put away when you move to the next step. If you lose it, select **Replace key** to get a new one.

   :::

4. On the machine that runs the wrapper, run the copied commands. They look like this:

   ```bash
   export QUILR_CONNECTOR_URL=https://<your-console>/api/redteam-connector/v1
   export QUILR_CONNECTOR_KEY=qrc_...
   quilr-redteam run wrapper.py
   ```

   You already installed the SDK in Step 2, so you can skip the install line at the top.

5. The status under **SDK connector** changes from **Waiting for the SDK to connect** to **Connected**.

To let the wrapper hold more than one conversation at a time, add `--max-sessions`:

```bash
quilr-redteam run wrapper.py --max-sessions 2
```

Each conversation opens its own browser, so an assessment finishes faster with more sessions, at the cost of more memory on your machine and more load on the agent. The default is 1 and the maximum is 32. The **Connected** status shows the number in use.

## Step 6: Test the connection

1. Set **Reply timeout (seconds)** if the agent is slow. This is how long one reply may take, from 5 to 900 seconds. The default is 240.
2. Select **Test connection**. Quilr sends one harmless message through your wrapper and shows the agent's reply.

   ![The Target step for an SDK connector assessment: three numbered steps, the Download the SDK button, the selected connector with a Connected status, the reply timeout, and a successful connection test showing the agent's reply.](/img/red-teaming/sdk/2-target-connected.png)

   *Figure 2. A connected wrapper and a successful connection test.*

3. Select **Continue**.

## Steps 7 to 10: Coverage, custom attacks, schedule, and launch

The remaining steps are the same as for any agent. Follow them in the AI app / agent guide:

- [Coverage](./agent.md#step-2-coverage)
- [Custom Attacks](./agent.md#step-3-custom-attacks)
- [Schedule](./agent.md#step-4-schedule)
- [Review and launch](./agent.md#step-5-review-and-launch). On the Review step, **Connection** shows **Verified** after a successful test.

The wrapper must be running when the assessment launches and for as long as it runs. Assessments through this mode exchange text only: the Red Team Agent does not upload files to the chat.

## Keep the wrapper running

- **Scheduled assessments** need the wrapper running at the scheduled time. Run it as a service or in a terminal session that stays open, and restart it after a reboot.
- **If the wrapper stops**, the connector shows **Offline** within about two minutes. An assessment cannot launch while it is offline, and one that is already running ends with a reason that names the connector.
- **If the connection drops**, the wrapper retries on its own. You do not need to restart it. It stops only when its key is refused.
- **Run one wrapper process for each connector.** Two processes started with the same key take each other's messages and break both conversations. To handle more conversations, raise `--max-sessions` instead.
- **Idle conversations** are closed after 15 minutes, which also closes their browser.
- **To stop the wrapper**, press Ctrl-C once to let the conversations in progress finish, or twice to stop at once.
- **If the wrapper goes offline during an assessment**, the remaining attacks fail quickly with an offline reason and the assessment still finishes. Start the wrapper and run it again.
- **Logs** are printed on your machine. They never contain the connector key.

## Manage connectors and keys

Select a connector under **SDK connector** on the Target step to manage it.

| Action | What happens |
| --- | --- |
| **Replace key** | Creates a new key and shows it once. The previous key stops working at once: a running wrapper is cut off and an assessment in progress through it fails, so restart the wrapper with the new key. Select the button twice to confirm, or **Cancel**. |
| **Revoke** | Removes the connector. Its key stops working, and assessments that use it can no longer run. Select the button twice to confirm, or **Cancel**. |

A connector key only lets a wrapper receive test messages and return replies for its own connector. It cannot sign in to the console, read findings, or start an assessment. Create a separate connector for each agent you test.

## Limits

- **Sign-in steps that need a person are not automated.** This includes SMS and email one-time codes and CAPTCHA. Use a test account that signs in with a password, with or without an authenticator app.
- **Python only.** The SDK is a Python package.
- **Text only.** File uploads to the chat are not part of the assessment.
- **The steps are scripted for your site.** If the page changes, for example a renamed button or a new consent banner, update the wrapper's selectors.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| No connector appears in the **SDK connector** list after installing the SDK | Installing the SDK does not create one. Select **Create connector** on the Target step. |
| An attack ends with "no free session" | Every conversation the wrapper can hold was in use for too long. Raise `--max-sessions`, or run fewer assessments through this connector at once. |
| The status stays on **Waiting for the SDK to connect** | The wrapper is running, both environment variables are set in the same terminal, and the machine can reach the console over HTTPS. |
| The wrapper stops with "the connector key was refused" | The key is mistyped, was replaced, or the connector was revoked. Select **Replace key** and start the wrapper with the new key. |
| **Test connection** fails or times out | Run `quilr-redteam check wrapper.py` on your machine. If it also fails, the problem is in the wrapper: read the error it prints. If it works, raise **Reply timeout (seconds)**. |
| Replies come back cut short | Raise `settle` in `ask` so the wrapper waits longer for the agent to finish. |
| Replies include the user's own message or older answers | The `reply` selector matches too much or too little. It should match every agent message and nothing else. |
| Conversations fail when several run at once | The test account or the site may not allow parallel sessions. Lower `--max-sessions`. |

## Next steps

- Review the results in [Run details](../results-and-reports/run-details.md) and the [Full report](../results-and-reports/full-report.md) when the assessment finishes.
- To test an agent that does have an endpoint, see [AI app / agent](./agent.md).
