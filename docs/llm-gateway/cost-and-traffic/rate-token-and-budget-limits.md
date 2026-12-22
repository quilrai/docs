---
sidebar_position: 2
sidebar_label: "Rate, token and budget limits"
sidebar_custom_props:
  icon: Gauge
description: "Configure classic application limits or policy budgets, rate limits, request guards, grants and exemptions."
console_path: []
aliases: ["rate, token and budget limits"]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Rate, token and budget limits

Updated on 22 December 2026.

Cap how long calls run, how many run at once, how many requests an app makes and how many tokens or dollars it spends. The gateway enforces the limits; request counts are checked at admission, while tokens and spend are accounted as requests complete.

## Configure this control

Choose the mode used by your gateway. When the Policy Engine is on, published rules govern this control; classic values saved through **Edit anyway** apply only after the engine is disabled. See [What happens to classic settings](../../console/govern/switching-from-classic-settings#what-happens-to-classic-settings).

<Tabs groupId="gateway-configuration-mode" defaultValue="policy">
<TabItem value="classic" label="Classic settings">

## Turn it on for an app {#turn-it-on-for-an-app}

Open the app from **Settings > AI Gateway > LLM Gateway** and choose any **Configure** option to open the app workspace's **Settings** tab, then select **Rate and Token Limits** under **Protection**. New apps have no limits set. Leave a field empty to keep it unlimited.

![Rate and Token Limits section with Timeout, Concurrency per minute, and the Application rate limit with a Minute, Hour or Day window](/img/llm-gateway/ui/app-rate-token-limits.png)

| Group | Setting | What it limits |
|-------|---------|----------------|
| Request limits | **Timeout (seconds)** | How long one call may run before the gateway ends it. |
| Request limits | **Concurrency per minute** | Calls in flight for the whole app, per minute. |
| Application rate limit | **Requests** per **Minute / Hour / Day** | Requests the app may make in a rolling window. Turn on **Enabled** to apply it. |
| Token limits | **Max tokens per request** | Tokens in a single request. |
| Token limits | **Input token limit** per Minute / Hour / Day | Input tokens in a rolling window. |
| Token limits | **Output token limit** per Minute / Hour / Day | Output tokens in a rolling window. |
| Per-model limits | Any of the above for one provider's model | Overrides the app limits for that model. Models without an override use the app limits. |

App limits apply to the whole app, across all of its Quilr keys. Classic app settings have no USD budget and no per-person limit; both need the Policy Engine.

</TabItem>
<TabItem value="policy" label="Policy Engine">

## Going further with the Policy Engine {#going-further-with-the-policy-engine}

Open **Govern > Policy Engine > LLM Gateway > Controls > Budgets & Usage Limits**. This one panel owns budgets, rate limits and request guards; there is no separate Rate, Token & Timeout Limits control on the overview.

:::warning Turning the Policy Engine off and on
If you turn the Policy Engine off and on again, budgets made in the console are not brought back. See [What happens to classic settings](../../console/govern/switching-from-classic-settings#what-happens-to-classic-settings).
:::

Start from a recipe or use **Custom**, choose the scope and the limit, then **Save to draft**. Use **Test** before **Review & publish**. **Search limits** and the All/Budgets/Rate limits filters help find existing configurations.

| Panel tab | What it covers |
|---|---|
| **Budgets & rate limits** | Spend, request and token counters. |
| **Usage** | Observed usage against the configured limits; a partial reading is not evidence of zero usage. |
| **Grants** | Additional usage allowances. |
| **Request guards** | Limits on individual requests, including request size and runtime limits. |
| **Alerts & response** | Budget alerts and what a client sees when a limit refuses a request. |
| **Exemptions** | Exceptions to budgets, rate limits or selected limits, with a reason. |
| **Model prices** | Rates used to count model spend. |

### Request guards {#rate-token--timeout-limits-card}

Request guards cover per-request token limits, timeout and concurrency. Rate limits live alongside budgets and count requests or tokens over a window. Choose an application, model or another supported scope in the rule form.

- Limits do **not** resolve by priority. For each limit, the **strictest** matching value wins, so a narrower row can tighten a broader one but never loosen it.
- Window limits compare per second, so 1,000 per minute is stricter than 100,000 per day.
- A limit left off keeps the value from a broader configuration.
- New limits default to a **per minute** window for **Requests** and **per hour** for **Input tokens** and **Output tokens**. **Tokens per request** counts input tokens in one request.

### Budgets and rate limits {#budgets--usage-limits-card}

Cap spend in USD, or requests and tokens, over a reset period.

| Setting | Options | Default |
|---|---|---|
| What to count | Spend (USD), Requests, Input tokens, Output tokens, Total tokens | Spend (USD) |
| Limit | A number above zero | - |
| Counted | **Shared**, or **Separately for each** of Tenant ID, User ID, User email, Application key ID, Application key, Application method key, Application method type, Actual provider, Actual provider label, Actual model (pick several for one counter per combination) | Shared |
| Resets | Rolling minute to year, calendar day to year (calendar weeks start Monday), or **One-time allowance (never resets)** | Calendar month |
| Timezone | IANA timezone, calendar periods only | UTC |

- **Every matching budget applies.** A request must fit inside all of them, so the tightest one stops it first. The exception is a per-group budget set to use the strongest group's budget; see [Budgets for several groups](#budgets-for-several-groups).
- **Requests count at the start; tokens and spend count at completion.** One in-flight request can carry a counter past its limit.
- Requests without a user email do not count toward a per-person budget.

:::warning The Budget ID matters
Each budget gets a generated ID that its usage is tracked against. Keep the ID when changing the amount and recorded usage carries over. Changing the measure, period, timezone or grouping after publishing needs a new unique ID and starts a fresh count.
:::

:::warning Spend budgets need prices
A spend budget prices usage with the rates in the **Model prices** tab (USD per 1M input and output tokens, per provider and model, optionally per credential). A rate set there wins; a model without one uses the provider's model costs, then the QuilrAI model catalog. When a model has no input and output price from any of these, the **Model prices** tab decides what a spend budget does: **Block the request** (`403 quota_price_unavailable`) or **Count it as $0**. Check every model the budget can reach, including [routing](./routing-and-fallbacks) fallbacks. Coverage is checked when you add the budget and before publishing. Every matching model-price configuration contributes its rates, so avoid pricing the same model differently in overlapping scopes.
:::

### Budgets for several groups {#budgets-for-several-groups}

One budget can give each Smart group its own limit, for example $10,000 a month for Finance and $5,000 for Legal. **When someone is in several of these groups** decides where a person in both counts:

| Option | What happens |
|---|---|
| **Their strongest group's budget applies (by rank)** | The person counts only in their best-ranked group's budget. Default for new budgets. |
| **Every group's budget applies (usage counts in each)** | The person counts in every group budget they belong to; the first to run out blocks them. |

![The choice for people who are in several of the groups](/img/llm-gateway/ui/budget-group-set-option.png)

```mermaid
flowchart LR
    P["Dana is in<br/>Finance (rank 10)<br/>and Legal (rank 20)"] --> Q{"One budget with<br/>a limit per group"}
    Q -->|"Strongest group's budget applies"| S["Counts in Finance only"]
    Q -->|"Every group's budget applies"| T["Counts in Finance and in Legal"]
```

- **This choice works inside one budget.** Budgets you add separately all apply, whatever the ranks are. To make each person count once, [combine them](./budget-recipes#combine-budgets).
- **Rank** is set in the **Groups** section of **Govern > Policy Engine > LLM Gateway**; the lowest number is the strongest. Rank also decides which group's guardrails govern a person. Before saving a rank, **Change group rank?** lists the people who switch group and budget.

  ![Change group rank dialog listing people who change governing group and switch budget](/img/llm-gateway/ui/groups-rank-change-preview.png)

- **Each group's limit keeps its own count.** If someone's strongest group changes mid-period, they count in the new group's budget from then on. Earlier usage stays where it was counted.
- **If a person's groups can't be read** for a request, group budgets do not apply to it and it is not blocked. This is rare and is recorded in the request log.
- **Older per-group budgets** count people in every group until you change the option.
- **Made through the API:** these show **Managed by API** and can be changed only through the [Budgets API](../api-reference/budgets-api#group-budget-sets).

### Scenarios {#scenarios}

For step-by-step setups (per person, per group, per app, grants and monthly top-ups), see [Budget recipes](./budget-recipes).

- **Tighter rate for contractors.** Support Copilot allows 1,000 requests a minute; a narrower row for the Contractors Smart group sets 100. A narrower row asking for 5,000 would have no effect.
- **Monthly allowance per person.** Spend (USD) 500, Calendar month, counted separately for each user email, scoped to one application.
- **Team cap on top of personal caps.** Two budgets on the same scope, one Shared and one per user email.
- **Daily request allowance, no prices needed.** Each member of the Interns Smart group may send 200 requests a day.

<PolicyCard
  name="contractors_tighter_rate"
  stage="request"
  priority={600}
  when={[
    { field: "Application", op: "is", value: "Support Copilot" },
    { field: "Smart groups", op: "includes (ignoring case)", value: "Contractors" },
  ]}
  then={[{ effect: "Rate limit", value: "100 per minute" }]}
/>

Limits and budgets cannot be scoped by Prompt complexity, Prompt text or Tool. For limits keyed on an API key or request metadata, use **Add configuration** and finish in the full editor.

### Alerts, response messages and exemptions

Use **Alerts & response** to customize limit refusals or set budget-alert delivery. The webhook-alert form has its own save button; its changes save immediately rather than waiting for a policy publication. Review the rule form's save behavior before closing it.

Use **Exemptions** for an explicit exception rather than assuming that a more generous overlapping limit cancels another counter. Use **Grants** for additional allowance, and check **Usage** after the grant is applied.

</TabItem>
</Tabs>

## When a limit is hit {#when-a-limit-is-hit}

The gateway rejects the call with HTTP `429` without contacting the provider. Raise the limit or wait for the window to roll forward. A reached budget returns `429 quota_exceeded` until its period resets. For a group budget set, the response names the set and, when the strongest group's budget applies, the governing group.

## Related {#related}

- [Applications and keys](../apps-and-providers/applications-and-keys) - key expiry is set on each Quilr key.
- [Providers and models](../apps-and-providers/providers-and-models) - model prices for cost reporting.
- [Costs and savings](../../console/observe/costs-and-savings) - spend across sources.
- [Alerts](../monitor/alerts) - get notified when calls start failing.
- [Budget recipes](./budget-recipes) - common enterprise budget setups.
- [Budgets API](../api-reference/budgets-api) - manage budgets, usage and grants from scripts.
