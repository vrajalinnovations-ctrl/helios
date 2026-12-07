import React, { useMemo, useState } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, BarChart3, BellPlus, Filter, Globe, Layers,} from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,} from 'recharts';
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
import Table from '../../ui/table';
import analyticsData from '../../mokdata/analyticsData.json';

const {
  streams,
  timeframes,
  funnelSteps,
  deviceBreakdown,
  topRoutes,
  cadenceOptions,
  initialCohorts,
} = analyticsData;

const ChartTooltip = ({ active, payload, label, unit, isDark }) => {
  if (!active || !payload || !payload.length) return null;
  const val = payload[0].value;
  return (
    <div
      className={`rounded-lg border px-3 py-2 text-xs ${
        isDark
          ? 'bg-zinc-900 border-zinc-800 text-zinc-100 shadow-xl shadow-black/50'
          : 'bg-white border-zinc-200 text-zinc-900 shadow-lg shadow-zinc-950/10'
      }`}
    >
      <div className="text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">{label}</div>
      <div className="mt-1 font-mono font-medium tabular-nums">
        {Number(val).toLocaleString('en-US')} {unit}
      </div>
    </div>
  );
};

const Analytics = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [selectedStreamId, setSelectedStreamId] = useState(streams[0].id);
  const [activeTimeframe, setActiveTimeframe] = useState('1h');
  const [cohorts, setCohorts] = useState(initialCohorts);
  const [cohortSearch, setCohortSearch] = useState('');
  const [cohortPage, setCohortPage] = useState(1);

  const [alertName, setAlertName] = useState('');
  const [alertThreshold, setAlertThreshold] = useState('500');
  const [alertCadence, setAlertCadence] = useState('Daily');
  const [alertMode, setAlertMode] = useState('threshold');

  const activeStream = useMemo(
    () => streams.find((s) => s.id === selectedStreamId) || streams[0],
    [selectedStreamId]
  );

  const isPositiveChange = !activeStream.change?.toString().trim().startsWith('-');

  const chartData = useMemo(() => {
    const seed = streams.findIndex((s) => s.id === selectedStreamId) + 1;
    const tfScale = timeframes.indexOf(activeTimeframe) + 1;
    const base = Number(activeStream.headline.replace(/,/g, '')) || 20000;
    return Array.from({ length: 16 }, (_, i) => {
      const wave =
        Math.sin(i * 0.55 + seed) * (base * 0.14) +
        Math.cos(i * 0.3 + tfScale) * (base * 0.07);
      const drift = i * (base * 0.012);
      return {
        time: `${String(i + 8).padStart(2, '0')}:00`,
        events: Math.max(1000, Math.round(base * 0.85 + wave + drift)),
      };
    });
  }, [selectedStreamId, activeTimeframe, activeStream.headline]);

  const filteredCohorts = useMemo(() => {
    const q = cohortSearch.trim().toLowerCase();
    if (!q) return cohorts;
    return cohorts.filter(
      (item) =>
        item.campaign.toLowerCase().includes(q) ||
        item.channel.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    );
  }, [cohorts, cohortSearch]);

  const cohortsPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(filteredCohorts.length / cohortsPerPage));
  const safePage = Math.min(cohortPage, totalPages);
  const paginatedCohorts = filteredCohorts.slice(
    (safePage - 1) * cohortsPerPage,
    safePage * cohortsPerPage
  );

  const handleCreateRule = (e) => {
    e.preventDefault();
    const ruleTitle = alertName.trim() || `${activeStream.label} ${alertCadence} Monitor`;
    const newRule = {
      id: `COH-${407 + cohorts.length}`,
      campaign: ruleTitle,
      channel: alertCadence,
      visitors: `${Number(alertThreshold) || 500} min`,
      activated: alertMode === 'threshold' ? 'Threshold' : 'Anomaly',
      rate: 'Tracking',
      mrrImpact: '$0',
      status: 'Active',
    };
    setCohorts([newRule, ...cohorts]);
    toast.success(`Saved ${alertMode} rule "${ruleTitle}" (${alertCadence})`);
    setAlertName('');
  };

  const columns = [
    {
      key: 'campaign',
      title: 'Campaign / Cohort',
      render: (value, row) => (
        <div className="min-w-0">
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{value}</div>
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{row.id}</div>
        </div>
      ),
    },
    {
      key: 'channel',
      title: 'Channel',
      render: (value) => (
        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">{value}</span>
      ),
    },
    {
      key: 'visitors',
      title: 'Visitors',
      align: 'right',
      render: (value) => (
        <span className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-300">{value}</span>
      ),
    },
    {
      key: 'activated',
      title: 'Activated',
      align: 'right',
      render: (value) => (
        <span className="font-mono text-xs tabular-nums text-zinc-900 dark:text-zinc-100">{value}</span>
      ),
    },
    {
      key: 'rate',
      title: 'Conv. rate',
      align: 'right',
      render: (value) => (
        <span className="font-mono text-xs font-medium tabular-nums text-primary">{value}</span>
      ),
    },
    {
      key: 'mrrImpact',
      title: 'MRR impact',
      align: 'right',
      render: (value) => (
        <span className="font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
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
          color={value === 'Active' ? 'success' : 'warning'}
          variant="soft"
          size="sm"
          rounded="md"
        >
          {value}
        </Badges>
      ),
    },
  ];

  const transitionUI = 'transition-colors duration-150 ease-out';

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Product & revenue analytics"
        subtitle="Inspect telemetry streams, funnel conversion steps, and cohort attribution"
        trail={[
          { label: 'Dashboards', href: '/' },
          { label: 'Analytics' },
        ]}
      />

      {/* Stream Toolbar Bar */}
      <Card padding="p-3" innerClassName="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {streams.map((stream) => {
            const isSelected = selectedStreamId === stream.id;
            return (
              <button
                key={stream.id}
                type="button"
                onClick={() => setSelectedStreamId(stream.id)}
                className={`shrink-0 h-8 px-3 rounded-lg text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${transitionUI} ${
                  isSelected
                    ? 'bg-primary text-white'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {stream.label}
              </button>
            );
          })}
        </div>

        <div
          className={`inline-flex items-center gap-1 rounded-lg border p-1 ${
            isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-50'
          }`}
        >
          {timeframes.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setActiveTimeframe(tf)}
              className={`h-7 px-2.5 rounded-md text-xs font-mono font-medium cursor-pointer ${transitionUI} ${
                activeTimeframe === tf
                  ? isDark
                    ? 'bg-zinc-800 text-zinc-100 border border-zinc-700'
                    : 'bg-white text-zinc-900 border border-zinc-200/80 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </Card>

      {/* Left Spec Rail (4) + Right Telemetry Workbench (8) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Inspector Rail */}
        <div className="xl:col-span-4 min-w-0 space-y-6">
          {/* Active Stream Telemetry Card */}
          <Card variant="elevated" padding="p-0" topAccent="bg-primary">
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-9 w-9 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
                    <Activity size={16} strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {activeStream.label}
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {activeStream.description}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2 pt-1">
                <div>
                  <span className="text-3xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                    {activeStream.headline}
                  </span>
                  <span className="ms-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {activeStream.unit}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-mono font-medium tabular-nums ${
                    isPositiveChange
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {isPositiveChange ? <ArrowUpRight size={13} strokeWidth={1.75} /> : <ArrowDownRight size={13} strokeWidth={1.75} />}
                  {activeStream.change}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 divide-x divide-y divide-zinc-200/80 dark:divide-zinc-800">
              <div className="p-3.5">
                <span className="text-xs text-zinc-500 dark:text-zinc-400 block">Peak throughput</span>
                <span className="mt-1 text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100 block">
                  {activeStream.peak}
                </span>
              </div>
              <div className="p-3.5">
                <span className="text-xs text-zinc-500 dark:text-zinc-400 block">Median latency</span>
                <span className="mt-1 text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100 block">
                  {activeStream.latency}
                </span>
              </div>
              <div className="p-3.5">
                <span className="text-xs text-zinc-500 dark:text-zinc-400 block">Error rate</span>
                <span className="mt-1 text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100 block">
                  {activeStream.errorRate}
                </span>
              </div>
              <div className="p-3.5">
                <span className="text-xs text-zinc-500 dark:text-zinc-400 block">Active orgs</span>
                <span className="mt-1 text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100 block">
                  {activeStream.uniqueOrgs}
                </span>
              </div>
            </div>
          </Card>

          {/* Funnel Conversion Steps */}
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Filter size={15} strokeWidth={1.5} className="text-zinc-500 dark:text-zinc-400 shrink-0" />
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Conversion funnel
                </h2>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                30d window
              </span>
            </div>

            <div className="space-y-2.5">
              {funnelSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative overflow-hidden rounded-lg border border-zinc-200/85 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/55 px-3 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 start-0 bg-primary/10 dark:bg-primary/15"
                    style={{ width: `${stage.pct}%` }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {stage.step}
                    </span>
                    <div className="flex items-center gap-2.5 shrink-0 font-mono tabular-nums">
                      <span className="text-zinc-500 dark:text-zinc-400">
                        {stage.users.toLocaleString('en-US')}
                      </span>
                      <span className="font-medium text-primary">{stage.rate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Create Telemetry Alert / Report Rule */}
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center gap-2">
              <BellPlus size={15} strokeWidth={1.5} className="text-zinc-500 dark:text-zinc-400 shrink-0" />
              <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Schedule metric alert
              </h2>
            </div>

            <div
              className={`grid grid-cols-2 gap-1 rounded-lg p-1 border ${
                isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <button
                type="button"
                onClick={() => setAlertMode('threshold')}
                className={`h-8 rounded-md text-xs font-medium cursor-pointer ${transitionUI} ${
                  alertMode === 'threshold'
                    ? 'bg-primary text-white'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                Threshold
              </button>
              <button
                type="button"
                onClick={() => setAlertMode('anomaly')}
                className={`h-8 rounded-md text-xs font-medium cursor-pointer ${transitionUI} ${
                  alertMode === 'anomaly'
                    ? 'bg-primary text-white'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                Anomaly
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="rule-name"
                  className="block text-xs font-medium text-zinc-600 dark:text-zinc-300"
                >
                  Alert rule name
                </label>
                <div
                  className={`flex items-center h-10 px-3 rounded-lg border focus-within:border-primary/60 ${transitionUI} ${
                    isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50/75 focus-within:bg-white'
                  }`}
                >
                  <input
                    id="rule-name"
                    type="text"
                    placeholder={`${activeStream.label} spike alert`}
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rule-threshold"
                  className="block text-xs font-medium text-zinc-600 dark:text-zinc-300"
                >
                  Trigger threshold ({activeStream.unit})
                </label>
                <div
                  className={`flex items-center justify-between gap-2 h-10 px-3 rounded-lg border focus-within:border-primary/60 ${transitionUI} ${
                    isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50/75 focus-within:bg-white'
                  }`}
                >
                  <input
                    id="rule-threshold"
                    type="text"
                    value={alertThreshold}
                    onChange={(e) => setAlertThreshold(e.target.value)}
                    className="w-full bg-transparent font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100 outline-none"
                  />
                  <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    limit
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {cadenceOptions.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setAlertCadence(opt)}
                    className={`h-8 rounded-lg border text-xs font-medium cursor-pointer ${transitionUI} ${
                      alertCadence === opt
                        ? 'border-primary bg-primary text-white'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 text-zinc-600 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <Buttons type="submit" fullWidth size="md" variant="solid" color="primary">
                Save alert rule
              </Buttons>
            </form>
          </Card>
        </div>

        {/* Right Primary Workbench */}
        <div className="xl:col-span-8 min-w-0 space-y-6">
          {/* Segmented Metric Ledger Card */}
          <Card padding="p-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800">
              {activeStream.kpis.map((kpi, idx) => (
                <div key={kpi.label} className="p-4 flex flex-col justify-between gap-2.5 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                      {kpi.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-0.5 text-xs font-mono font-medium tabular-nums shrink-0 ${
                        kpi.up
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {kpi.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                      {kpi.delta}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                      {kpi.value}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {idx === 0 ? activeStream.label : activeTimeframe}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Telemetry Trend Chart */}
          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Throughput trend
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Rolling {activeTimeframe} telemetry intervals for {activeStream.label}
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                Unit: {activeStream.unit}
              </span>
            </div>

            <div dir="ltr" className="h-72 w-full min-w-0 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
                <AreaChart data={chartData} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
                  <defs>
                    <linearGradient id="analyticsChartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary-color)" stopOpacity={0.22} />
                      <stop offset="100%" stopColor="var(--primary-color)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke={isDark ? 'rgba(244, 244, 245, 0.08)' : 'rgba(24, 24, 27, 0.08)'}
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="time"
                    stroke={isDark ? '#a1a1aa' : '#71717a'}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={24}
                  />
                  <YAxis
                    orientation="right"
                    stroke={isDark ? '#a1a1aa' : '#71717a'}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={58}
                    tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                  />
                  <Tooltip
                    cursor={{
                      stroke: isDark ? 'rgba(244, 244, 245, 0.2)' : 'rgba(24, 24, 27, 0.2)',
                      strokeWidth: 1,
                    }}
                    content={<ChartTooltip unit={activeStream.unit} isDark={isDark} />}
                  />
                  <Area
                    type="monotone"
                    dataKey="events"
                    stroke="var(--primary-color)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#analyticsChartFill)"
                    activeDot={{ r: 4, strokeWidth: 0, fill: 'var(--primary-color)' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Device Breakdown & Top Routes Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card padding="p-5" className="h-full" innerClassName="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <BarChart3 size={16} strokeWidth={1.5} className="text-zinc-500 dark:text-zinc-400 shrink-0" />
                  <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    Client platform split
                  </h2>
                </div>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                  18.8K total
                </span>
              </div>

              <div dir="ltr" className="h-56 w-full min-w-0 overflow-hidden">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
                  <BarChart data={deviceBreakdown} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid
                      vertical={false}
                      stroke={isDark ? 'rgba(244, 244, 245, 0.08)' : 'rgba(24, 24, 27, 0.08)'}
                      strokeDasharray="3 3"
                    />
                    <XAxis
                      dataKey="name"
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
                      width={42}
                      tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                    />
                    <Tooltip content={<ChartTooltip unit="sessions" isDark={isDark} />} />
                    <Bar dataKey="sessions" fill="var(--primary-color)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card padding="p-5" className="h-full" innerClassName="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Globe size={16} strokeWidth={1.5} className="text-zinc-500 dark:text-zinc-400 shrink-0" />
                  <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    Top active routes
                  </h2>
                </div>
                <Layers size={15} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
              </div>

              <div className="space-y-2.5">
                {topRoutes.map((item) => (
                  <InnerCard
                    key={item.route}
                    variant="default"
                    padding="p-3"
                    interactive={false}
                    className="flex-col items-stretch gap-2"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {item.route}
                      </span>
                      <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums">
                        <span className="text-zinc-500 dark:text-zinc-400">{item.load}</span>
                        <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.views}</span>
                      </div>
                    </div>
                    <Progressbar
                      variant="solid"
                      color={item.color}
                      size="sm"
                      value={item.share}
                      max={100}
                      rounded="pill"
                    />
                  </InnerCard>
                ))}
              </div>
            </Card>
          </div>

          {/* Cohort & Campaign Attribution Table */}
          <Card padding="p-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Campaign & cohort attribution
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Conversion efficiency and MRR contribution by acquisition cohort
                </p>
              </div>

              <SearchInput
                value={cohortSearch}
                onChange={(val) => {
                  setCohortSearch(val);
                  setCohortPage(1);
                }}
                placeholder="Filter cohorts"
                ariaLabel="Filter cohorts"
                className="w-full sm:w-60"
              />
            </div>

            <div className="overflow-x-auto">
              <Table
                columns={columns}
                data={paginatedCohorts}
                theme={theme}
                rowClassName="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40 transition-colors duration-150"
                emptyMessage="No cohorts match your search"
                cellPadding="py-3 px-4"
              />
            </div>

            {filteredCohorts.length > cohortsPerPage && (
              <div className="flex justify-center py-4 border-t border-zinc-200/80 dark:border-zinc-800">
                <Pagination
                  total={filteredCohorts.length}
                  page={safePage}
                  pageSize={cohortsPerPage}
                  onChange={(p) => setCohortPage(p)}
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

export default Analytics;
