import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Home, PauseCircle, Search } from 'lucide-react';
import { useTheme } from '../context/themecontext';
import overviewData from '../mokdata/overviewData.json';
import Badges from '../ui/badges';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';
import Pagination from '../ui/pagination';
import Table from '../ui/table';

const { topWorkspaces, recentInvoices } = overviewData;

const EXTRA_WORKSPACES = [
  { id: 'WS-106', name: 'Lumen Studio', tier: 'Starter', seats: 28, spend: '$540', usage: '74%', region: 'Europe (EMEA)', status: 'Healthy' },
  { id: 'WS-107', name: 'Helios Ops', tier: 'Enterprise', seats: 132, spend: '$4,200', usage: '91%', region: 'North America', status: 'Healthy' },
  { id: 'WS-108', name: 'Apex Systems', tier: 'Growth', seats: 44, spend: '$1,120', usage: '58%', region: 'Asia-Pacific', status: 'Paused' },
];

const ALL_WORKSPACES = [
  ...topWorkspaces.map((w, idx) => ({
    ...w,
    region: ['North America', 'Europe (EMEA)', 'North America', 'Asia-Pacific', 'Latin America'][idx % 5],
  })),
  ...EXTRA_WORKSPACES,
].map((w) => ({
  ...w,
  spendValue: Number(String(w.spend).replace(/[^0-9.]/g, '')),
  usageValue: Number(String(w.usage).replace(/[^0-9.]/g, '')),
}));

const STATUS_FILTERS = ['all', 'healthy', 'review', 'paused'];

