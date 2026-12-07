import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Headset,
  MessageCircle,
  Send,
  ShieldCheck,
  Tag,
  Ticket,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../../context/themecontext';
import Badges from '../../ui/badges';
import Buttons from '../../ui/buttons';
import Card from '../../ui/card';
import InnerCard from '../../ui/innercard';
import PageHeader from '../../ui/pageheader';
import Pagination from '../../ui/pagination';
import SearchInput from '../../ui/searchinput';
import supportData from '../../mokdata/supportData.json';

const { tickets: initialTickets } = supportData;

const STATUS_BADGE_MAP = {
  Open: { color: 'success' },
  Pending: { color: 'warning' },
  Closed: { color: 'secondary' },
};

const SupportTicket = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [tickets, setTickets] = useState(initialTickets);
  const [selectedTicketId, setSelectedTicketId] = useState(initialTickets[0]?.id || 1);
  const [replyText, setReplyText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ticketPage, setTicketPage] = useState(1);
  const ticketPerPage = 4;

  const openCount = tickets.filter((t) => t.status === 'Open').length;
  const pendingCount = tickets.filter((t) => t.status === 'Pending').length;
  const closedCount = tickets.filter((t) => t.status === 'Closed').length;

  const filteredTickets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.user.toLowerCase().includes(q) ||
        t.organization.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [tickets, searchQuery, statusFilter]);

  const totalTicketPages = Math.max(1, Math.ceil(filteredTickets.length / ticketPerPage));
  const safeTicketPage = Math.min(ticketPage, totalTicketPages);
  const paginatedTickets = filteredTickets.slice(
    (safeTicketPage - 1) * ticketPerPage,
    safeTicketPage * ticketPerPage
  );

  const currentTicket =
    tickets.find((t) => t.id === selectedTicketId) || filteredTickets[0] || tickets[0];

  const handleSendReply = (e) => {
    e.preventDefault();
    const message = replyText.trim();
    if (!message || !currentTicket) return;
    setTickets((prev) =>
      prev.map((t) =>
        t.id === currentTicket.id
          ? {
              ...t,
              replies: [
                ...(t.replies || []),
                {
                  from: 'admin',
                  name: 'Alex (Operations)',
                  message,
                  time: 'Just now',
                },
              ],
            }
          : t
      )
    );
    toast.success(`Reply sent to ${currentTicket.user}`);
    setReplyText('');
  };

  const handleUpdateStatus = (nextStatus) => {
    if (!currentTicket) return;
    setTickets((prev) =>
      prev.map((t) => (t.id === currentTicket.id ? { ...t, status: nextStatus } : t))
    );
    toast.success(`Ticket #${currentTicket.id} marked as ${nextStatus}`);
  };

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-6">
      {/* Header */}
      <PageHeader
        title="Support ticket portal"
        subtitle="Triage workspace inquiries, respond to customer escalations, and track SLA resolution"
        trail={[
          { label: 'Operations', href: '/support-ticket' },
          { label: 'Support Tickets' },
        ]}
      />

      {/* Unified 4-Segment Queue Triage Ribbon */}
      <Card padding="p-0" topAccent="bg-primary">
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800">
          {[
            { label: 'Total tickets', value: tickets.length, icon: MessageCircle, tone: 'text-zinc-500 dark:text-zinc-400' },
            { label: 'Open queue', value: openCount, icon: AlertTriangle, tone: 'text-emerald-600 dark:text-emerald-400' },
            { label: 'Awaiting reply', value: pendingCount, icon: Clock, tone: 'text-amber-600 dark:text-amber-400' },
            { label: 'Resolved', value: closedCount, icon: ShieldCheck, tone: 'text-zinc-500 dark:text-zinc-400' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{stat.label}</p>
                  <p className="text-xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100 mt-0.5">
                    {stat.value}
                  </p>
                </div>
                <Icon size={16} strokeWidth={1.5} className={`shrink-0 ${stat.tone}`} />
              </div>
            );
          })}
        </div>
      </Card>

      {/* 3-Column Helpdesk Workbench: Inbox (4) | Conversation Thread (5) | Context & Actions (3) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Column 1: Ticket Inbox */}
        <Card padding="p-0" className="xl:col-span-4 flex flex-col justify-between">
          <div className="p-4 border-b border-zinc-200/80 dark:border-zinc-800 space-y-3">
            <div className="flex items-center gap-2">
              <SearchInput
                value={searchQuery}
                onChange={(val) => {
                  setSearchQuery(val);
                  setTicketPage(1);
                }}
                placeholder="Search tickets"
                className="flex-1"
              />
              <Buttons
                variant="solid"
                color="primary"
                size="sm"
                leftIcon={<Ticket size={13} strokeWidth={1.5} />}
                onClick={() => toast.success('New ticket composer ready')}
              >
                New
              </Buttons>
            </div>

            <div className="flex items-center gap-1 flex-wrap">
              {['All', 'Open', 'Pending', 'Closed'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setTicketPage(1);
                  }}
                  className={`h-7 px-2.5 rounded-md text-xs font-medium cursor-pointer transition-colors duration-150 ${
                    statusFilter === st
                      ? 'bg-primary text-white'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 space-y-2.5 flex-1">
            {paginatedTickets.length === 0 && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center py-6">
                No tickets found.
              </p>
            )}
            {paginatedTickets.map((t) => {
              const isSelected = currentTicket?.id === t.id;
              const sc = STATUS_BADGE_MAP[t.status] || STATUS_BADGE_MAP.Closed;
              return (
                <InnerCard
                  key={t.id}
                  variant="default"
                  padding="p-3.5"
                  onClick={() => setSelectedTicketId(t.id)}
                  className={`flex-col items-stretch gap-2 ${
                    isSelected ? 'border-primary/50 bg-primary/5 dark:bg-primary/10' : ''
                  }`}
                >
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      #{t.id} · {t.priority}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono flex items-center gap-1">
                      <Clock size={11} /> {t.time}
                    </span>
                  </div>

                  <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {t.title}
                  </h3>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-200/80 dark:border-zinc-800">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {t.organization}
                    </span>
                    <Badges color={sc.color} variant="soft" size="sm" rounded="md">
                      {t.status}
                    </Badges>
                  </div>
                </InnerCard>
              );
            })}
          </div>

          {filteredTickets.length > ticketPerPage && (
            <div className="flex justify-center py-3.5 border-t border-zinc-200/80 dark:border-zinc-800">
              <Pagination
                total={filteredTickets.length}
                page={safeTicketPage}
                pageSize={ticketPerPage}
                onChange={(p) => setTicketPage(p)}
                color="primary"
                size="sm"
                variant="outline"
              />
            </div>
          )}
        </Card>

        {/* Column 2: Active Thread & Reply Composer */}
        <Card padding="p-0" className="xl:col-span-5 flex flex-col justify-between">
          {currentTicket && (
            <>
              <div className="px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    Ticket #{currentTicket.id}
                  </span>
                  <Badges
                    color={(STATUS_BADGE_MAP[currentTicket.status] || STATUS_BADGE_MAP.Closed).color}
                    variant="soft"
                    size="sm"
                    rounded="md"
                  >
                    {currentTicket.status}
                  </Badges>
                </div>
                <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100 mt-1">
                  {currentTicket.title}
                </h2>
              </div>

              <div className="p-5 space-y-3 flex-1">
                <InnerCard variant="default" padding="p-4" interactive={false} className="items-start gap-3">
                  <div className="h-8 w-8 rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 flex items-center justify-center font-medium text-xs shrink-0">
                    {currentTicket.user.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {currentTicket.user}
                      </h4>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono shrink-0">
                        {currentTicket.time}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {currentTicket.message}
                    </p>
                  </div>
                </InnerCard>

                {currentTicket.replies?.map((reply, idx) => (
                  <InnerCard
                    key={idx}
                    variant="gradient"
                    padding="p-4"
                    interactive={false}
                    className="items-start gap-3"
                  >
                    <div className="h-8 w-8 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                      <Headset size={14} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {reply.name}
                        </h4>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono shrink-0">
                          {reply.time}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                        {reply.message}
                      </p>
                    </div>
                  </InnerCard>
                ))}
              </div>

              <form
                onSubmit={handleSendReply}
                className="p-4 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60 flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Write a reply to the customer"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 min-w-0 h-9 rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-primary/60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
                <Buttons
                  type="submit"
                  variant="solid"
                  color="primary"
                  size="sm"
                  rightIcon={<Send size={13} strokeWidth={1.5} />}
                >
                  Send
                </Buttons>
              </form>
            </>
          )}
        </Card>

        {/* Column 3: Customer Metadata & Status Actions */}
        <Card variant="elevated" padding="p-5" topAccent="bg-primary" className="xl:col-span-3" innerClassName="space-y-5">
          {currentTicket && (
            <>
              <div>
                <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Requester details
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Account context and SLA state
                </p>
              </div>

              <div className="space-y-3 border-t border-zinc-200/80 dark:border-zinc-800 pt-4 text-xs">
                <div>
                  <span className="text-zinc-500 dark:text-zinc-400 block">Contact</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 block">
                    {currentTicket.user}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500 dark:text-zinc-400 block">Organization</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 block">
                    {currentTicket.organization}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500 dark:text-zinc-400 block">Email</span>
                  <span className="font-mono text-zinc-700 dark:text-zinc-300 mt-0.5 block truncate">
                    {currentTicket.email}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-zinc-500 dark:text-zinc-400">Priority</span>
                  <Badges
                    color={currentTicket.priority === 'High' ? 'danger' : 'warning'}
                    variant="soft"
                    size="sm"
                    rounded="md"
                  >
                    {currentTicket.priority}
                  </Badges>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500 dark:text-zinc-400">Category</span>
                  <Badges color="info" variant="soft" size="sm" rounded="md" leftIcon={<Tag size={11} />}>
                    {currentTicket.category}
                  </Badges>
                </div>
              </div>

              <div className="space-y-2 border-t border-zinc-200/80 dark:border-zinc-800 pt-4">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Update ticket status
                </p>
                <Buttons
                  fullWidth
                  variant="solid"
                  color="success"
                  size="sm"
                  leftIcon={<CheckCircle2 size={13} strokeWidth={1.5} />}
                  onClick={() => handleUpdateStatus('Closed')}
                >
                  Resolve ticket
                </Buttons>
                <Buttons
                  fullWidth
                  variant="outline"
                  color="warning"
                  size="sm"
                  leftIcon={<AlertTriangle size={13} strokeWidth={1.5} />}
                  onClick={() => handleUpdateStatus('Pending')}
                >
                  Mark pending
                </Buttons>
                <Buttons
                  fullWidth
                  variant="outline"
                  color="primary"
                  size="sm"
                  onClick={() => handleUpdateStatus('Open')}
                >
                  Reopen ticket
                </Buttons>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default SupportTicket;
