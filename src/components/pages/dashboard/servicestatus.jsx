import React, { useMemo, useState } from 'react';
import {
  Activity,
  Gauge,
  Globe,
  Pause,
  Play,
  Plus,
  Server,
  Trash2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../../context/themecontext';
import Badges from '../../ui/badges';
import Buttons from '../../ui/buttons';
import Card from '../../ui/card';
import PageHeader from '../../ui/pageheader';
import Pagination from '../../ui/pagination';
import SearchInput from '../../ui/searchinput';
import Table from '../../ui/table';
import tradingStatusData from '../../mokdata/serviceStatusData.json';

const { summaryCards, statusFilters, services: initialServices } = tradingStatusData;

const ICON_MAP = {
  Server,
  Activity,
  Globe,
  Gauge,
};

const TradingStatus = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [page, setPage] = useState(1);
  const perPage = 6;

  const handleToggleStatus = (id) => {
    const target = services.find((srv) => srv.id === id);
    if (!target) return;
    const nextStatus = target.status === 'Active' ? 'Paused' : 'Active';
    setServices((prev) =>
      prev.map((srv) => (srv.id === id ? { ...srv, status: nextStatus } : srv))
    );
    toast.success(`${target.service} is now ${nextStatus}`);
  };

  const handleDelete = (id) => {
    const target = services.find((s) => s.id === id);
    setServices((prev) => prev.filter((s) => s.id !== id));
    toast.success(`Removed service ${target?.service || id}`);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((srv) => {
      const matchSearch =
        !q ||
        srv.service.toLowerCase().includes(q) ||
        srv.region.toLowerCase().includes(q) ||
        srv.tier.toLowerCase().includes(q);
      const matchFilter =
        filterStatus === 'all' || srv.status.toLowerCase() === filterStatus.toLowerCase();
      return matchSearch && matchFilter;
    });
  }, [services, search, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paginatedServices = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const featuredNodes = services.slice(0, 3);

  const columns = [
    {
      key: 'service',
      title: 'Service endpoint',
      className: 'min-w-44',
      render: (value, row) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
            <Server size={14} strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100 block truncate">
              {value}
            </span>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {row.region} · {row.tier}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'latency',
      title: 'P95 latency',
      align: 'right',
      render: (value) => (
        <span className="font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
          {value}
        </span>
      ),
    },
    {
      key: 'delta',
      title: 'Latency trend',
      align: 'right',
      render: (value) => {
        const isImproved = String(value).startsWith('-');
        return (
          <span
            className={`inline-flex items-center justify-end gap-1 font-mono text-xs font-medium ${
              isImproved
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {isImproved ? <TrendingDown size={12} strokeWidth={1.5} /> : <TrendingUp size={12} strokeWidth={1.5} />}
            {value}
          </span>
        );
      },
    },
    {
      key: 'uptime',
      title: 'Uptime SLA',
      align: 'right',
      className: 'hidden md:table-cell',
      render: (value) => (
        <span className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {value}
        </span>
      ),
    },
    {
      key: 'requests24h',
      title: '24h requests',
      align: 'right',
      className: 'hidden lg:table-cell',
      render: (value) => (
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{value}</span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      align: 'center',
      render: (value) => (
        <Badges
          color={value === 'Active' ? 'success' : value === 'Paused' ? 'warning' : 'danger'}
          variant="soft"
          size="sm"
          rounded="md"
        >
          {value}
        </Badges>
      ),
    },
    {
      key: 'actions',
      title: 'Actions',
      align: 'right',
      render: (_, row) => {
        const isActive = row.status === 'Active';
        return (
          <div className="flex items-center justify-end gap-1.5">
            <Buttons
              size="sm"
              variant="outline"
              color={isActive ? 'warning' : 'success'}
              iconOnly
              aria-label={isActive ? `Pause ${row.service}` : `Resume ${row.service}`}
              onClick={(e) => {
                e.stopPropagation();
                handleToggleStatus(row.id);
              }}
            >
              {isActive ? <Pause size={13} strokeWidth={1.5} /> : <Play size={13} strokeWidth={1.5} />}
            </Buttons>
            <Buttons
              size="sm"
              variant="ghost"
              color="danger"
              iconOnly
              aria-label={`Remove ${row.service}`}
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(row.id);
              }}
            >
              <Trash2 size={13} strokeWidth={1.5} />
            </Buttons>
          </div>
        );
      },
    },
  ];

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Service status & endpoints"
        subtitle="Monitor regional microservice uptime, P95 latency, and traffic routing controls"
        trail={[
          { label: 'Operations', href: '/service-status' },
          { label: 'Service Status' },
        ]}
      />

      {/* 4 Compact Stepped Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => {
          const Icon = ICON_MAP[card.iconName] || Server;
          return (
            <Card
              key={card.id}
              variant={idx === 1 ? 'elevated' : 'default'}
              topAccent={idx === 1 ? 'bg-primary' : ''}
              padding="p-0"
              className="flex flex-col justify-between"
            >
              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                    {card.title}
                  </span>
                  <Icon size={15} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                    {card.value}
                  </span>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    {card.change}
                  </span>
                </div>
              </div>
              <div className="border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 px-4 py-2 flex items-center justify-between gap-2 text-xs">
                <span className="text-zinc-500 dark:text-zinc-400 truncate">{card.context}</span>
                <span className="font-mono text-zinc-600 dark:text-zinc-300 shrink-0">
                  {card.badge}
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Featured Core Node Monitor Cards (3-column interactive cluster spotlight) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {featuredNodes.map((node) => {
          const isActive = node.status === 'Active';
          return (
            <Card key={node.id} padding="p-4" innerClassName="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        isActive ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                    />
                    <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {node.service}
                    </h3>
                  </div>
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {node.region} · {node.tier}
                  </p>
                </div>

                <Buttons
                  size="xs"
                  variant="outline"
                  color={isActive ? 'warning' : 'success'}
                  onClick={() => handleToggleStatus(node.id)}
                >
                  {isActive ? 'Pause' : 'Resume'}
                </Buttons>
              </div>

              <div className="grid grid-cols-3 divide-x divide-zinc-200/80 dark:divide-zinc-800 border-t border-zinc-200/80 dark:border-zinc-800 pt-3 text-xs">
                <div className="pe-2">
                  <span className="text-zinc-500 dark:text-zinc-400 block">P95</span>
                  <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                    {node.latency}
                  </span>
                </div>
                <div className="px-2">
                  <span className="text-zinc-500 dark:text-zinc-400 block">Uptime</span>
                  <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                    {node.uptime}
                  </span>
                </div>
                <div className="ps-2">
                  <span className="text-zinc-500 dark:text-zinc-400 block">24h</span>
                  <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                    {node.requests24h}
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Unified Endpoints Directory Card */}
      <Card padding="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800">
          <SearchInput
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            placeholder="Search service name, region, or tier"
            className="w-full sm:flex-1 sm:max-w-sm"
          />

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 flex-wrap">
              {statusFilters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setFilterStatus(s);
                    setPage(1);
                  }}
                  className={`h-7 px-2.5 rounded-md text-xs font-medium capitalize cursor-pointer transition-colors duration-150 ${
                    filterStatus === s
                      ? 'bg-primary text-white'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <Buttons
              color="primary"
              variant="solid"
              size="sm"
              leftIcon={<Plus size={14} strokeWidth={1.5} />}
              onClick={() => toast.success('Health probe added to global monitor')}
            >
              Add endpoint
            </Buttons>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table
            columns={columns}
            data={paginatedServices}
            theme={theme}
            cellPadding="py-3.5 px-4"
            rowKey="id"
            emptyMessage="No monitored endpoints match your filter criteria."
            rowClassName="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
          />
        </div>
        {filtered.length > perPage && (
          <div className="flex justify-center py-4 border-t border-zinc-200/80 dark:border-zinc-800">
            <Pagination
              total={filtered.length}
              page={safePage}
              pageSize={perPage}
              onChange={(p) => setPage(p)}
              color="primary"
              size="sm"
              variant="outline"
            />
          </div>
        )}
      </Card>
    </div>
  );
};

export default TradingStatus;