const TableUi = () => {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [striped, setStriped] = useState(false);
  const [dense, setDense] = useState(false);
  const [sortKey, setSortKey] = useState('spendValue');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedId, setSelectedId] = useState('WS-101');
  const perPage = 5;

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ALL_WORKSPACES.filter((item) => {
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tier.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q);
      const matchFilter = filterStatus === 'all' || item.status.toLowerCase() === filterStatus;
      return matchSearch && matchFilter;
    });

    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortOrder === 'asc' ? av - bv : bv - av;
      }
      return sortOrder === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [search, filterStatus, sortKey, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paginatedWorkspaces = filtered.slice((safePage - 1) * perPage, safePage * perPage);
  const selectedWorkspace = ALL_WORKSPACES.find((w) => w.id === selectedId) || ALL_WORKSPACES[0];

  const healthyCount = ALL_WORKSPACES.filter((w) => w.status === 'Healthy').length;
  const paidCount = recentInvoices.filter((inv) => inv.status === 'Paid').length;

  const workspaceColumns = [
    {
      key: 'name',
      title: 'Workspace',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-medium shrink-0 bg-zinc-100 dark:bg-white/10 text-zinc-700 dark:text-zinc-200">
            {value.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="font-medium text-sm text-zinc-900 dark:text-zinc-100">{value}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{row.id} · {row.region}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'tier',
      title: 'Plan tier',
      sortable: true,
      render: (value) => (
        <Badges
          color={value === 'Enterprise' ? 'purple' : value === 'Growth' ? 'primary' : 'secondary'}
          variant="soft"
          size="xs"
          rounded="pill"
        >
          {value}
        </Badges>
      ),
    },
    {
      key: 'seats',
      title: 'Seats',
      align: 'right',
      sortable: true,
      render: (value) => <span className="font-mono tabular-nums">{value}</span>,
    },
    {
      key: 'spendValue',
      title: 'Monthly MRR',
      align: 'right',
      sortable: true,
      render: (_, row) => <span className="font-mono font-medium tabular-nums">{row.spend}</span>,
    },
    {
      key: 'usageValue',
      title: 'Seat usage',
      align: 'right',
      sortable: true,
      render: (_, row) => <span className="font-mono tabular-nums">{row.usage}</span>,
    },
    {
      key: 'status',
      title: 'Status',
      align: 'center',
      render: (value) => {
        const cfg =
          value === 'Healthy'
            ? { color: 'success', icon: <CheckCircle2 size={11} strokeWidth={1.5} /> }
            : value === 'Review'
              ? { color: 'warning', icon: <Clock size={11} strokeWidth={1.5} /> }
              : { color: 'danger', icon: <PauseCircle size={11} strokeWidth={1.5} /> };
        return (
          <Badges color={cfg.color} variant="soft" size="sm" rounded="pill" leftIcon={cfg.icon}>
            {value}
          </Badges>
        );
      },
    },
  ];

  const invoiceColumns = [
    { key: 'id', title: 'Invoice', render: (value) => <span className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">{value}</span> },
    { key: 'customer', title: 'Customer', render: (value) => <span className="font-medium text-zinc-900 dark:text-zinc-100">{value}</span> },
    { key: 'plan', title: 'Subscription plan', render: (value) => <span className="text-xs text-zinc-600 dark:text-zinc-300">{value}</span> },
    { key: 'date', title: 'Issued', render: (value) => <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{value}</span> },
    { key: 'amount', title: 'Amount', align: 'right', render: (value) => <span className="font-mono font-medium tabular-nums">{value}</span> },
    {
      key: 'status',
      title: 'Status',
      align: 'right',
      render: (value) => (
        <Badges color={value === 'Paid' ? 'success' : 'warning'} variant="soft" size="sm" rounded="pill">
          {value}
        </Badges>
      ),
    },
  ];

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Tables
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Workspace accounts, billing ledgers, sortable headers, and compact density toggles
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Tables' },
          ]}
        />
      </div>

      {/* KPI Strip + Active Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InnerCard variant="glass" padding="p-4" className="flex items-center justify-between">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">Tracked workspaces</span>
          <span className="text-lg font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">{ALL_WORKSPACES.length}</span>
        </InnerCard>
        <InnerCard variant="glass" padding="p-4" className="flex items-center justify-between">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">Healthy accounts</span>
          <span className="text-lg font-mono font-medium tabular-nums text-emerald-600 dark:text-emerald-400">{healthyCount}</span>
        </InnerCard>
        <InnerCard variant="glass" padding="p-4" className="flex items-center justify-between">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">Paid invoices</span>
          <span className="text-lg font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">{paidCount} / {recentInvoices.length}</span>
        </InnerCard>
        <InnerCard variant="ambient" padding="p-4" className="flex items-center justify-between">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">Selected org</span>
          <span className="text-sm font-mono font-medium text-primary truncate max-w-44">
            {selectedWorkspace.name} · {selectedWorkspace.spend}
          </span>
        </InnerCard>
      </div>

      {/* Primary Sortable & Paginated Workspaces Table */}
      <Card padding="p-0" variant="elevated" className="overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-950/10 dark:border-white/10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">Workspace accounts</h2>
            <Badges variant="soft" color="primary" size="xs" rounded="pill">
              {filtered.length} orgs
            </Badges>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDense((p) => !p)}
                className={`px-2.5 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                  dense
                    ? 'bg-primary/15 text-primary border-primary/30'
                    : 'text-zinc-500 border-zinc-950/10 dark:text-zinc-400 dark:border-white/10'
                }`}
              >
                Compact
              </button>
              <button
                type="button"
                onClick={() => setStriped((p) => !p)}
                className={`px-2.5 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                  striped
                    ? 'bg-primary/15 text-primary border-primary/30'
                    : 'text-zinc-500 border-zinc-950/10 dark:text-zinc-400 dark:border-white/10'
                }`}
              >
                Striped
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative w-full sm:w-60">
              <Search
                size={15}
                strokeWidth={1.5}
                className="absolute start-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400 shrink-0"
              />
              <input
                type="text"
                placeholder="Search workspace or region"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full h-9 rounded-full border border-zinc-950/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 ps-9 pe-3 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 outline-none focus:border-zinc-900/30 dark:focus:border-white/25 transition-colors duration-150"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setFilterStatus(s);
                    setPage(1);
                  }}
                  className={`shrink-0 h-8 px-3 rounded-full border text-xs font-medium capitalize cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                    filterStatus === s
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white/20 dark:bg-white/15 dark:text-zinc-100'
                      : 'border-zinc-950/10 bg-transparent text-zinc-600 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Table
          columns={workspaceColumns}
          data={paginatedWorkspaces}
          theme={theme}
          cellPadding={dense ? 'py-2 px-4' : 'py-3 px-5'}
          rowKey="id"
          striped={striped}
          sortKey={sortKey}
          sortOrder={sortOrder}
          onSort={handleSort}
          onRowClick={(row) => setSelectedId(row.id)}
          emptyMessage="No workspaces match your search criteria"
          rowClassName="hover:bg-zinc-950/5 dark:hover:bg-white/5"
        />

        <div className="px-5 py-3.5 border-t border-zinc-950/10 dark:border-white/10">
          <Pagination
            total={filtered.length}
            pageSize={perPage}
            page={safePage}
            onChange={setPage}
            variant="soft"
            color="primary"
            size="sm"
            showInfo
            fullWidth
          />
        </div>
      </Card>

      {/* Secondary Ledger */}
      <Card padding="p-0" variant="subtle" className="overflow-hidden">
        <div className="px-5 py-3.5 border-b border-zinc-950/10 dark:border-white/10 flex items-center justify-between gap-3">
          <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">Recent invoices</h2>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Latest {recentInvoices.length}</span>
        </div>
        <Table
          columns={invoiceColumns}
          data={recentInvoices}
          theme={theme}
          striped={striped}
          rowClassName="hover:bg-zinc-950/5 dark:hover:bg-white/5"
          emptyMessage="No recent invoices found"
          cellPadding={dense ? 'py-2 px-4' : 'py-3 px-5'}
        />
      </Card>
    </div>
  );
};

export default TableUi;
