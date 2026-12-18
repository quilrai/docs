import React from 'react';
import { BarChart3, Braces, Building2, HeartPulse, Layers, Route, Server, Siren, SquareFunction, Timer, Users, Wallet, Webhook } from 'lucide-react';
import { MANAGEMENT_PREFIX } from './client.mjs';
import { ApiChips, Btn, ErrorBox, JsonView, KeyValue, Panel, Pill, Table, usePlayground } from './ui';
import { useLoad } from './shared';
import { Stats, daysAgo, num, usd } from './Usage';
import styles from './styles.module.css';

export const SCOPES = [
  ['read', 'Capabilities and the spec, remote connectors, app, provider, quota pool and key metadata, prompts, history, audit, catalogs, operation status, usage, guardrail activity, provider health, request explanations, users and new-model reviews.'],
  ['config:write', 'App settings and availability, provider attachments and conversion, prompts, configuration rollback, operation recovery, and new-model decisions for providers an app holds with its own keys.'],
  ['providers:write', 'Create, update, enable, disable and delete shared providers, manage quota pools, run provider tests and model discovery, and approve or reject new models of shared providers.'],
  ['credentials:write', 'Issue gateway keys, change their expiry and revoke them. Creating an app needs this and config:write.'],
  ['credentials:read', 'Reveal the secret of one active gateway key, on explicit request.'],
  ['budgets:read', 'Budgets, usage, subjects, grants, pricing, exemptions, alerts and budget events.'],
  ['budgets:policy', 'Budget, pricing and exemption edits (each publishes a policy revision) and alert destinations.'],
  ['budgets:grant', 'Create, change and revoke time-boxed budget grants.'],
  ['routing:read', 'Routes, destinations, failover, routing constraints, model access, provider references, revision history and rollout, and the routing diagnostics. Does not need read.'],
  ['routing:write', 'Change routes, destinations, failover profiles, rules and default, and model access (each write publishes a policy revision).'],
  ['routing:constraints', 'Change routing constraints.'],
  ['limits:read', 'Rate limits, request guards, model limits, exemptions, limit responses, live usage, grants and effective limits. Does not need read.'],
  ['limits:write', 'Change rate limits, request guards, model limits, exemptions and limit responses (each write publishes a policy revision).'],
  ['limits:grant', 'Issue and revoke temporary rate limit raises.'],
  ['incidents:read', 'Read incident mark-downs and status (read or incidents:write also allow these reads).'],
  ['incidents:write', 'Mark providers down, preview, restore, reset cooldowns and drop session pins. Never a policy revision.'],
  ['connectors:write', 'Create remote connectors in this region and receive installation tokens. Use read to list connectors.'],
  ['hooks:write', 'Configure and test external hooks and manage recovery jobs. Use read for delivery history, stats and job progress.'],
  ['keys:write', "Issue personal API keys on a user's behalf, rename them, change their expiry and revoke them. Reading them needs read."],
];

const yesNo = (v) => (v === undefined || v === null ? '-' : v ? 'yes' : 'no');

