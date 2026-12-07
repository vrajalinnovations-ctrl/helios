import React, { useState } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CheckSquare,
  Clock,
  Copy,
  Cpu,
  CreditCard,
  Folder,
  Home,
  Layers,
  Mail,
  MessageSquare,
  Phone,
  Server,
  ShieldCheck,
  Square,
  Star,
  Users,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Badges from '../ui/badges';
import Breadcrumb from '../ui/breadcrumbs';
import Button from '../ui/buttons';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';
import Progressbar from '../ui/progressbars';
import img1 from '../../assets/card-img/img-1.png';
import img2 from '../../assets/card-img/img-2.png';
import img3 from '../../assets/card-img/img-3.png';
import user1 from '../../assets/user/avatar-1.jpg';
import user2 from '../../assets/user/avatar-2.jpg';
import user3 from '../../assets/user/avatar-3.jpg';

const CardUi = () => {
  const [selectedNode, setSelectedNode] = useState('us-east');
  const [checklist, setChecklist] = useState([
    { id: 'c1', label: 'Rotate production webhook signing secret', owner: 'Security', done: true },
    { id: 'c2', label: 'Verify EU-West replica failover latency', owner: 'Infra', done: false },
    { id: 'c3', label: 'Approve Q2 enterprise invoice batch', owner: 'Finance', done: false },
  ]);

  const toggleCheck = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="w-full min-w-0 py-6 px-5 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Cards
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Stepped architectural containers, split metric ledgers, nested rails, and media layouts
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Cards' },
          ]}
        />
      </div>

      {/* 1. Surface Hierarchy & Slots */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
            Surface hierarchy & structured slots
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Unified ambient glass cards with header, action, accent hairline, and footer slots
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          <Card
            title="Ambient glass"
            subtitle="Unified surface container"
            action={<span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">v3.2</span>}
            footer="Backdrop blur · specular hairline"
          >
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Primary workspace card built on translucent dark obsidian and frosted mauve gradients.
            </p>
          </Card>

          <Card
            topAccent="bg-primary"
            title="Top accent rail"
            subtitle="Focal ledger & inspectors"
            interactive
            action={
              <Badges variant="soft" color="primary" size="sm" rounded="md">
                Focal
              </Badges>
            }
            footer="2px top accent · hover ready"
          >
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Interactive ambient card with a 2px top accent hairline for summary anchors and key views.
            </p>
          </Card>

          <Card
            title="Footer & badge slot"
            subtitle="Status paired container"
            action={<Badges variant="soft" color="success" size="sm" rounded="pill">Live</Badges>}
            footer="Actionable footer band"
          >
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Consistent glass frame supporting header badges, secondary subtitles, and bottom metadata.
            </p>
          </Card>

          <Card
            padding="p-0"
            title="Divided spec card"
            subtitle="Key-value ledger rows"
            action={<Server size={15} strokeWidth={1.5} className="text-zinc-400" />}
          >
            <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800 text-xs">
              {[
                ['Region', 'us-east-1'],
                ['Latency P95', '24 ms'],
                ['Uptime SLA', '99.98%'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between px-5 py-2.5">
                  <span className="text-zinc-500 dark:text-zinc-400">{k}</span>
                  <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">{v}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* 2. Architectural Metric & Split Ledger Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
            Metric ledgers & split summary cards
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Asymmetric KPI hero, connected multi-cell ribbon, and recessed-footer stat tiles
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Split Hero KPI */}
          <Card
            variant="elevated"
            padding="p-0"
            topAccent="bg-primary"
            className="xl:col-span-5"
            innerClassName="h-full flex flex-col justify-between"
          >
            <div className="p-5 flex items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Monthly recurring revenue
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
                    <ArrowUpRight size={13} strokeWidth={1.75} />
                    +14.2%
                  </span>
                </div>
                <p className="text-3xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                  $128,450
                </p>
              </div>
              <div className="h-9 w-9 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 flex items-center justify-center shrink-0">
                <CreditCard size={16} strokeWidth={1.5} />
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-zinc-200/80 dark:divide-zinc-800 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/60 px-5 py-3 text-xs">
              <div className="pe-3">
                <span className="text-zinc-500 dark:text-zinc-400 block">Comparison</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 block">
                  vs prior 30 days
                </span>
              </div>
              <div className="ps-4">
                <span className="text-zinc-500 dark:text-zinc-400 block">Reporting window</span>
                <span className="font-mono font-medium text-primary mt-0.5 block">30D ledger</span>
              </div>
            </div>
          </Card>

          {/* 3-Cell Divided Metric Ribbon */}
          <Card padding="p-0" className="xl:col-span-7" innerClassName="h-full flex flex-col justify-between">
            <div className="px-5 py-3.5 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Connected telemetry ribbon
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Operational
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800 flex-1">
              {[
                { label: 'Active workspaces', value: '3,842', delta: '+9.8%', up: true, note: '418 new signups' },
                { label: 'Net retention', value: '114.6%', delta: '+2.4%', up: true, note: 'Annual cohort' },
                { label: 'Median P95 latency', value: '38 ms', delta: '-4 ms', up: false, note: 'EU & US edge' },
              ].map((stat) => (
                <div key={stat.label} className="p-5 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                      {stat.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-0.5 text-xs font-mono font-medium ${
                        stat.up
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                      {stat.delta}
                    </span>
                  </div>
                  <div>
                    <p className="text-2xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                      {stat.value}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{stat.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Compact Recessed-Footer Stat Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active users', value: '12,438', meta: '+1,240 this week', icon: Users },
            { label: 'Cloud projects', value: '86', meta: '14 staging · 72 prod', icon: Folder },
            { label: 'Customer rating', value: '4.92', meta: 'Across 640 reviews', icon: Star },
            { label: 'Cluster nodes', value: '24 / 24', meta: 'Zero degraded pods', icon: Cpu },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label} padding="p-0" className="flex flex-col justify-between">
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {item.label}
                    </span>
                    <Icon size={15} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                  </div>
                  <p className="text-2xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                    {item.value}
                  </p>
                </div>
                <div className="border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 px-4 py-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.meta}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. Nested InnerCard Compositions & Interactive Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
            Nested InnerCard patterns & interactive lists
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Selectable region tiles, interactive operational checklist, and bordered quota rows
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Selectable Region Cards */}
          <Card
            className="lg:col-span-5"
            padding="p-5"
            innerClassName="space-y-4"
            title="Cluster region selector"
            subtitle="Click a nested InnerCard to switch active routing"
            action={<span className="text-xs font-mono text-primary">{selectedNode}</span>}
          >
            <div className="space-y-2.5">
              {[
                { id: 'us-east', label: 'US-East (Virginia)', latency: '18 ms', load: '62%' },
                { id: 'eu-west', label: 'EU-West (Frankfurt)', latency: '29 ms', load: '48%' },
                { id: 'ap-south', label: 'AP-South (Singapore)', latency: '44 ms', load: '37%' },
              ].map((region) => {
                const active = selectedNode === region.id;
                return (
                  <InnerCard
                    key={region.id}
                    variant={active ? 'gradient' : 'default'}
                    padding="p-3.5"
                    onClick={() => setSelectedNode(region.id)}
                    className="justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          active ? 'bg-primary' : 'bg-zinc-400'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                          {region.label}
                        </p>
                        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          Load {region.load}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 shrink-0">
                      {region.latency}
                    </span>
                  </InnerCard>
                );
              })}
            </div>
          </Card>

          {/* Interactive Checklist Card */}
          <Card
            className="lg:col-span-7"
            padding="p-5"
            innerClassName="space-y-4"
            title="Operational launch checklist"
            subtitle="Interactive deliverables inside bordered InnerCard rows"
            action={
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {checklist.filter((c) => c.done).length}/{checklist.length} done
              </span>
            }
          >
            <div className="space-y-2.5">
              {checklist.map((item) => (
                <InnerCard
                  key={item.id}
                  variant="bordered"
                  padding="p-3.5"
                  onClick={() => toggleCheck(item.id)}
                  className="justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-primary shrink-0">
                      {item.done ? (
                        <CheckSquare size={16} strokeWidth={1.5} />
                      ) : (
                        <Square size={16} strokeWidth={1.5} />
                      )}
                    </span>
                    <span
                      className={`text-sm font-medium truncate ${
                        item.done
                          ? 'line-through text-zinc-400 dark:text-zinc-500'
                          : 'text-zinc-900 dark:text-zinc-100'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <Badges
                    variant="soft"
                    color={item.done ? 'success' : 'secondary'}
                    size="sm"
                    rounded="md"
                  >
                    {item.owner}
                  </Badges>
                </InnerCard>
              ))}
            </div>

            <div className="pt-1 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">Rollout readiness</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                  {Math.round((checklist.filter((c) => c.done).length / checklist.length) * 100)}%
                </span>
              </div>
              <Progressbar
                variant="solid"
                color="primary"
                size="sm"
                value={Math.round((checklist.filter((c) => c.done).length / checklist.length) * 100)}
                max={100}
                rounded="pill"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Media, Split List & Overlay Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
            Media, split-frame & overlay cards
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Clean top-media, horizontal contributor split, and editorial image overlays
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Horizontal Split Media Card */}
          <Card padding={false} className="lg:col-span-8 overflow-hidden">
            <div className="md:flex h-full">
              <img
                src={img1}
                alt="Workspace architecture"
                className="w-full md:w-2/5 h-52 md:h-auto object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                      Project contributors
                    </h3>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      4 leads
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Horizontal split card pairing visual media with hairline-divided contributor rows
                  </p>
                  <ul className="mt-4 divide-y divide-zinc-200/80 dark:divide-zinc-800">
                    {['Ravi Sharma', 'Neha Kapoor', 'Karan Mehta'].map((name) => (
                      <li key={name} className="py-2.5 flex items-center gap-3">
                        <span className="h-7 w-7 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center text-xs font-medium">
                          {name[0]}
                        </span>
                        <span className="flex-1 text-sm text-zinc-900 dark:text-zinc-100">{name}</span>
                        <Button
                          color="secondary"
                          size="xs"
                          variant="outline"
                          onClick={() => toast.success(`Opened ${name}'s profile`)}
                        >
                          View
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Button
                    color="primary"
                    size="sm"
                    rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
                    onClick={() => toast.success('Opened team directory')}
                  >
                    Manage roster
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Top Media Card */}
          <Card padding={false} className="lg:col-span-4 overflow-hidden flex flex-col justify-between">
            <div className="aspect-5/3 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800">
              <img src={img2} alt="Release preview" className="object-cover w-full h-full" />
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono">Changelog v3.2</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} strokeWidth={1.5} /> 4 min read
                </span>
              </div>
              <h3 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                Architectural surface tokens
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Stepped neutral depth, nested corner radii, and restrained accent hairlines across all views.
              </p>
              <Button
                color="primary"
                size="sm"
                variant="outline"
                onClick={() => toast.success('Opened changelog notes')}
              >
                Read release
              </Button>
            </div>
          </Card>
        </div>

        {/* Overlay Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            [img1, 'Design systems', '4 min read'],
            [img2, 'Telemetry pipelines', '6 min read'],
            [img3, 'Compliance workflows', '5 min read'],
          ].map(([im, title, read], i) => (
            <Card key={i} padding={false} interactive className="relative overflow-hidden">
              <img src={im} alt={title} className="w-full h-44 object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
              <div className="absolute bottom-4 inset-x-4 text-white">
                <div className="text-xs opacity-90 flex items-center gap-1.5 font-mono">
                  <Clock size={12} strokeWidth={1.5} /> {read}
                </div>
                <div className="text-base font-medium mt-1">{title}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. Pricing Tiers, Profiles & Workspace Action Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
            Pricing tiers, team profiles & action cards
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Elevated highlight plan, directory cards, quote callouts, and quick operational CTAs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              name: 'Starter',
              price: 'Free',
              desc: 'For evaluation and small sandboxes',
              elevated: false,
              accent: '',
              features: [
                { label: 'Up to 3 workspaces', included: true },
                { label: 'Shared API rate limits', included: true },
                { label: 'Dedicated SLA & audit log', included: false },
              ],
            },
            {
              name: 'Pro',
              price: '$49/mo',
              desc: 'For scaling product and ops teams',
              elevated: true,
              accent: 'bg-primary',
              features: [
                { label: 'Unlimited workspaces', included: true },
                { label: 'Role-based access & SSO', included: true },
                { label: 'Priority 18m SLA desk', included: true },
              ],
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              desc: 'For regulated multi-region orgs',
              elevated: false,
              accent: 'bg-zinc-900 dark:bg-zinc-200',
              features: [
                { label: 'Dedicated cluster nodes', included: true },
                { label: 'SOC2 & custom compliance', included: true },
                { label: '24/7 incident responder', included: true },
              ],
            },
          ].map((plan) => (
            <Card
              key={plan.name}
              variant={plan.elevated ? 'elevated' : 'default'}
              topAccent={plan.accent}
              padding="p-0"
              className="flex flex-col justify-between"
              innerClassName="h-full flex flex-col justify-between"
            >
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {plan.name}
                  </span>
                  {plan.elevated && (
                    <Badges variant="soft" color="primary" size="sm" rounded="md">
                      Recommended
                    </Badges>
                  )}
                </div>
                <div>
                  <div className="text-3xl font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                    {plan.price}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{plan.desc}</div>
                </div>
                <div className="space-y-2 pt-2 border-t border-zinc-200/80 dark:border-zinc-800">
                  {plan.features.map((feat) => (
                    <div
                      key={feat.label}
                      className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300"
                    >
                      {feat.included ? (
                        <Check size={14} strokeWidth={1.75} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <X size={14} strokeWidth={1.75} className="text-zinc-400 shrink-0" />
                      )}
                      <span>{feat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60">
                <Button
                  fullWidth
                  size="sm"
                  color={plan.elevated ? 'primary' : 'secondary'}
                  variant={plan.elevated ? 'solid' : 'outline'}
                  onClick={() => toast.success(`Selected ${plan.name} plan`)}
                >
                  Choose {plan.name}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Team Profiles + Quote Callout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            [user1, 'Aarav Patel', 'Product designer'],
            [user2, 'Vraj Makvana', 'Platform engineer'],
            [user3, 'Vikram Rao', 'Operations lead'],
          ].map(([avatar, name, role]) => (
            <Card key={name} padding="p-5" className="text-center">
              <img
                src={avatar}
                alt={name}
                className="h-16 w-16 rounded-full mx-auto object-cover ring-1 ring-zinc-200 dark:ring-zinc-700"
              />
              <div className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">{name}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{role}</div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Button size="xs" variant="solid" color="primary" leftIcon={<Mail size={13} strokeWidth={1.5} />}>
                  Email
                </Button>
                <Button size="xs" variant="outline" color="secondary" leftIcon={<Phone size={13} strokeWidth={1.5} />}>
                  Call
                </Button>
              </div>
            </Card>
          ))}

          <Card variant="subtle" padding="p-5" innerClassName="h-full flex flex-col justify-between gap-4">
            <MessageSquare size={18} strokeWidth={1.5} className="text-primary" />
            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
              “Design is not just what it looks like and feels like. Design is how it works.”
            </p>
            <div className="flex items-center justify-between pt-3 border-t border-zinc-200/80 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
              <span>Steve Jobs</span>
              <span className="font-mono">Principle</span>
            </div>
          </Card>
        </div>

        {/* Bottom Workspace Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card padding="p-5" innerClassName="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
                <ShieldCheck size={18} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Workspace ID
                </h3>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                  WS-58547458
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              color="secondary"
              iconOnly
              aria-label="Copy workspace ID"
              onClick={() => toast.success('Copied WS-58547458')}
            >
              <Copy size={14} strokeWidth={1.5} />
            </Button>
          </Card>

          <Card padding="p-5" innerClassName="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
                <Layers size={18} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Connect integration
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                  Sync billing webhooks and team telemetry
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="solid"
              color="primary"
              rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
              onClick={() => toast.success('Integration wizard opened')}
            >
              Start
            </Button>
          </Card>

          <Card padding="p-5" innerClassName="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 flex items-center justify-center shrink-0">
                <Activity size={18} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  Audit compliance
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                  All security controls passing checks
                </p>
              </div>
            </div>
            <Badges variant="soft" color="success" size="sm" rounded="md" leftIcon={<CheckCircle2 size={12} />}>
              Verified
            </Badges>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default CardUi;
