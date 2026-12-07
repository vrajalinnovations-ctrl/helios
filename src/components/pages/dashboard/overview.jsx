import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  Clock,
  Copy,
  Cpu,
  CreditCard,
  DollarSign,
  Download,
  Globe,
  Home,
  Layers,
  LifeBuoy,
  MoreVertical,
  Server,
  ShieldCheck,
  Square,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import toast from 'react-hot-toast';
import { useTheme } from '../../context/themecontext';
import Avatars from '../../ui/avatars';
import Badges from '../../ui/badges';
import Breadcrumbs from '../../ui/breadcrumbs';
import Buttons from '../../ui/buttons';
import Card from '../../ui/card';
import DropDown from '../../ui/dropdowns';
import InnerCard from '../../ui/innercard';
import Progressbar from '../../ui/progressbars';
import SearchInput from '../../ui/searchinput';
import Table from '../../ui/table';
import img1 from '../../../assets/user/avatar-1.jpg';
import img2 from '../../../assets/user/avatar-2.jpg';
import img3 from '../../../assets/user/avatar-3.jpg';
import img4 from '../../../assets/user/avatar-4.jpg';
import img5 from '../../../assets/user/avatar-5.jpg';
import overviewData from '../../mokdata/overviewData.json';

const {
  timeframes: TIMEFRAMES,
  kpiByRange: KPI_BY_RANGE,
  seriesByRange: SERIES_BY_RANGE,
  planBreakdown: PLAN_BREAKDOWN,
  recentInvoices: RECENT_INVOICES,
  systemMetrics: SYSTEM_METRICS,
  activityFeed: ACTIVITY_FEED,
  acquisitionData: ACQUISITION_DATA,
  trafficSources: TRAFFIC_SOURCES,
  regionalMetrics: REGIONAL_METRICS,
  initialMilestones: INITIAL_MILESTONES,
  topWorkspaces: TOP_WORKSPACES,
  teamRoster: TEAM_ROSTER,
  serviceEndpoints: SERVICE_ENDPOINTS,
} = overviewData;

const KPI_ICONS = {
  DollarSign,
  Users,
  Zap,
  ShieldCheck,
};

const ACTIVITY_ICONS = {
  CreditCard,
  CheckCircle2,
  Activity,
  LifeBuoy,
};

const TEAM_AVATARS = {
  img1,
  img2,
  img4,
  img5,
};

const AcquisitionTooltip = ({ active, payload, label, isDark }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      className={`rounded-xl border backdrop-blur-xl px-3.5 py-2.5 text-xs ${
        isDark
          ? 'bg-zinc-950/75 border-white/15 text-zinc-100 shadow-2xl shadow-black/60'
          : 'bg-white/85 border-white/80 text-zinc-900 shadow-lg shadow-zinc-950/10'
      }`}
    >
      <div className="font-medium text-zinc-900 dark:text-zinc-100">{label}</div>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          className="mt-1 flex items-center justify-between gap-4 font-mono tabular-nums"
        >
          <span className="text-zinc-500 dark:text-zinc-400 capitalize">{entry.dataKey}</span>
          <span className="font-medium">{Number(entry.value).toLocaleString('en-US')}</span>
        </div>
      ))}
    </div>
  );
};

const ChartTooltip = ({ active, payload, label, metric, isDark }) => {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;
  const raw = payload[0].value;
  const formatted =
    metric === 'revenue'
      ? `$ ${Number(raw).toLocaleString('en-US')}`
      : metric === 'requests'
        ? `${Number(raw).toLocaleString('en-US')}K`
        : Number(raw).toLocaleString('en-US');

  return (
    <div
      className={`rounded-xl border backdrop-blur-2xl px-3.5 py-2.5 text-xs ${
        isDark
          ? 'bg-zinc-950/80 border-white/15 text-zinc-100 ring-1 ring-inset ring-white/10 shadow-2xl shadow-black/70'
          : 'bg-white/90 border-white/90 text-zinc-900 ring-1 ring-inset ring-white shadow-lg shadow-zinc-950/10'
      }`}
    >
      <div className="text-zinc-500 dark:text-zinc-400 font-mono">{label}</div>
      <div className="mt-1.5 flex items-center gap-2.5">
        <span className="text-sm font-mono font-semibold tabular-nums text-zinc-900 dark:text-white">
          {formatted}
        </span>
        {point?.delta && (
          <span className="inline-flex items-center rounded-md border border-emerald-500/25 bg-emerald-500/15 px-1.5 py-0.5 text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400">
            {point.delta}
          </span>
        )}
      </div>
    </div>
  );
};