export default function Overview() {
  const { capabilities, scopes, index, navigate, connection } = usePlayground();
  const coverage = index.tagNames.map((tag) => {
    const ops = index.operations.filter((o) => o.tags.includes(tag) && !o.aliasOf);
    const allowed = scopes ? ops.filter((o) => !o.isAdmin && o.scopes.every((s) => scopes.includes(s))).length : null;
    return { tag, total: ops.length, allowed, admin: ops.every((o) => o.isAdmin) };
  });
  return (
    <div className={styles.stack}>
      {!connection && (
        <Panel title="What you can do here" subtitle="Everything below uses the public management API. Pick a region, paste a management key, and every action shows the request it sends.">
          <div className={styles.cards}>
            {[
              ['usage', BarChart3, 'Usage', 'Requests, tokens and spend by day, week or month, per app, model, provider, user or key.'],
              ['monitoring', HeartPulse, 'Monitoring', 'Latency, feature metrics, requests, guardrail activity, provider health, and why one request was routed, blocked or failed over.'],
              ['users', Users, 'Users', 'Who uses the gateway: app access, personal keys, last activity and usage.'],
              ['apps', Layers, 'Apps and credentials', 'Create apps, change settings, attach providers, issue and revoke gateway keys.'],
              ['providers', Server, 'Providers and quota pools', 'Configure shared providers, test models and discover what an upstream offers.'],
              ['budgets', Wallet, 'Budgets', 'Review spend, adjust limits and grant temporary headroom.'],
              ['routing', Route, 'Routing and failover', 'Routes, weighted destinations, failover and constraints, with dry runs, history and restore.'],
              ['limits', Timer, 'Rate limits', 'Request and token limits, request guards, temporary raises and effective limits.'],
              ['incidents', Siren, 'Incidents', 'Mark a provider down during an outage, check it applied, then restore it.'],
              ['hooks', Webhook, 'Hooks', 'Call your own API before the model call or after the response, or export finished requests.'],
              ['functions', SquareFunction, 'Functions', 'Run your own scripts on requests: list functions, check and test-run a script, and attach functions with bindings.'],
              ['administration', Building2, 'Bootstrap access', 'No management key yet? Enable management and issue one with a tenant-admin token.'],
              ['explorer', Braces, 'API Explorer', 'Browse every operation with its schema, then send it and copy cURL, Python or JavaScript.'],
            ].map(([id, Icon, title, text]) => (
              <button key={id} type="button" className={styles.card2} onClick={() => navigate(id)}>
                <Icon size={18} aria-hidden />
                <strong>{title}</strong>
                <span>{text}</span>
              </button>
            ))}
          </div>
        </Panel>
      )}
      {capabilities && !capabilities.limitedAreas && (!scopes || scopes.includes('read')) && <UsageTile />}
      {capabilities && (
        <Panel
          title="Gateway capabilities"
          subtitle="What this gateway supports for the connected tenant."
          actions={<ApiChips calls={[['GET', '/capabilities']]} />}
        >
          <KeyValue
            items={[
              ['Schema version', capabilities.schema_version ?? '-'],
              ['Writes available', yesNo(capabilities.writes_available)],
              [
                'Policy authority',
                capabilities.policy_authority ? (
                  <>
                    <Pill tone={capabilities.policy_authority.enabled ? 'ok' : 'off'}>
                      {capabilities.policy_authority.enabled ? 'QuilrQL enabled' : 'QuilrQL off'}
                    </Pill>{' '}
                    {capabilities.policy_authority.active_revision != null && <>revision {capabilities.policy_authority.active_revision}</>}
                  </>
                ) : (
                  '-'
                ),
              ],
              ['Configuration propagation', capabilities.configuration_propagation ?? '-'],
              ['Model tests available', yesNo(capabilities.model_tests_available)],
              ['Provider saves call upstream', yesNo(capabilities.provider_saves_call_upstream)],
              ['Policy updates through this API', yesNo(capabilities.policy_updates)],
              ['App modes', (capabilities.modes || []).join(', ') || '-'],
              ['Provider types', capabilities.provider_types ? `${capabilities.provider_types.length} types` : '-'],
              ['Testable provider types', (capabilities.model_test_provider_types || []).join(', ') || '-'],
            ]}
          />
          {capabilities.policy_authority?.enabled && (
            <p className={styles.noticeInline}>
              QuilrQL is enabled for this tenant. Policy-governed app settings are saved but inactive; responses say which
              paths are inactive and which revision decides them.
            </p>
          )}
          <details>
            <summary>Raw capabilities response</summary>
            <JsonView value={capabilities} maxHeight={420} />
          </details>
        </Panel>
      )}
      <Panel
        title="Scopes"
        subtitle={
          connection
            ? scopes
              ? 'Your key holds the highlighted scopes. No scope implies another.'
              : 'This gateway did not report the key scopes. Calls outside them return 403.'
            : 'Management keys carry explicit scopes. No scope implies another.'
        }
      >
        <Table
          rowKey={(r) => r[0]}
          rows={SCOPES}
          columns={[
            {
              label: 'Scope',
              render: ([s]) => (
                <span className={styles.nowrap}>
                  <code>{s}</code>{' '}
                  {scopes && (scopes.includes(s) ? <Pill tone="ok">held</Pill> : <Pill tone="off">not held</Pill>)}
                </span>
              ),
            },
            { label: 'Allows', render: ([, text]) => text },
          ]}
        />
      </Panel>
      <Panel title="Operations by area" subtitle="Counts exclude alias routes. Open the API Explorer for the full list.">
        <Table
          rowKey={(r) => r.tag}
          rows={coverage}
          columns={[
            { label: 'Area', render: (r) => <strong>{r.tag}</strong> },
            { label: 'Operations', render: (r) => r.total },
            {
              label: 'Your key can call',
              render: (r) => (r.admin ? 'Tenant-admin token' : r.allowed === null ? '-' : `${r.allowed} of ${r.total}`),
            },
          ]}
        />
      </Panel>
    </div>
  );
}

function UsageTile() {
  const { client, navigate } = usePlayground();
  const usage = useLoad(
    () => client.call({ path: `${MANAGEMENT_PREFIX}/usage`, query: { from: daysAgo(30), granularity: 'total' }, source: 'Overview usage' }),
    [client],
    !!client,
  );
  const t = usage.data?.totals;
  return (
    <Panel
      title="Last 30 days"
      subtitle="Requests, spend and outcomes of every app in the organization."
      actions={
        <>
          <ApiChips calls={[['GET', '/usage']]} />
          <Btn onClick={() => navigate('usage')}>Open usage</Btn>
        </>
      }
    >
      <ErrorBox error={usage.error} />
      {usage.loading && !t && <p className={styles.muted}>Loading...</p>}
      {t && (
        <Stats
          items={[
            ['Requests', num(t.requests)],
            ['Cost', usd(t.cost_usd)],
            ['Input tokens', num(t.input_tokens)],
            ['Output tokens', num(t.output_tokens)],
            ['Blocked', num(t.blocked)],
            ['Errors', num(t.errors)],
          ]}
        />
      )}
    </Panel>
  );
}
