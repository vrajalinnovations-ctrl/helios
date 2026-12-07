import { useState } from 'react';
import { Bell, Check, Flame, Home, Mail, ShieldCheck, Star } from 'lucide-react';
import img1 from '../../assets/user/avatar-1.jpg';
import Avatar from '../ui/avatars';
import Badges from '../ui/badges';
import Breadcrumb from '../ui/breadcrumbs';
import Button from '../ui/buttons';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';

const COLORS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'purple',
  'pink',
  'teal',
  'indigo',
];

const VARIANT_MODES = [
  { key: 'solid', label: 'Solid' },
  { key: 'outline', label: 'Outline' },
  { key: 'soft', label: 'Soft' },
  { key: 'pill', label: 'Pill' },
];

const BadgesUi = () => {
  const [surface, setSurface] = useState('soft');

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Badges
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Status chips, count indicators, and anchored notification markers
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Badges' },
          ]}
        />
      </div>

      {/* Main Split: Token Explorer (Left) + Contextual Anchors & Dots (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          className="xl:col-span-7 h-full"
          title="Token palette & scales"
          subtitle="Compare solid, outline, soft, and pill treatments"
          action={
            <div className="flex items-center gap-1 p-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-950/10 dark:border-white/10">
              {VARIANT_MODES.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setSurface(m.key)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    surface === m.key
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-white/15 dark:text-zinc-100'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          }
        >
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {COLORS.map((c) => (
                <InnerCard key={c} variant="flat" padding="p-3" className="flex flex-col items-start gap-2.5">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{c}</span>
                  <Badges
                    variant={surface === 'pill' ? 'soft' : surface}
                    rounded={surface === 'pill' ? 'pill' : 'default'}
                    color={c}
                  >
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </Badges>
                </InnerCard>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-zinc-950/10 dark:border-white/10">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Size progression</div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badges size="xs" color="info">XS</Badges>
                  <Badges size="sm" color="info">Small</Badges>
                  <Badges size="md" color="info">Medium</Badges>
                  <Badges size="lg" color="info">Large</Badges>
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Icon pairings</div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badges color="success" variant="soft" leftIcon={<Check size={12} strokeWidth={1.5} />}>Verified</Badges>
                  <Badges color="warning" variant="soft" leftIcon={<Flame size={12} strokeWidth={1.5} />}>Priority</Badges>
                  <Badges color="purple" variant="outline" leftIcon={<Star size={12} strokeWidth={1.5} />}>Featured</Badges>
                  <Badges color="teal" variant="solid" leftIcon={<ShieldCheck size={12} strokeWidth={1.5} />}>Protected</Badges>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card
          variant="ambient"
          className="xl:col-span-5 h-full"
          title="Anchored notification canvas"
          subtitle="Badges positioned on interactive triggers and avatars"
        >
          <div className="space-y-6">
            <InnerCard variant="glass" padding="p-5" className="space-y-4">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Action counter badges</div>
              <div className="flex flex-wrap items-center gap-4">
                <Badges.Positioned content={<Badges color="danger" size="xs" rounded="pill">3</Badges>}>
                  <Button variant="solid" intent="primary" size="sm" leftIcon={<Bell size={15} strokeWidth={1.5} />}>
                    Alerts
                  </Button>
                </Badges.Positioned>

                <Badges.Positioned content={<Badges color="teal" size="xs" rounded="pill">12</Badges>}>
                  <Button variant="outline" intent="neutral" size="sm" leftIcon={<Mail size={15} strokeWidth={1.5} />}>
                    Inbox
                  </Button>
                </Badges.Positioned>

                <Badges.Positioned content={<Badges color="purple" size="xs" rounded="pill">99+</Badges>} position="top-left">
                  <Button variant="soft" intent="purple" size="sm">
                    Updates
                  </Button>
                </Badges.Positioned>
              </div>
            </InnerCard>

            <InnerCard variant="glass" padding="p-5" className="space-y-4">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Live status dots</div>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <Badges.Positioned content={<Badges dot color="success" rounded="pill" />}>
                    <Avatar src={img1} />
                  </Badges.Positioned>
                  <span className="text-xs text-zinc-600 dark:text-zinc-300">Top right</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Badges.Positioned content={<Badges dot color="danger" rounded="pill" />} position="bottom-right">
                    <Avatar type="icon" variant="outline" color="teal" />
                  </Badges.Positioned>
                  <span className="text-xs text-zinc-600 dark:text-zinc-300">Bottom right</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Badges.Positioned content={<Badges dot color="warning" rounded="pill" />} position="top-left">
                    <Avatar type="letter" name="V" variant="solid" color="rose" />
                  </Badges.Positioned>
                  <span className="text-xs text-zinc-600 dark:text-zinc-300">Top left</span>
                </div>
              </div>
            </InnerCard>
          </div>
        </Card>
      </div>

      {/* Inline Surface Comparison Strip */}
      <Card variant="subtle" title="Cross-variant strip" subtitle="Side-by-side contrast across solid, outline, and soft styles">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {['solid', 'outline', 'soft'].map((style) => (
            <InnerCard key={style} variant="flat" padding="p-4" className="space-y-3">
              <div className="text-xs font-medium capitalize text-zinc-500 dark:text-zinc-400">{style} pills</div>
              <div className="flex flex-wrap gap-2">
                {COLORS.slice(0, 6).map((c) => (
                  <Badges key={`${style}-${c}`} variant={style} color={c} rounded="pill">
                    {c}
                  </Badges>
                ))}
              </div>
            </InnerCard>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default BadgesUi;
