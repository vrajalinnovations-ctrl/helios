import React, { useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  Clock,
  Download,
  FileCheck2,
  FileText,
  Globe,
  MapPin,
  ShieldCheck,
  UserCheck,
  Users,
  UserX,
  X,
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
import kycData from '../../mokdata/verificationData.json';

const { summaryCards, kycApplications: initialApplications } = kycData;

const SUMMARY_ICONS = {
  Users,
  Clock,
  UserCheck,
  UserX,
};

const STATUS_CFG = {
  Pending: { color: 'warning', icon: Clock },
  Approved: { color: 'success', icon: Check },
  Rejected: { color: 'danger', icon: X },
};

const VerificationStatus = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [kycPage, setKycPage] = useState(1);
  const [selectedId, setSelectedId] = useState(initialApplications[0]?.id || '');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((app) => {
      const matchSearch =
        !q ||
        app.user.toLowerCase().includes(q) ||
        app.organization.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q);
      const matchFilter =
        filterStatus === 'all' || app.status.toLowerCase() === filterStatus.toLowerCase();
      return matchSearch && matchFilter;
    });
  }, [applications, search, filterStatus]);

  const selected = applications.find((a) => a.id === selectedId) || filtered[0] || applications[0];

  const kycPerPage = 5;
  const totalKycPages = Math.max(1, Math.ceil(filtered.length / kycPerPage));
  const safeKycPage = Math.min(kycPage, totalKycPages);
  const paginatedKyc = filtered.slice((safeKycPage - 1) * kycPerPage, safeKycPage * kycPerPage);

  const handleAction = (id, action) => {
    const newStatus = action === 'approve' ? 'Approved' : 'Rejected';
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
    toast.success(`Verification ${id} marked as ${newStatus}`);
  };

  const docIcon = (type) => {
    if (type.includes('Registration')) return <Building2 size={14} strokeWidth={1.5} />;
    if (type.includes('SOC2')) return <ShieldCheck size={14} strokeWidth={1.5} />;
    return <FileCheck2 size={14} strokeWidth={1.5} />;
  };

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="User & organization verification"
        subtitle="Review domain ownership, tax compliance documents, and enterprise onboarding requests"
        trail={[
          { label: 'Operations', href: '/verification' },
          { label: 'User Verification' },
        ]}
      />

      {/* Master-Detail Workbench: Compact Master Queue (5) + Wide Right Pipeline & Dossier (7) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Master Queue Card */}
        <div className="xl:col-span-5 min-w-0">
          <Card padding="p-0" className="h-full flex flex-col justify-between">
            <div className="p-4 border-b border-zinc-200/80 dark:border-zinc-800 space-y-3">
              <SearchInput
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setKycPage(1);
                }}
                placeholder="Search applicant, organization, or ID"
                className="w-full"
              />

              <div className="flex items-center gap-1 flex-wrap">
                {['all', 'pending', 'approved', 'rejected'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setFilterStatus(s);
                      setKycPage(1);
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
            </div>

            <div className="p-4 space-y-2.5 flex-1">
              {paginatedKyc.length > 0 ? (
                paginatedKyc.map((app) => {
                  const st = STATUS_CFG[app.status] || STATUS_CFG.Pending;
                  const StatusIcon = st.icon;
                  const isSelected = selected?.id === app.id;
                  return (
                    <InnerCard
                      key={app.id}
                      variant="default"
                      padding="p-3.5"
                      onClick={() => setSelectedId(app.id)}
                      className={`items-center justify-between gap-3 ${
                        isSelected ? 'border-primary/50 bg-primary/5 dark:bg-primary/10' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="h-9 w-9 rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 flex items-center justify-center text-xs font-semibold shrink-0">
                          {app.organization.charAt(0)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                              {app.organization}
                            </span>
                            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                              {app.id}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                            <span className="truncate">{app.user}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1 shrink-0">
                              <Globe size={11} /> {app.country}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Badges
                        color={st.color}
                        variant="soft"
                        size="sm"
                        rounded="md"
                        leftIcon={<StatusIcon size={11} />}
                        className="shrink-0"
                      >
                        {app.status}
                      </Badges>
                    </InnerCard>
                  );
                })
              ) : (
                <p className="text-sm text-center text-zinc-500 dark:text-zinc-400 py-10">
                  No verification submissions match your filter criteria.
                </p>
              )}
            </div>

            {filtered.length > kycPerPage && (
              <div className="flex justify-center py-3.5 border-t border-zinc-200/80 dark:border-zinc-800">
                <Pagination
                  total={filtered.length}
                  page={safeKycPage}
                  pageSize={kycPerPage}
                  onChange={(p) => setKycPage(p)}
                  color="primary"
                  size="sm"
                  variant="outline"
                />
              </div>
            )}
          </Card>
        </div>

        {/* Right Workspace: Compact 4-Stage Pipeline + 2-Column Verification Dossier */}
        <div className="xl:col-span-7 min-w-0 space-y-6">
          {/* 4-Stage Pipeline Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {summaryCards.map((card, idx) => {
              const Icon = SUMMARY_ICONS[card.iconKey] || Users;
              const isQueueStage = card.id === 'pending';
              return (
                <Card
                  key={card.id}
                  variant={isQueueStage ? 'elevated' : 'default'}
                  topAccent={isQueueStage ? 'bg-primary' : ''}
                  padding="p-4"
                  innerClassName="space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      0{idx + 1} · {card.badge}
                    </span>
                    <Icon size={14} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                      {card.value}
                    </span>
                    <span className="text-xs font-mono text-primary">{card.change}</span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{card.title}</p>
                </Card>
              );
            })}
          </div>

          {/* Wide Verification Dossier */}
          {selected && (
            <Card variant="elevated" padding="p-0" topAccent="bg-primary">
              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-11 w-11 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 flex items-center justify-center text-base font-medium shrink-0">
                    {selected.organization.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {selected.organization}
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {selected.user} · {selected.email}
                    </p>
                  </div>
                </div>
                <Badges
                  color={(STATUS_CFG[selected.status] || STATUS_CFG.Pending).color}
                  variant="soft"
                  size="sm"
                  rounded="md"
                  className="shrink-0"
                >
                  {selected.status}
                </Badges>
              </div>

              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Left Metadata + Risk */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <InnerCard variant="default" padding="p-3" interactive={false} className="flex-col items-start gap-1">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">Request ID</p>
                      <p className="text-xs font-mono font-medium text-zinc-900 dark:text-zinc-100">
                        {selected.id}
                      </p>
                    </InnerCard>
                    <InnerCard variant="default" padding="p-3" interactive={false} className="flex-col items-start gap-1">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">Type</p>
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 truncate w-full">
                        {docIcon(selected.type)} <span className="truncate">{selected.type}</span>
                      </p>
                    </InnerCard>
                    <InnerCard variant="default" padding="p-3" interactive={false} className="flex-col items-start gap-1">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">Jurisdiction</p>
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                        <MapPin size={12} strokeWidth={1.5} /> {selected.country}
                      </p>
                    </InnerCard>
                    <InnerCard variant="default" padding="p-3" interactive={false} className="flex-col items-start gap-1">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">Submitted</p>
                      <p className="text-xs font-mono font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                        <Calendar size={12} strokeWidth={1.5} /> {selected.submitted}
                      </p>
                    </InnerCard>
                  </div>

                  <InnerCard variant="default" padding="p-4" interactive={false} className="flex-col items-stretch gap-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-medium text-zinc-500 dark:text-zinc-400">
                        Automated risk score
                      </span>
                      <span
                        className={`font-medium ${
                          selected.risk === 'Low'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : selected.risk === 'Medium'
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {selected.risk} risk
                      </span>
                    </div>
                    <Progressbar
                      variant="solid"
                      color={
                        selected.risk === 'Low'
                          ? 'success'
                          : selected.risk === 'Medium'
                            ? 'warning'
                            : 'danger'
                      }
                      size="sm"
                      value={selected.risk === 'Low' ? 25 : selected.risk === 'Medium' ? 55 : 85}
                      max={100}
                      rounded="pill"
                    />
                  </InnerCard>
                </div>

                {/* Right Submitted Documents */}
                <div className="space-y-3">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Submitted documents ({selected.docs})
                  </p>
                  <div className="space-y-2">
                    {Array.from({ length: selected.docs }).map((_, i) => (
                      <InnerCard
                        key={i}
                        variant="default"
                        padding="p-3"
                        interactive={false}
                        className="items-center justify-between"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 p-2 shrink-0">
                            <FileText size={14} strokeWidth={1.5} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                              {selected.type} · File {i + 1}
                            </p>
                            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                              compliance_doc_{i + 1}.pdf
                            </p>
                          </div>
                        </div>
                        <Buttons
                          size="sm"
                          variant="ghost"
                          color="primary"
                          iconOnly
                          aria-label={`Download document ${i + 1}`}
                          onClick={() => toast.success(`Downloading compliance_doc_${i + 1}.pdf`)}
                        >
                          <Download size={14} strokeWidth={1.5} />
                        </Buttons>
                      </InnerCard>
                    ))}
                  </div>
                </div>
              </div>

              {selected.status === 'Pending' ? (
                <div className="flex flex-wrap justify-end gap-3 px-5 py-3.5 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60">
                  <Buttons
                    color="danger"
                    variant="outline"
                    size="sm"
                    leftIcon={<X size={14} strokeWidth={1.5} />}
                    onClick={() => handleAction(selected.id, 'reject')}
                  >
                    Reject request
                  </Buttons>
                  <Buttons
                    color="success"
                    variant="solid"
                    size="sm"
                    leftIcon={<Check size={14} strokeWidth={1.5} />}
                    onClick={() => handleAction(selected.id, 'approve')}
                  >
                    Approve verification
                  </Buttons>
                </div>
              ) : (
                <div className="px-5 py-3 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60">
                  <p className="text-xs text-end text-zinc-500 dark:text-zinc-400">
                    Finalized as <span className="font-medium text-zinc-900 dark:text-zinc-100">{selected.status}</span>
                  </p>
                </div>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerificationStatus;
