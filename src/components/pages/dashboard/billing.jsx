import React, { useMemo, useState } from 'react';
import {
  Ban,
  CheckCircle2,
  Copy,
  CreditCard,
  Layers,
  Lock,
  Play,
  Users,
  XCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../../context/themecontext';
import Badges from '../../ui/badges';
import Buttons from '../../ui/buttons';
import Card from '../../ui/card';
import { BarChartCard, PieChartCard } from '../../ui/charts';
import PageHeader from '../../ui/pageheader';
import Pagination from '../../ui/pagination';
import SearchInput from '../../ui/searchinput';
import Table from '../../ui/table';
import walletDataJson from '../../mokdata/billingData.json';

const {
  summaryCards,
  assetDistributionData,
  allocationData,
  walletData: initialAccounts,
} = walletDataJson;

const ICON_MAP = {
  CreditCard,
  Users,
  Lock,
  Layers,
};

const WalletBalances = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [accounts, setAccounts] = useState(initialAccounts);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleToggleStatus = (accountId) => {
    const target = accounts.find((acc) => acc.id === accountId);
    if (!target) return;
    const newStatus = target.status === 'Active' ? 'Frozen' : 'Active';
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === accountId ? { ...acc, status: newStatus } : acc))
    );
    toast.success(`${target.user} billing status set to ${newStatus}`);
  };

  const handleCopy = async (id) => {
    try {
      await navigator.clipboard.writeText(id);
      toast.success(`Copied account ID ${id}`);
    } catch {
      toast.success(`Account ID: ${id}`);
    }
  };

  const filteredAccounts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return accounts.filter((acc) => {
      const matchesSearch =
        !q ||
        acc.user.toLowerCase().includes(q) ||
        acc.email.toLowerCase().includes(q) ||
        acc.plan.toLowerCase().includes(q) ||
        acc.accountId.toLowerCase().includes(q);
      const matchesFilter =
        filterStatus === 'all' || acc.status.toLowerCase() === filterStatus.toLowerCase();
      return matchesSearch && matchesFilter;
    });
  }, [accounts, search, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredAccounts.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedAccounts = filteredAccounts.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const columns = [
    {
      key: 'user',
      title: 'Workspace / Billing contact',
      className: 'min-w-36',
      render: (value, row) => (
        <div className="flex flex-col min-w-0">
          <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100 truncate">
            {value}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{row.email}</span>
        </div>
      ),
    },
    {
      key: 'plan',
      title: 'Plan',
      render: (value) => (
        <Badges color="primary" variant="soft" size="sm" rounded="md">
          {value}
        </Badges>
      ),
    },
    {
      key: 'balance',
      title: 'Credit balance',
      align: 'right',
      render: (value) => (
        <span className="font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
          {value}
        </span>
      ),
    },
    {
      key: 'creditLimit',
      title: 'Spend cap',
      align: 'right',
      className: 'hidden md:table-cell',
      render: (value) => (
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
          {value}
        </span>
      ),
    },
    {
      key: 'accountId',
      title: 'Account ID',
      className: 'hidden lg:table-cell',
      render: (value) => (
        <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span className="truncate max-w-32">{value}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCopy(value);
            }}
            aria-label={`Copy ${value}`}
            className="p-1 text-zinc-400 hover:text-primary transition-colors cursor-pointer shrink-0"
          >
            <Copy size={12} strokeWidth={1.5} />
          </button>
        </div>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      align: 'center',
      render: (value) => {
        const isAct = value === 'Active';
        const isFrozen = value === 'Frozen';
        return (
          <Badges
            color={isAct ? 'success' : isFrozen ? 'warning' : 'danger'}
            variant="soft"
            size="sm"
            rounded="md"
            leftIcon={isAct ? <CheckCircle2 size={12} strokeWidth={1.5} /> : <XCircle size={12} strokeWidth={1.5} />}
          >
            {value}
          </Badges>
        );
      },
    },
    {
      key: 'actions',
      title: 'Action',
      align: 'right',
      render: (_, row) => {
        const isAct = row.status === 'Active';
        return (
          <Buttons
            size="xs"
            variant="soft"
            color={isAct ? 'danger' : 'success'}
            leftIcon={isAct ? <Ban size={12} strokeWidth={1.5} /> : <Play size={12} strokeWidth={1.5} />}
            onClick={(e) => {
              e.stopPropagation();
              handleToggleStatus(row.id);
            }}
          >
            {isAct ? 'Freeze' : 'Activate'}
          </Buttons>
        );
      },
    },
  ];

  const reserve = summaryCards[0];
  const orgs = summaryCards[1];
  const committed = summaryCards[2];
  const credits = summaryCards[3];
  const ReserveIcon = ICON_MAP[reserve.iconKey] || CreditCard;

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Billing & account reserves"
        subtitle="Monitor workspace credit balances, enterprise spend limits, and reserve pools"
        trail={[
          { label: 'Operations', href: '/billing' },
          { label: 'Billing & Accounts' },
        ]}
      />

      {/* Charts-First Asymmetric Workspace (8 Left Chart + Ledger Strip / 4 Right Reserve Pool + Mix) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 min-w-0 flex flex-col gap-6">
          <BarChartCard
            title="Reserve distribution by plan"
            value="$1.46M"
            percentage="+8.4%"
            data={assetDistributionData}
            xKey="name"
            dataKey="balance"
            color="var(--primary-color)"
            formatter={(val) => `$${(val / 1000).toFixed(0)}K`}
          />

          <Card padding="p-0">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800">
              {[orgs, committed, credits].map((card) => {
                const Icon = ICON_MAP[card.iconKey] || Users;
                return (
                  <div key={card.id} className="p-4 flex flex-col justify-between gap-2 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                        <Icon size={14} strokeWidth={1.5} />
                        {card.title}
                      </span>
                      <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
                        {card.change}
                      </span>
                    </div>
                    <p className="text-xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                      {card.value}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {card.context}
                    </p>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="xl:col-span-4 min-w-0 flex flex-col gap-6">
          <Card variant="elevated" padding="p-0" topAccent="bg-primary">
            <div className="p-5 flex items-start justify-between gap-4">
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {reserve.title}
                  </span>
                  <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
                    {reserve.change}
                  </span>
                </div>
                <p className="text-3xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                  {reserve.value}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{reserve.context}</p>
              </div>
              <div className="h-9 w-9 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
                <ReserveIcon size={16} strokeWidth={1.5} />
              </div>
            </div>
            <div className="border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60 px-5 py-2.5 flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400">Escrow status</span>
              <span className="font-mono font-medium text-primary">{reserve.badge}</span>
            </div>
          </Card>

          <PieChartCard
            title="Revenue mix"
            value="4 Tiers"
            percentage="Active"
            data={allocationData}
            formatter={(val) => `${val}%`}
          />
        </div>
      </div>

      {/* Unified Billing Accounts Directory Card */}
      <Card padding="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800">
          <SearchInput
            value={search}
            onChange={(val) => {
              setSearch(val);
              setCurrentPage(1);
            }}
            placeholder="Search workspace, billing email, plan, or ID"
            className="w-full sm:flex-1 sm:max-w-sm"
          />

          <div className="flex items-center gap-1 flex-wrap">
            {['all', 'active', 'frozen', 'suspended'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setFilterStatus(status);
                  setCurrentPage(1);
                }}
                className={`h-7 px-2.5 rounded-md text-xs font-medium capitalize cursor-pointer transition-colors duration-150 ${
                  filterStatus === status
                    ? 'bg-primary text-white'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table
            columns={columns}
            data={paginatedAccounts}
            theme={theme}
            cellPadding="py-3.5 px-4"
            rowKey="id"
            emptyMessage="No billing accounts match your search criteria."
            rowClassName="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
          />
        </div>
        {filteredAccounts.length > itemsPerPage && (
          <div className="flex justify-center py-4 border-t border-zinc-200/80 dark:border-zinc-800">
            <Pagination
              total={filteredAccounts.length}
              page={safePage}
              pageSize={itemsPerPage}
              onChange={(p) => setCurrentPage(p)}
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

export default WalletBalances;
