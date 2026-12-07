import React, { useState } from 'react';
import {
  Cog,
  Gauge,
  Save,
  Server,
  SlidersHorizontal,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../../context/themecontext';
import Buttons from '../../ui/buttons';
import Card from '../../ui/card';
import InnerCard from '../../ui/innercard';
import PageHeader from '../../ui/pageheader';
import settingsData from '../../mokdata/settingsData.json';

const { platformSettings, quotaConfig, serverInfo } = settingsData;

const Settings = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [maintenance, setMaintenance] = useState(false);
  const [userRegistration, setUserRegistration] = useState(true);
  const [enforceMFA, setEnforceMFA] = useState(true);

  const [formData, setFormData] = useState({
    platformName: platformSettings.platformName,
    supportEmail: platformSettings.supportEmail,
    apiRateLimit: quotaConfig.apiRateLimit,
    webhookTimeoutMs: quotaConfig.webhookTimeoutMs,
    trialDays: quotaConfig.trialDays,
  });

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Workspace configuration saved');
  };

  const controlItems = [
    {
      id: 'maintenance',
      title: 'Maintenance mode',
      desc: 'Pause non-admin workspace access during upgrades',
      value: maintenance,
      onToggle: () => {
        setMaintenance((prev) => {
          const next = !prev;
          toast[next ? 'error' : 'success'](`Maintenance mode ${next ? 'enabled' : 'disabled'}`);
          return next;
        });
      },
    },
    {
      id: 'signup',
      title: 'Self-serve signups',
      desc: 'Allow new organizations to create workspaces',
      value: userRegistration,
      onToggle: () => {
        setUserRegistration((prev) => {
          const next = !prev;
          toast[next ? 'success' : 'error'](`Self-serve signups ${next ? 'enabled' : 'paused'}`);
          return next;
        });
      },
    },
    {
      id: 'mfa',
      title: 'Enforce admin MFA',
      desc: 'Require passkey or 2FA for billing and security changes',
      value: enforceMFA,
      onToggle: () => {
        setEnforceMFA((prev) => {
          const next = !prev;
          toast.success(`Admin MFA enforcement ${next ? 'enabled' : 'disabled'}`);
          return next;
        });
      },
    },
  ];

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Workspace configuration"
        subtitle="Manage workspace identity, API rate quotas, operational flags, and cluster diagnostics"
        trail={[
          { label: 'Operations', href: '/settings' },
          { label: 'Settings' },
        ]}
      />

      {/* Reversed Layout: Left Summary, Save & Diagnostics Rail (4) + Right Form & Feature Flags Grid (8) */}
      <form onSubmit={handleSave} className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Diagnostics & Action Rail */}
        <div className="xl:col-span-4 min-w-0 space-y-6">
          <Card variant="elevated" padding="p-5" topAccent="bg-primary" innerClassName="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  {formData.platformName || 'Helios Workspace'}
                </h2>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {formData.supportEmail}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Active
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-zinc-200/80 dark:divide-zinc-800 border-y border-zinc-200/80 dark:border-zinc-800 py-3 text-xs">
              <div className="pe-3">
                <span className="text-zinc-500 dark:text-zinc-400 block">Rate ceiling</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 block">
                  {formData.apiRateLimit} req/m
                </span>
              </div>
              <div className="ps-3">
                <span className="text-zinc-500 dark:text-zinc-400 block">Trial window</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 block">
                  {formData.trialDays} days
                </span>
              </div>
            </div>

            <Buttons
              type="submit"
              color="primary"
              variant="solid"
              size="md"
              fullWidth
              leftIcon={<Save size={15} strokeWidth={1.5} />}
            >
              Save configuration
            </Buttons>
          </Card>

          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 shrink-0">
                <Server size={15} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Cluster diagnostics
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Runtime and infrastructure health
                </p>
              </div>
            </div>

            <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
              {serverInfo.map((info) => (
                <div key={info.label} className="flex justify-between items-center text-xs py-2.5">
                  <span className="text-zinc-500 dark:text-zinc-400">{info.label}</span>
                  <span
                    className={`font-medium font-mono ${
                      info.tone === 'success'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : info.tone === 'primary'
                          ? 'text-primary'
                          : 'text-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    {info.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Form & Operational Toggles Grid */}
        <div className="xl:col-span-8 min-w-0 space-y-6">
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 shrink-0">
                <Cog size={15} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  General workspace details
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Organization branding and primary administrator support contact
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <InnerCard variant="default" padding="p-3.5" interactive={false} className="flex-col items-start gap-1.5">
                <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Workspace name
                </label>
                <input
                  type="text"
                  value={formData.platformName}
                  onChange={(e) => setFormData({ ...formData, platformName: e.target.value })}
                  className="w-full bg-transparent outline-none text-sm font-medium text-zinc-900 dark:text-zinc-100"
                />
              </InnerCard>

              <InnerCard variant="default" padding="p-3.5" interactive={false} className="flex-col items-start gap-1.5">
                <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Support contact email
                </label>
                <input
                  type="email"
                  value={formData.supportEmail}
                  onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                  className="w-full bg-transparent outline-none text-sm font-medium text-zinc-900 dark:text-zinc-100"
                />
              </InnerCard>
            </div>
          </Card>

          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 shrink-0">
                <Gauge size={15} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  API quotas & onboarding defaults
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Global ingestion rate ceilings, webhook timeouts, and workspace trial length
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <InnerCard variant="default" padding="p-3.5" interactive={false} className="flex-col items-start gap-1.5">
                <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  API burst limit (req/min)
                </label>
                <input
                  type="text"
                  value={formData.apiRateLimit}
                  onChange={(e) => setFormData({ ...formData, apiRateLimit: e.target.value })}
                  className="w-full bg-transparent outline-none text-sm font-medium font-mono text-zinc-900 dark:text-zinc-100"
                />
              </InnerCard>

              <InnerCard variant="default" padding="p-3.5" interactive={false} className="flex-col items-start gap-1.5">
                <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Webhook timeout (ms)
                </label>
                <input
                  type="text"
                  value={formData.webhookTimeoutMs}
                  onChange={(e) => setFormData({ ...formData, webhookTimeoutMs: e.target.value })}
                  className="w-full bg-transparent outline-none text-sm font-medium font-mono text-zinc-900 dark:text-zinc-100"
                />
              </InnerCard>

              <InnerCard variant="default" padding="p-3.5" interactive={false} className="flex-col items-start gap-1.5">
                <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Default trial window (days)
                </label>
                <input
                  type="text"
                  value={formData.trialDays}
                  onChange={(e) => setFormData({ ...formData, trialDays: e.target.value })}
                  className="w-full bg-transparent outline-none text-sm font-medium font-mono text-zinc-900 dark:text-zinc-100"
                />
              </InnerCard>
            </div>
          </Card>

          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 shrink-0">
                <SlidersHorizontal size={15} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Operational controls
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Live workspace access and enforcement toggles
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              {controlItems.map((ctrl) => (
                <InnerCard
                  key={ctrl.id}
                  variant="default"
                  padding="p-4"
                  interactive={false}
                  className="flex-col items-stretch justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {ctrl.title}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={ctrl.value}
                      aria-label={`Toggle ${ctrl.title}`}
                      onClick={ctrl.onToggle}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                        ctrl.value
                          ? 'bg-primary justify-end'
                          : isDark
                            ? 'bg-zinc-700 justify-start'
                            : 'bg-zinc-300 justify-start'
                      }`}
                    >
                      <span className="h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-150" />
                    </button>
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {ctrl.desc}
                  </span>
                </InnerCard>
              ))}
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
};

export default Settings;
