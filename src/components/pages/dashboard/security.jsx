import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Globe,
  KeyRound,
  Lock,
  Monitor,
  Plus,
  ShieldCheck,
  Smartphone,
  Terminal,
  Trash2,
  Users,
  Webhook,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../../context/themecontext';
import Badges from '../../ui/badges';
import Buttons from '../../ui/buttons';
import Card from '../../ui/card';
import InnerCard from '../../ui/innercard';
import PageHeader from '../../ui/pageheader';
import Pagination from '../../ui/pagination';
import Progressbar from '../../ui/progressbars';
import SearchInput from '../../ui/searchinput';
import securityData from '../../mokdata/securityData.json';

const {
  summaryCards,
  securityPolicies: initialPolicies,
  activeSessions: initialSessions,
  securityLogs,
  apiTokens: initialTokens,
  roleMatrix,
} = securityData;

const SUMMARY_ICONS = {
  ShieldCheck,
  KeyRound,
  Lock,
  AlertTriangle,
};

const POLICY_ICONS = {
  KeyRound,
  Globe,
  ShieldCheck,
  Webhook,
};

const DEVICE_ICONS = {
  desktop: Monitor,
  mobile: Smartphone,
  terminal: Terminal,
};

const Security = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [policies, setPolicies] = useState(initialPolicies);
  const [sessions, setSessions] = useState(initialSessions);
  const [tokens, setTokens] = useState(initialTokens);
  const [newTokenName, setNewTokenName] = useState('');
  const [newTokenScope, setNewTokenScope] = useState('Read & Write');

  const [sessionPage, setSessionPage] = useState(1);
  const [logPage, setLogPage] = useState(1);
  const [logFilter, setLogFilter] = useState('All');
  const [logQuery, setLogQuery] = useState('');

  const sessionsPerPage = 3;
  const totalSessionPages = Math.max(1, Math.ceil(sessions.length / sessionsPerPage));
  const safeSessionPage = Math.min(sessionPage, totalSessionPages);
  const paginatedSessions = sessions.slice(
    (safeSessionPage - 1) * sessionsPerPage,
    safeSessionPage * sessionsPerPage
  );

  const filteredLogs = useMemo(() => {
    const q = logQuery.trim().toLowerCase();
    return securityLogs.filter((log) => {
      const matchesFilter = logFilter === 'All' || log.status === logFilter;
      const matchesQuery =
        !q ||
        log.event.toLowerCase().includes(q) ||
        log.ip.toLowerCase().includes(q) ||
        log.actor.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [logFilter, logQuery]);

  const logsPerPage = 4;
  const totalLogPages = Math.max(1, Math.ceil(filteredLogs.length / logsPerPage));
  const safeLogPage = Math.min(logPage, totalLogPages);
  const paginatedLogs = filteredLogs.slice(
    (safeLogPage - 1) * logsPerPage,
    safeLogPage * logsPerPage
  );

  const togglePolicy = (id) => {
    const target = policies.find((policy) => policy.id === id);
    if (!target) return;
    const next = !target.enabled;
    setPolicies((prev) =>
      prev.map((policy) => (policy.id === id ? { ...policy, enabled: next } : policy))
    );
    toast.success(`${target.title} ${next ? 'enabled' : 'disabled'}`);
  };

  const handleRevokeSession = (id, device) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    toast.success(`Signed out ${device}`);
  };

  const handleGenerateToken = (e) => {
    e.preventDefault();
    const label = newTokenName.trim() || 'Service Integration Token';
    const rand = Math.random().toString(16).slice(2, 6);
    const tail = Math.random().toString(16).slice(2, 6);
    const created = {
      id: `TOK-${Date.now()}`,
      name: label,
      prefix: `sk_live_${rand}...${tail}`,
      scope: newTokenScope,
      lastUsed: 'Just created',
    };
    setTokens((prev) => [created, ...prev]);
    setNewTokenName('');
    toast.success(`Created API token "${label}"`);
  };

  const handleCopyToken = async (prefix, name) => {
    try {
      await navigator.clipboard.writeText(prefix);
      toast.success(`Copied ${name} prefix`);
    } catch {
      toast.success(`Token prefix: ${prefix}`);
    }
  };

  const handleRevokeToken = (id, name) => {
    setTokens((prev) => prev.filter((t) => t.id !== id));
    toast.success(`Revoked "${name}"`);
  };

  const leadCard = summaryCards[0];
  const sideCards = summaryCards.slice(1);
  const LeadIcon = SUMMARY_ICONS[leadCard.iconKey] || ShieldCheck;

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Security & access control"
        subtitle="Manage authentication policies, RBAC permissions, API credentials, and audit logs"
        trail={[
          { label: 'Dashboards', href: '/' },
          { label: 'Security' },
        ]}
      />

      {/* Unified 4-Cell Security Posture Ledger Bar */}
      <Card variant="elevated" padding="p-0" topAccent="bg-primary">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800">
          <div className="p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <LeadIcon size={15} strokeWidth={1.5} />
                {leadCard.label}
              </span>
              <span className="text-xs font-mono text-primary">
                {policies.filter((p) => p.enabled).length} enforced
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                  {leadCard.value}
                </p>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {leadCard.badge}
                </span>
              </div>
              <Progressbar variant="solid" color="primary" size="sm" value={94} max={100} rounded="pill" />
            </div>
          </div>

          {sideCards.map((card) => {
            const Icon = SUMMARY_ICONS[card.iconKey] || KeyRound;
            const displayVal = card.id === 'keys' ? `${tokens.length} Keys` : card.value;
            return (
              <div key={card.id} className="p-5 flex flex-col justify-between gap-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                    <Icon size={15} strokeWidth={1.5} />
                    {card.label}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                    {card.badge}
                  </span>
                </div>
                <div>
                  <p className="text-2xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                    {displayVal}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 truncate">
                    {card.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Asymmetric Split: Left Access & Policies (7) + Right Credentials & Audit (5) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="xl:col-span-7 min-w-0 space-y-6">
          {/* 2x2 Authentication Policies Grid */}
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Authentication policies
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Organization-wide identity, MFA, and network safeguards
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {policies.filter((p) => p.enabled).length}/{policies.length} active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {policies.map((policy) => {
                const PolicyIcon = POLICY_ICONS[policy.iconKey] || ShieldCheck;
                return (
                  <InnerCard
                    key={policy.id}
                    variant="default"
                    padding="p-4"
                    interactive={false}
                    className="flex-col items-stretch justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 flex items-center justify-center shrink-0">
                        <PolicyIcon size={15} strokeWidth={1.5} />
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={policy.enabled}
                        aria-label={`Toggle ${policy.title}`}
                        onClick={() => togglePolicy(policy.id)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                          policy.enabled
                            ? 'bg-primary justify-end'
                            : isDark
                              ? 'bg-zinc-700 justify-start'
                              : 'bg-zinc-300 justify-start'
                        }`}
                      >
                        <span className="h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-150" />
                      </button>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {policy.title}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                        {policy.description}
                      </p>
                    </div>
                  </InnerCard>
                );
              })}
            </div>
          </Card>

          {/* RBAC Role Matrix Card */}
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 flex items-center justify-center shrink-0">
                  <Users size={16} strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    Role-based access control
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    Workspace role assignments and privilege scopes
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                34 assigned seats
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {roleMatrix.map((item) => (
                <InnerCard
                  key={item.role}
                  variant="default"
                  padding="p-3.5"
                  interactive={false}
                  className="flex-col items-stretch gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {item.role}
                    </p>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                      {item.members} seats
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.access}</p>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-zinc-500 dark:text-zinc-400">Scope</span>
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.coverage}%
                      </span>
                    </div>
                    <Progressbar
                      variant="solid"
                      color="primary"
                      size="sm"
                      value={item.coverage}
                      max={100}
                      rounded="pill"
                    />
                  </div>
                </InnerCard>
              ))}
            </div>
          </Card>

          {/* Authorized Active Sessions */}
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Authorized active sessions
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Devices currently authenticated against your workspace
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                {sessions.length} devices
              </span>
            </div>

            <div className="space-y-2.5">
              {paginatedSessions.map((session) => {
                const DeviceIcon = DEVICE_ICONS[session.deviceType] || Monitor;
                const isCurrent = session.status === 'Current Session';
                return (
                  <InnerCard
                    key={session.id}
                    variant="default"
                    padding="p-3.5"
                    interactive={false}
                    className="items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 flex items-center justify-center shrink-0">
                        <DeviceIcon size={16} strokeWidth={1.5} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                          {session.device}
                        </p>
                        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                          {session.location} · {session.ip}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="text-end hidden sm:block">
                        <Badges
                          color={isCurrent ? 'primary' : 'success'}
                          variant="soft"
                          size="sm"
                          rounded="md"
                        >
                          {session.status}
                        </Badges>
                        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                          {session.time}
                        </p>
                      </div>
                      {!isCurrent && (
                        <Buttons
                          size="sm"
                          variant="ghost"
                          color="danger"
                          iconOnly
                          aria-label={`Sign out ${session.device}`}
                          onClick={() => handleRevokeSession(session.id, session.device)}
                        >
                          <Trash2 size={14} strokeWidth={1.5} />
                        </Buttons>
                      )}
                    </div>
                  </InnerCard>
                );
              })}
            </div>

            {sessions.length > sessionsPerPage && (
              <div className="flex justify-center pt-1">
                <Pagination
                  total={sessions.length}
                  page={safeSessionPage}
                  pageSize={sessionsPerPage}
                  onChange={(p) => setSessionPage(p)}
                  color="primary"
                  size="sm"
                  variant="outline"
                />
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: API Credentials first + Audit Log below */}
        <div className="xl:col-span-5 min-w-0 space-y-6">
          {/* API Credentials & Token Generator */}
          <Card padding="p-5" topAccent="bg-primary" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  API tokens & credentials
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Scoped bearer keys for integrations and CI pipelines
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {tokens.length} active
              </span>
            </div>

            <form onSubmit={handleGenerateToken} className="space-y-2.5">
              <div
                className={`flex h-9 w-full items-center rounded-lg border px-3 ${
                  isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50/80'
                }`}
              >
                <input
                  type="text"
                  value={newTokenName}
                  onChange={(e) => setNewTokenName(e.target.value)}
                  placeholder="Token label (e.g. Warehouse Sync)"
                  aria-label="New API token label"
                  className="w-full bg-transparent text-xs outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={newTokenScope}
                  onChange={(e) => setNewTokenScope(e.target.value)}
                  aria-label="Token scope"
                  className={`h-9 flex-1 rounded-lg border px-3 text-xs outline-none cursor-pointer ${
                    isDark
                      ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                      : 'border-zinc-200 bg-white text-zinc-900'
                  }`}
                >
                  <option value="Read & Write">Read & Write</option>
                  <option value="Read Only">Read Only</option>
                  <option value="Webhooks">Webhooks</option>
                </select>
                <Buttons
                  type="submit"
                  size="sm"
                  variant="solid"
                  color="primary"
                  leftIcon={<Plus size={14} strokeWidth={1.5} />}
                >
                  Generate
                </Buttons>
              </div>
            </form>

            <div className="space-y-2">
              {tokens.map((tok) => (
                <InnerCard
                  key={tok.id}
                  variant="default"
                  padding="p-3"
                  interactive={false}
                  className="items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {tok.name}
                      </span>
                      <Badges variant="soft" color="primary" size="sm" rounded="md">
                        {tok.scope}
                      </Badges>
                    </div>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                      {tok.prefix} · Used {tok.lastUsed}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Buttons
                      size="sm"
                      variant="ghost"
                      color="primary"
                      iconOnly
                      aria-label={`Copy ${tok.name}`}
                      onClick={() => handleCopyToken(tok.prefix, tok.name)}
                    >
                      <Copy size={14} strokeWidth={1.5} />
                    </Buttons>
                    <Buttons
                      size="sm"
                      variant="ghost"
                      color="danger"
                      iconOnly
                      aria-label={`Revoke ${tok.name}`}
                      onClick={() => handleRevokeToken(tok.id, tok.name)}
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </Buttons>
                  </div>
                </InnerCard>
              ))}
            </div>
          </Card>

          {/* Audit Logs */}
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Security audit trail
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Authentication and permission events
                </p>
              </div>
              <div className="flex items-center gap-1">
                {['All', 'Success', 'Blocked'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setLogFilter(st);
                      setLogPage(1);
                    }}
                    className={`h-7 px-2.5 rounded-md text-xs font-medium cursor-pointer transition-colors duration-150 ${
                      logFilter === st
                        ? 'bg-primary text-white'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <SearchInput
              value={logQuery}
              onChange={(val) => {
                setLogQuery(val);
                setLogPage(1);
              }}
              placeholder="Search by event, IP, or actor"
              ariaLabel="Search audit logs"
              className="w-full"
            />

            <div className="space-y-2.5">
              {paginatedLogs.length > 0 ? (
                paginatedLogs.map((log) => (
                  <InnerCard
                    key={log.id}
                    variant="default"
                    padding="p-3"
                    interactive={false}
                    className="items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                          log.status === 'Success'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {log.status === 'Success' ? (
                          <CheckCircle2 size={15} strokeWidth={1.5} />
                        ) : (
                          <AlertTriangle size={15} strokeWidth={1.5} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                          {log.event}
                        </p>
                        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                          {log.actor} · {log.ip}
                        </p>
                      </div>
                    </div>

                    <div className="text-end shrink-0 flex flex-col items-end gap-1">
                      <Badges
                        color={log.status === 'Success' ? 'success' : 'danger'}
                        variant="soft"
                        size="sm"
                        rounded="md"
                      >
                        {log.status}
                      </Badges>
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {log.time}
                      </span>
                    </div>
                  </InnerCard>
                ))
              ) : (
                <p className="text-xs text-center text-zinc-500 dark:text-zinc-400 py-6">
                  No audit events match your filter.
                </p>
              )}
            </div>

            {filteredLogs.length > logsPerPage && (
              <div className="flex justify-center pt-1">
                <Pagination
                  total={filteredLogs.length}
                  page={safeLogPage}
                  pageSize={logsPerPage}
                  onChange={(p) => setLogPage(p)}
                  color="primary"
                  size="sm"
                  variant="outline"
                />
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Security;
