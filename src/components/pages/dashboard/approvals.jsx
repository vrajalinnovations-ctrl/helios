import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Check,
  Clock,
  Download,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Badges from '../../ui/badges';
import Buttons from '../../ui/buttons';
import Card from '../../ui/card';
import InnerCard from '../../ui/innercard';
import PageHeader from '../../ui/pageheader';
import Pagination from '../../ui/pagination';
import tableData from '../../mokdata/tableData.json';

const { approvalQueue: initialQueue, approvalAlerts = [] } = tableData;

const TransactionManagement = () => {
  const [queue, setQueue] = useState(initialQueue);
  const [txPage, setTxPage] = useState(1);
  const txPerPage = 4;
  const totalTxPages = Math.max(1, Math.ceil(queue.length / txPerPage));
  const safeTxPage = Math.min(txPage, totalTxPages);
  const paginatedTx = queue.slice((safeTxPage - 1) * txPerPage, safeTxPage * txPerPage);

  const handleAction = (id, type) => {
    const item = queue.find((q) => q.id === id);
    setQueue((prev) => prev.filter((q) => q.id !== id));
    if (type === 'approve') {
      toast.success(`Request ${id} (${item?.amount || ''}) approved`);
    } else {
      toast.error(`Request ${id} rejected`);
    }
  };

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Approval queue & controls"
        subtitle="Review partner payout batches, enterprise refund requests, and high-value settlement alerts"
        trail={[
          { label: 'Operations', href: '/approvals' },
          { label: 'Approval Queue' },
        ]}
      />

      {/* Top Horizontal Compliance & Threshold Alerts Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {approvalAlerts.map((alert) => {
          const isHigh = alert.severity === 'High';
          return (
            <Card
              key={alert.id}
              padding="p-4"
              topAccent={isHigh ? 'bg-rose-500' : 'bg-amber-500'}
              innerClassName="space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-medium flex items-center gap-1.5 ${
                    isHigh
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  <AlertTriangle size={13} strokeWidth={1.5} /> {alert.title}
                </span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {alert.time}
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {alert.subject}
                </span>{' '}
                (<span className="font-mono font-medium">{alert.amount}</span>) —{' '}
                {alert.detail}
              </p>
            </Card>
          );
        })}
      </div>

      {/* 2-Column Approval Cards Grid */}
      <Card padding="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 shrink-0">
              <ArrowLeftRight size={15} strokeWidth={1.5} />
            </div>
            <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
              Pending payout & refund queue
            </h2>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {queue.length} pending
            </span>
            <Buttons
              color="primary"
              variant="solid"
              size="sm"
              leftIcon={<Download size={13} strokeWidth={1.5} />}
              onClick={() => toast.success('Exporting approval queue logs to CSV')}
            >
              Export CSV
            </Buttons>
          </div>
        </div>

        <div className="p-5">
          {paginatedTx.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {paginatedTx.map((tx) => (
                <InnerCard
                  key={tx.id}
                  variant="bordered"
                  padding="p-0"
                  interactive={false}
                  className="flex-col items-stretch justify-between gap-0"
                >
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 flex items-center justify-center font-medium text-xs shrink-0">
                        {tx.user.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                            {tx.user}
                          </span>
                          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            {tx.id}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate font-mono">
                          {tx.address}
                        </p>
                      </div>
                    </div>

                    <Badges
                      color={
                        tx.riskScore === 'Low'
                          ? 'success'
                          : tx.riskScore === 'Medium'
                            ? 'warning'
                            : 'danger'
                      }
                      variant="soft"
                      size="sm"
                      rounded="md"
                      className="shrink-0"
                    >
                      {tx.riskScore} risk
                    </Badges>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60">
                    <div>
                      <p className="text-base font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                        {tx.amount}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono flex items-center gap-1 mt-0.5">
                        <Clock size={11} /> {tx.time}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Buttons
                        size="sm"
                        variant="outline"
                        color="danger"
                        leftIcon={<X size={13} strokeWidth={1.5} />}
                        onClick={() => handleAction(tx.id, 'reject')}
                      >
                        Reject
                      </Buttons>
                      <Buttons
                        size="sm"
                        variant="solid"
                        color="success"
                        leftIcon={<Check size={13} strokeWidth={1.5} />}
                        onClick={() => handleAction(tx.id, 'approve')}
                      >
                        Approve
                      </Buttons>
                    </div>
                  </div>
                </InnerCard>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                All pending requests have been processed.
              </p>
            </div>
          )}
        </div>

        {queue.length > txPerPage && (
          <div className="flex justify-center py-4 border-t border-zinc-200/80 dark:border-zinc-800">
            <Pagination
              total={queue.length}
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
  );
};

export default TransactionManagement;
