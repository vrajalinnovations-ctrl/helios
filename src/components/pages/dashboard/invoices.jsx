import React, { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  Loader2,
  Receipt,
  Users,
  XCircle,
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
import Table from '../../ui/table';
import transactionData from '../../mokdata/invoicesData.json';

const { txSummaryCards, transactions, paymentMethods, reconciliationStats } = transactionData;

const SUMMARY_ICONS = {
  ArrowDownLeft,
  ArrowUpRight,
  Users,
  Receipt,
};

const CATEGORY_COLORS = {
  Subscription: 'primary',
  Usage: 'info',
  Payout: 'warning',
  Refund: 'danger',
};

const Transaction = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [txPage, setTxPage] = useState(1);
  const txPerPage = 6;

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`Copied reference ID ${text}`);
    } catch {
      toast.success(`Reference ID: ${text}`);
    }
  };

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchesSearch =
        !q ||
        tx.txid.toLowerCase().includes(q) ||
        tx.workspace.toLowerCase().includes(q) ||
        tx.plan.toLowerCase().includes(q) ||
        tx.method.toLowerCase().includes(q);
      const matchesCategory = filterCategory === 'All' || tx.category === filterCategory;
      const matchesStatus = filterStatus === 'All' || tx.status === filterStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, filterCategory, filterStatus]);

  const totalTxPages = Math.max(1, Math.ceil(filteredTransactions.length / txPerPage));
  const safeTxPage = Math.min(txPage, totalTxPages);
  const paginatedTx = filteredTransactions.slice(
    (safeTxPage - 1) * txPerPage,
    safeTxPage * txPerPage
  );

  const transactionColumns = [
    {
      key: 'txid',
      title: 'Invoice / Ref ID',
      className: 'min-w-36',
      render: (value) => (
        <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-medium text-primary">
          <span className="truncate">{value}</span>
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
      key: 'workspace',
      title: 'Workspace & plan',
      render: (value, row) => (
        <div className="min-w-0">
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{value}</div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{row.plan}</div>
        </div>
      ),
    },
    {
      key: 'category',
      title: 'Category',
      render: (value) => (
        <Badges
          color={CATEGORY_COLORS[value] || 'secondary'}
          variant="soft"
          size="sm"
          rounded="md"
        >
          {value}
        </Badges>
      ),
    },
    {
      key: 'method',
      title: 'Method',
      className: 'hidden md:table-cell',
      render: (value) => (
        <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300">{value}</span>
      ),
    },
    {
      key: 'amount',
      title: 'Amount',
      align: 'right',
      render: (value) => {
        const isOutflow = String(value).startsWith('-');
        return (
          <span
            className={`font-mono text-sm font-medium tabular-nums ${
              isOutflow
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-zinc-900 dark:text-zinc-100'
            }`}
          >
            {value}
          </span>
        );
      },
    },
    {
      key: 'date',
      title: 'Date & time',
      className: 'hidden lg:table-cell',
      render: (value) => (
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{value}</span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      align: 'right',
      render: (value) => {
        const isPaid = value === 'Paid';
        const isProc = value === 'Processing';
        return (
          <Badges
            color={isPaid ? 'success' : isProc ? 'warning' : 'danger'}
            variant="soft"
            size="sm"
            rounded="md"
            leftIcon={
              isPaid ? (
                <CheckCircle2 size={12} strokeWidth={1.5} />
              ) : isProc ? (
                <Loader2 size={12} strokeWidth={1.5} className="animate-spin" />
              ) : (
                <XCircle size={12} strokeWidth={1.5} />
              )
            }
          >
            {value}
          </Badges>
        );
      },
    },
  ];

  const cashflowPair = txSummaryCards.slice(0, 2);
  const opsPair = txSummaryCards.slice(2);

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Invoices & billing logs"
        subtitle="Audit subscription invoices, usage overages, partner payouts, and ledger reconciliation"
        trail={[
          { label: 'Dashboards', href: '/' },
          { label: 'Invoices & Logs' },
        ]}
      />

      {/* Left Primary Ledger (8) + Right Settlement Summary & Channels Rail (4) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left: Compact Cashflow Metrics Trio + Integrated Ledger Card */}
        <div className="xl:col-span-8 min-w-0 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[...cashflowPair, opsPair[0]].map((card) => {
              const Icon = SUMMARY_ICONS[card.iconKey] || Receipt;
              return (
                <Card key={card.id} padding="p-0" className="flex flex-col justify-between">
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                        {card.label}
                      </span>
                      <Icon size={15} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                    </div>
                    <p className="text-2xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                      {card.value}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 px-4 py-2 text-xs">
                    <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                      {card.change}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400 truncate">{card.stats}</span>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Unified Ledger Search, Filters & Table */}
          <Card padding="p-0">
            <div className="p-4 border-b border-zinc-200/80 dark:border-zinc-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SearchInput
                  value={search}
                  onChange={(val) => {
                    setSearch(val);
                    setTxPage(1);
                  }}
                  placeholder="Search by invoice ID, workspace, plan, or method"
                  className="w-full sm:flex-1 sm:min-w-56"
                />

                <div className="flex items-center gap-2">
                  <select
                    value={filterStatus}
                    onChange={(e) => {
                      setFilterStatus(e.target.value);
                      setTxPage(1);
                    }}
                    aria-label="Filter by status"
                    className={`h-9 rounded-lg border px-2.5 text-xs outline-none cursor-pointer ${
                      isDark
                        ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                        : 'border-zinc-200 bg-white text-zinc-900'
                    }`}
                  >
                    <option value="All">All status</option>
                    <option value="Paid">Paid</option>
                    <option value="Processing">Processing</option>
                    <option value="Failed">Failed</option>
                  </select>

                  <Buttons
                    color="primary"
                    variant="solid"
                    size="sm"
                    leftIcon={<Download size={13} strokeWidth={1.5} />}
                    onClick={() => toast.success(`Exported ${filteredTransactions.length} billing records to CSV`)}
                  >
                    Export CSV
                  </Buttons>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {['All', 'Subscription', 'Usage', 'Payout', 'Refund'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilterCategory(cat);
                      setTxPage(1);
                    }}
                    className={`h-7 px-2.5 rounded-md text-xs font-medium cursor-pointer transition-colors duration-150 ${
                      filterCategory === cat
                        ? 'bg-primary text-white'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table
                columns={transactionColumns}
                data={paginatedTx}
                theme={theme}
                rowKey="txid"
                cellPadding="py-3.5 px-4"
                emptyMessage="No billing records match your search criteria."
                rowClassName="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                onRowClick={(row) => toast.success(`Opened ${row.txid} (${row.workspace})`)}
              />
            </div>

            {filteredTransactions.length > txPerPage && (
              <div className="flex justify-center py-4 border-t border-zinc-200/80 dark:border-zinc-800">
                <Pagination
                  total={filteredTransactions.length}
                  page={safeTxPage}
                  pageSize={txPerPage}
                  onChange={(p) => setTxPage(p)}
                  color="primary"
                  size="sm"
                  variant="outline"
                />
              </div>
            )}
          </Card>
        </div>

        {/* Right Rail: Net Settlement Feature Card + Channel Breakdown + Reconciliation */}
        <div className="xl:col-span-4 min-w-0 space-y-6">
          <Card variant="elevated" padding="p-0" topAccent="bg-primary">
            <div className="p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Net settlement flow
                </span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  30d window
                </span>
              </div>
              <p className="text-3xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                +$106,270
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Collected gross inflow minus partner disbursements
              </p>
            </div>

            {opsPair[1] && (
              <div className="flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/60 px-5 py-3 text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">{opsPair[1].label}</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                  {opsPair[1].value} · {opsPair[1].change}
                </span>
              </div>
            )}
          </Card>

          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Settlement channels
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  30-day collected volume by rail
                </p>
              </div>
              <span className="text-xs font-mono font-medium text-primary">$148,920</span>
            </div>

            <div className="space-y-2.5">
              {paymentMethods.map((pm) => (
                <InnerCard
                  key={pm.label}
                  variant="default"
                  padding="p-3"
                  interactive={false}
                  className="flex-col items-stretch gap-2"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {pm.label}
                    </span>
                    <div className="flex items-center gap-2 shrink-0 font-mono tabular-nums">
                      <span className="text-zinc-500 dark:text-zinc-400">{pm.share}%</span>
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {pm.amount}
                      </span>
                    </div>
                  </div>
                  <Progressbar
                    variant="solid"
                    color={pm.color}
                    size="sm"
                    value={pm.share}
                    max={60}
                    rounded="pill"
                  />
                </InnerCard>
              ))}
            </div>
          </Card>

          <Card padding="p-5" innerClassName="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
                <FileSpreadsheet size={16} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                  Reconciliation & tax
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Automated VAT and ledger status
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {reconciliationStats.map((stat) => (
                <InnerCard
                  key={stat.label}
                  variant="default"
                  padding="p-3"
                  interactive={false}
                  className="justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {stat.label}
                    </p>
                    <p className="text-sm font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100 mt-0.5">
                      {stat.value}
                    </p>
                  </div>
                  <Badges variant="soft" color="success" size="sm" rounded="md">
                    {stat.badge}
                  </Badges>
                </InnerCard>
              ))}
            </div>

            <Buttons
              fullWidth
              variant="outline"
              color="primary"
              size="sm"
              leftIcon={<Download size={14} strokeWidth={1.5} />}
              onClick={() => toast.success('Monthly reconciliation & tax archive prepared')}
            >
              Download monthly archive
            </Buttons>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Transaction;