const Overview = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const isDark = theme === 'dark';

  const [range, setRange] = useState('30D');
  const [chartMetric, setChartMetric] = useState('revenue');
  const [invoiceFilter, setInvoiceFilter] = useState('All');
  const [milestoneFilter, setMilestoneFilter] = useState('All');
  const [milestones, setMilestones] = useState(INITIAL_MILESTONES);
  const [workspaceQuery, setWorkspaceQuery] = useState('');

  const kpis = KPI_BY_RANGE[range];
  const series = SERIES_BY_RANGE[range];

  const filteredInvoices = useMemo(() => {
    if (invoiceFilter === 'All') return RECENT_INVOICES;
    return RECENT_INVOICES.filter((row) => row.status === invoiceFilter);
  }, [invoiceFilter]);

  const filteredMilestones = useMemo(() => {
    if (milestoneFilter === 'Active') return milestones.filter((m) => !m.done);
    if (milestoneFilter === 'Done') return milestones.filter((m) => m.done);
    return milestones;
  }, [milestoneFilter, milestones]);

  const filteredWorkspaces = useMemo(() => {
    const q = workspaceQuery.trim().toLowerCase();
    if (!q) return TOP_WORKSPACES;
    return TOP_WORKSPACES.filter(
      (ws) => ws.name.toLowerCase().includes(q) || ws.tier.toLowerCase().includes(q)
    );
  }, [workspaceQuery]);

  const toggleMilestone = (id) => {
    setMilestones((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, done: !item.done, progress: !item.done ? 100 : 75 }
          : item
      )
    );
  };

  const workspaceColumns = [
    {
      key: 'name',
      title: 'Organization',
      render: (value, row) => (
        <div className="min-w-0">
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{value}</div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">{row.tier}</div>
        </div>
      ),
    },
    {
      key: 'seats',
      title: 'Seats',
      align: 'right',
      render: (value) => <span className="text-xs font-mono tabular-nums">{value}</span>,
    },
    {
      key: 'spend',
      title: 'Monthly spend',
      align: 'right',
      render: (value) => (
        <span className="text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
          {value}
        </span>
      ),
    },
    {
      key: 'usage',
      title: 'Quota used',
      align: 'center',
      render: (value) => (
        <span className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-300">{value}</span>
      ),
    },
    {
      key: 'status',
      title: 'Health',
      align: 'right',
      render: (value) => (
        <Badges
          color={value === 'Healthy' ? 'success' : 'warning'}
          variant="soft"
          size="sm"
          rounded="md"
        >
          {value}
        </Badges>
      ),
    },
  ];

  const invoiceColumns = [
    {
      key: 'customer',
      title: 'Workspace',
      render: (value, row) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center text-xs font-mono font-medium shrink-0">
            {value.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{value}</div>
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{row.id}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'plan',
      title: 'Plan',
      render: (value) => <span className="text-xs text-zinc-600 dark:text-zinc-300">{value}</span>,
    },
    {
      key: 'date',
      title: 'Date',
      render: (value) => (
        <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">{value}</span>
      ),
    },
    {
      key: 'amount',
      title: 'Amount',
      align: 'right',
      render: (value) => (
        <span className="text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      align: 'right',
      render: (value) => (
        <Badges
          color={value === 'Paid' ? 'success' : 'warning'}
          variant="soft"
          size="sm"
          rounded="md"
        >
          {value}
        </Badges>
      ),
    },
  ];

  const handleCopyWorkspaceId = async () => {
    try {
      await navigator.clipboard.writeText('WS-58547458');
      toast.success('Workspace ID copied');
    } catch {
      toast.success('Workspace ID: WS-58547458');
    }
  };

  const leadKpi = kpis[0];
  const secondaryKpis = kpis.slice(1);
  const LeadIcon = KPI_ICONS[leadKpi.iconKey] || DollarSign;

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Page Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Portfolio &amp; workspace
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/70 px-2.5 py-0.5 text-xs font-mono text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`inline-flex items-center rounded-full border p-1 backdrop-blur-md ${
              isDark
                ? 'bg-white/5 border-white/10'
                : 'bg-white/70 border-white/80 shadow-xs'
            }`}
          >
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setRange(tf)}
                className={`h-7 px-3 rounded-full text-xs font-mono font-medium cursor-pointer transition-colors duration-150 ${
                  range === tf
                    ? isDark
                      ? 'bg-white/15 text-white border border-white/15'
                      : 'bg-primary text-white'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <Buttons
            size="sm"
            variant="solid"
            color="primary"
            rounded="full"
            leftIcon={<Download size={14} strokeWidth={1.5} />}
            onClick={() => toast.success(`Exported ${range} workspace report`)}
          >
            Export
          </Buttons>

          <Breadcrumbs
            className="hidden xl:inline-flex"
            items={[
              { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
              { label: 'Overview' },
            ]}
          />
        </div>
      </div>

      {/* Executive Summary (Glass Holdings Hero + 3 Minimal KPI Glass Cards) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <Card
          variant="ambient"
          padding="p-5"
          className="xl:col-span-5"
          innerClassName="h-full flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {leadKpi.label}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="rounded-full border border-zinc-200/80 bg-white/60 px-2.5 py-0.5 text-xs font-mono text-zinc-600 dark:border-white/15 dark:bg-white/10 dark:text-zinc-200">
                {range}
              </span>
              <div className="h-8 w-8 rounded-full border border-zinc-200/80 bg-white/60 text-zinc-600 dark:border-white/15 dark:bg-white/10 dark:text-zinc-200 flex items-center justify-center">
                <LeadIcon size={15} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-3 flex-wrap">
            <p className="text-3xl sm:text-4xl font-medium font-mono tabular-nums tracking-tight text-zinc-900 dark:text-white">
              {leadKpi.value}
            </p>
            <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
              <span
                className={`inline-flex items-center gap-0.5 font-medium ${
                  leadKpi.up
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {leadKpi.up ? <ArrowUpRight size={13} strokeWidth={1.75} /> : <ArrowDownRight size={13} strokeWidth={1.75} />}
                {leadKpi.delta}
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">{leadKpi.note}</span>
            </div>
          </div>
        </Card>

        <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-0">
          {secondaryKpis.map((item) => {
            const Icon = KPI_ICONS[item.iconKey] || Users;
            return (
              <Card
                key={item.id}
                padding="p-5"
                className="flex flex-col justify-between"
                innerClassName="h-full flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                    {item.label}
                  </span>
                  <Icon size={15} strokeWidth={1.5} className="text-zinc-400 dark:text-zinc-500 shrink-0" />
                </div>

                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <p className="text-2xl font-medium font-mono tabular-nums tracking-tight text-zinc-900 dark:text-white">
                    {item.value}
                  </p>
                  <span
                    className={`inline-flex items-center gap-0.5 text-xs font-mono font-medium tabular-nums shrink-0 ${
                      item.up
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {item.up ? <ArrowUpRight size={12} strokeWidth={1.75} /> : <ArrowDownRight size={12} strokeWidth={1.75} />}
                    {item.delta}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Main Analytics Split (8 / 4) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 min-w-0">
          <Card padding="p-5" className="h-full" innerClassName="h-full flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Performance trajectory
              </h2>

              <div
                className={`inline-flex flex-wrap items-center gap-1 rounded-full border p-1 backdrop-blur-md ${
                  isDark
                    ? 'bg-white/5 border-white/10'
                    : 'bg-white/70 border-zinc-200/80'
                }`}
              >
                {[
                  { id: 'revenue', label: 'Revenue' },
                  { id: 'signups', label: 'Signups' },
                  { id: 'requests', label: 'API' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setChartMetric(tab.id)}
                    className={`h-7 px-3 rounded-full text-xs font-medium cursor-pointer transition-colors duration-150 ${
                      chartMetric === tab.id
                        ? isDark
                          ? 'bg-white/15 text-white border border-white/15'
                          : 'bg-white text-zinc-900 border border-zinc-200/80 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div dir="ltr" className="flex-1 min-h-72 w-full min-w-0 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
                <AreaChart data={series} margin={{ top: 12, right: 10, left: -4, bottom: 0 }}>
                  <defs>
                    <linearGradient id="overviewMainGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary-color)" stopOpacity={0.32} />
                      <stop offset="65%" stopColor="var(--primary-color)" stopOpacity={0.08} />
                      <stop offset="100%" stopColor="var(--primary-color)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke={isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(24, 24, 27, 0.06)'}
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="label"
                    stroke={isDark ? '#a1a1aa' : '#71717a'}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={22}
                    padding={{ left: 6, right: 6 }}
                  />
                  <YAxis
                    stroke={isDark ? '#a1a1aa' : '#71717a'}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={48}
                    domain={['auto', 'auto']}
                    tickFormatter={(v) =>
                      chartMetric === 'revenue'
                        ? v >= 1000
                          ? `$${Math.round(v / 1000)}k`
                          : `$${v}`
                        : chartMetric === 'requests'
                          ? v >= 1000
                            ? `${(v / 1000).toFixed(1)}M`
                            : `${v}k`
                          : `${v}`
                    }
                  />
                  <Tooltip
                    cursor={{
                      stroke: isDark ? 'rgba(255, 255, 255, 0.28)' : 'rgba(24, 24, 27, 0.2)',
                      strokeWidth: 1,
                      strokeDasharray: '4 4',
                    }}
                    content={<ChartTooltip metric={chartMetric} isDark={isDark} />}
                  />
                  <Area
                    type="monotone"
                    dataKey={chartMetric}
                    stroke="var(--primary-color)"
                    strokeWidth={2.25}
                    fillOpacity={1}
                    fill="url(#overviewMainGradient)"
                    activeDot={{
                      r: 6,
                      fill: isDark ? '#f5d0fe' : '#ffffff',
                      stroke: 'var(--primary-color)',
                      strokeWidth: 2.5,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Plan Revenue Mix */}
        <div className="xl:col-span-4 min-w-0">
          <Card padding="p-5" className="h-full" innerClassName="flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Revenue by tier
              </h2>
              <DropDown
                onlyIcon
                variant="iconGhost"
                size="sm"
                placement="bottom-end"
                icon={<MoreVertical size={16} strokeWidth={1.5} />}
                items={[
                  { label: 'View Billing', onClick: () => navigate('/billing') },
                  { label: 'Export Breakdown', onClick: () => toast.success('Tier breakdown exported') },
                ]}
              />
            </div>

            <div dir="ltr" className="h-44 w-full min-w-0 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
                <RechartsPieChart>
                  <Tooltip
                    formatter={(val) => `${val}%`}
                    contentStyle={{
                      borderRadius: '8px',
                      border: isDark ? '1px solid #27272a' : '1px solid #e4e4e7',
                      backgroundColor: isDark ? '#18181b' : '#ffffff',
                      color: isDark ? '#f4f4f5' : '#18181b',
                      fontSize: '12px',
                    }}
                  />
                  <Pie
                    data={PLAN_BREAKDOWN}
                    dataKey="share"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={70}
                    paddingAngle={4}
                  >
                    {PLAN_BREAKDOWN.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {PLAN_BREAKDOWN.map((tier) => (
                <InnerCard
                  key={tier.name}
                  variant="default"
                  padding="p-3"
                  interactive={false}
                  className="justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: tier.color }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {tier.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {tier.seats}
                      </p>
                    </div>
                  </div>
                  <div className="text-end shrink-0">
                    <p className="text-xs font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                      {tier.amount}
                    </p>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {tier.share}%
                    </p>
                  </div>
                </InnerCard>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Operations Split (7 / 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Invoices & Billing */}
        <div className="lg:col-span-7 min-w-0">
          <Card padding="p-0" className="h-full flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-zinc-200/80 dark:border-white/10">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Recent invoices
              </h2>

              <div className="flex flex-wrap items-center gap-1.5">
                {['All', 'Paid', 'Pending'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setInvoiceFilter(status)}
                    className={`h-7 px-3 rounded-full text-xs font-medium cursor-pointer transition-colors duration-150 ${
                      invoiceFilter === status
                        ? 'bg-primary text-white'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10'
                    }`}
                  >
                    {status}
                  </button>
                ))}
                <Buttons
                  size="xs"
                  variant="ghost"
                  color="primary"
                  rightIcon={<ArrowRight size={13} />}
                  onClick={() => navigate('/invoices')}
                >
                  View all
                </Buttons>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table
                columns={invoiceColumns}
                data={filteredInvoices}
                theme={theme}
                cellPadding="py-3.5 px-5"
                rowClassName="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                emptyMessage="No invoices match this status."
              />
            </div>
          </Card>
        </div>

        {/* System Health & Live Feed */}
        <div className="lg:col-span-5 min-w-0 space-y-6">
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Server size={16} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Infrastructure health
                </h2>
              </div>
              <span className="font-mono text-xs font-medium tabular-nums text-emerald-600 dark:text-emerald-400 shrink-0">
                99.98%
              </span>
            </div>

            <div className="space-y-3.5">
              {SYSTEM_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      {metric.label}
                    </span>
                    <span className="font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                      {metric.display}
                    </span>
                  </div>
                  <Progressbar
                    variant="solid"
                    color={metric.color}
                    size="sm"
                    value={metric.value}
                    max={100}
                    rounded="pill"
                  />
                </div>
              ))}
            </div>
          </Card>

          <Card padding="p-5" innerClassName="space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Activity stream
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <Clock size={13} strokeWidth={1.5} /> Live
              </span>
            </div>

            <div className="space-y-2">
              {ACTIVITY_FEED.map((event) => {
                const EventIcon = ACTIVITY_ICONS[event.iconKey] || Activity;
                return (
                  <InnerCard
                    key={event.id}
                    variant="default"
                    padding="p-3"
                    interactive={false}
                    className="gap-3"
                  >
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${event.tone}`}>
                      <EventIcon size={15} strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {event.title}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                        {event.meta}
                      </p>
                    </div>
                  </InnerCard>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Acquisition & Traffic Channels (7 / 5) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 min-w-0">
          <Card padding="p-5" className="h-full" innerClassName="h-full flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Acquisition funnel
              </h2>
              <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                8.1% avg
              </span>
            </div>

            <div dir="ltr" className="flex-1 min-h-64 w-full min-w-0 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
                <BarChart data={ACQUISITION_DATA} margin={{ top: 10, right: 8, left: -4, bottom: 0 }}>
                  <CartesianGrid
                    vertical={false}
                    stroke={isDark ? 'rgba(244, 244, 245, 0.08)' : 'rgba(24, 24, 27, 0.08)'}
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="channel"
                    stroke={isDark ? '#a1a1aa' : '#71717a'}
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke={isDark ? '#a1a1aa' : '#71717a'}
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    width={44}
                    tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                  />
                  <Tooltip
                    content={<AcquisitionTooltip isDark={isDark} />}
                    cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)' }}
                  />
                  <Bar dataKey="visits" fill="var(--primary-color)" radius={[6, 6, 0, 0]} />
                  <Bar
                    dataKey="conversions"
                    fill={isDark ? '#52525b' : '#94a3b8'}
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="xl:col-span-5 min-w-0">
          <Card padding="p-5" className="h-full" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Top traffic sources
              </h2>
              <Buttons
                size="xs"
                variant="ghost"
                color="primary"
                rightIcon={<ArrowRight size={13} />}
                onClick={() => navigate('/analytics')}
              >
                Analytics
              </Buttons>
            </div>

            <div className="space-y-3">
              {TRAFFIC_SOURCES.map((source) => (
                <InnerCard
                  key={source.name}
                  variant="default"
                  padding="p-3.5"
                  interactive={false}
                  className="flex-col items-stretch gap-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {source.name}
                    </span>
                    <div className="flex items-center gap-2 shrink-0 font-mono tabular-nums">
                      <span className="text-zinc-500 dark:text-zinc-400">{source.rate}</span>
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {source.visitors}
                      </span>
                    </div>
                  </div>
                  <Progressbar
                    variant="solid"
                    color={source.color}
                    size="sm"
                    value={source.share}
                    max={50}
                    rounded="pill"
                  />
                </InnerCard>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Regional Distribution & Quarterly Milestones (6 / 6) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 min-w-0">
          <Card padding="p-5" className="h-full" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Globe size={16} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Regional revenue
                </h2>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                4 regions
              </span>
            </div>

            <div className="space-y-3">
              {REGIONAL_METRICS.map((region) => (
                <InnerCard
                  key={region.region}
                  variant="default"
                  padding="p-3.5"
                  interactive={false}
                  className="flex-col items-stretch gap-2"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {region.region}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {region.orgs}
                      </p>
                    </div>
                    <div className="text-end shrink-0">
                      <p className="text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                        {region.revenue}
                      </p>
                      <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                        {region.delta}
                      </p>
                    </div>
                  </div>
                  <Progressbar
                    variant="solid"
                    color={region.color}
                    size="sm"
                    value={region.share}
                    max={100}
                    rounded="pill"
                  />
                </InnerCard>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <Card padding="p-5" className="h-full" innerClassName="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Target size={16} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Quarterly milestones
                </h2>
              </div>

              <div className="flex items-center gap-1">
                {['All', 'Active', 'Done'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setMilestoneFilter(tab)}
                    className={`h-7 px-3 rounded-full text-xs font-medium cursor-pointer transition-colors duration-150 ${
                      milestoneFilter === tab
                        ? 'bg-primary text-white'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredMilestones.map((item) => (
                <InnerCard
                  key={item.id}
                  variant="default"
                  padding="p-3.5"
                  onClick={() => toggleMilestone(item.id)}
                  className="flex-col items-stretch gap-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="mt-0.5 text-primary shrink-0">
                        {item.done ? <CheckSquare size={16} strokeWidth={1.5} /> : <Square size={16} strokeWidth={1.5} />}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium truncate ${
                            item.done
                              ? 'line-through text-zinc-500 dark:text-zinc-400'
                              : 'text-zinc-900 dark:text-zinc-100'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                          {item.owner} · {item.due}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100 shrink-0">
                      {item.progress}%
                    </span>
                  </div>
                  <Progressbar
                    variant="solid"
                    color={item.done ? 'success' : 'primary'}
                    size="sm"
                    value={item.progress}
                    max={100}
                    rounded="pill"
                  />
                </InnerCard>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Top Workspaces & On-Call Team Roster (8 / 4) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 min-w-0">
          <Card padding="p-0" className="h-full flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 border-b border-zinc-200/80 dark:border-white/10">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Top customer workspaces
              </h2>

              <SearchInput
                value={workspaceQuery}
                onChange={setWorkspaceQuery}
                placeholder="Filter organizations"
                ariaLabel="Filter organizations"
                className="w-full sm:w-64"
              />
            </div>

            <div className="overflow-x-auto">
              <Table
                columns={workspaceColumns}
                data={filteredWorkspaces}
                theme={theme}
                cellPadding="py-3.5 px-5"
                rowClassName="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                emptyMessage="No workspaces match your filter."
              />
            </div>
          </Card>
        </div>

        <div className="xl:col-span-4 min-w-0">
          <Card padding="p-5" className="h-full" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Operations roster
              </h2>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                4 active
              </span>
            </div>

            <div className="space-y-2">
              {TEAM_ROSTER.map((member) => (
                <InnerCard
                  key={member.name}
                  variant="default"
                  padding="p-3"
                  interactive={false}
                  className="justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatars src={TEAM_AVATARS[member.avatarKey]} size="md" variant="soft" className="shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {member.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <Badges
                    size="sm"
                    variant="soft"
                    rounded="md"
                    color={
                      member.status === 'Online'
                        ? 'success'
                        : member.status === 'On Call'
                          ? 'primary'
                          : 'warning'
                    }
                  >
                    {member.status}
                  </Badges>
                </InnerCard>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Service Endpoints & Latency Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICE_ENDPOINTS.map((ep) => (
          <Card key={ep.name} padding="p-4" innerClassName="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <Cpu size={15} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {ep.name}
                  </p>
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
                    {ep.region}
                  </p>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-zinc-200/80 dark:border-white/10 text-xs font-mono tabular-nums">
              <span className="text-zinc-500 dark:text-zinc-400">{ep.latency}</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                {ep.uptime}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Bottom Workspace & Queue Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card padding="p-5" innerClassName="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <Avatars
              src={img3}
              size="lg"
              variant="soft"
              className="ring-1 ring-zinc-200 dark:ring-zinc-700 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Vraj Makvana
                </h3>
                <Badges variant="soft" color="primary" size="sm" rounded="md">
                  Admin
                </Badges>
              </div>
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                WS-58547458
              </p>
            </div>
          </div>
          <Buttons
            size="sm"
            variant="outline"
            color="secondary"
            iconOnly
            aria-label="Copy Workspace ID"
            onClick={handleCopyWorkspaceId}
          >
            <Copy size={15} strokeWidth={1.5} />
          </Buttons>
        </Card>

        <Card padding="p-5" innerClassName="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-10 w-10 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
              <ClipboardCheck size={18} strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                Approval queue
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                6 payouts and 4 verifications pending
              </p>
            </div>
          </div>
          <Buttons
            size="sm"
            variant="outline"
            color="primary"
            rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
            onClick={() => navigate('/approvals')}
          >
            Review
          </Buttons>
        </Card>

        <Card padding="p-5" innerClassName="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-10 w-10 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
              <Layers size={18} strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                Support desk
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                8 open tickets · 18m avg response
              </p>
            </div>
          </div>
          <Buttons
            size="sm"
            variant="outline"
            color="secondary"
            rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
            onClick={() => navigate('/support-ticket')}
          >
            Open
          </Buttons>
        </Card>
      </div>
    </div>
  );
};

export default Overview;
